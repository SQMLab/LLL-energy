// client/components/rehypeKeywordHighlight.ts
import { Token } from "@/types";
import type { Root, Element, Text, Node, ElementContent, Parent } from "hast";

const SKIP_TAGS = new Set(["kbd", "samp"]);

function compile(token: Token): { rx: RegExp; color: string } {
	const base = (token.flags ?? "gi").replace(/g/g, ""); // remove existing g
	const flags = base + "g"; // always add g once
	return { rx: new RegExp(token.pattern, flags), color: token.color };
}

function splitWithMarks(
	text: string,
	rules: { rx: RegExp; color: string }[]
): ElementContent[] {
	if (!text || rules.length === 0) return [{ type: "text", value: text }];

	type Seg = { start: number; end: number; color: string };
	const segs: Seg[] = [];

	for (const { rx, color } of rules) {
		for (const m of text.matchAll(rx) as any) {
			const fullIndex = m.index ?? 0;
			const inner = m[1] ?? m[0];
			if (!inner) continue;

			const innerOffset =
				m[1] != null ? (m[0] as string).indexOf(m[1] as string) : 0;
			const start = fullIndex + innerOffset;
			const end = start + (inner as string).length;
			segs.push({ start, end, color });
		}
	}
	if (segs.length === 0) return [{ type: "text", value: text }];

	segs.sort(
		(a, b) => b.end - b.start - (a.end - a.start) || a.start - b.start
	);
	const chosen: Seg[] = [];
	for (const s of segs) {
		if (chosen.every((c) => s.end <= c.start || s.start >= c.end))
			chosen.push(s);
	}
	chosen.sort((a, b) => a.start - b.start);

	const out: ElementContent[] = [];
	let cur = 0;

	for (const s of chosen) {
		if (s.start > cur)
			out.push({ type: "text", value: text.slice(cur, s.start) });

		out.push({
			type: "element",
			tagName: "mark",
			properties: {
				style: `background:${s.color};border-radius:3px;padding:0 1px`,
			},
			children: [{ type: "text", value: text.slice(s.start, s.end) }],
		} as Element);

		cur = s.end;
	}

	if (cur < text.length) out.push({ type: "text", value: text.slice(cur) });
	return out;
}

function isText(n: ElementContent | Node): n is Text {
	return n.type === "text";
}

function walk(
	node: Node,
	rules: { rx: RegExp; color: string }[],
	inSkip = false
) {
	if (!("children" in node) || !Array.isArray((node as any).children)) return;

	const parent = node as Parent;
	const el = node as Element;

	const nowSkip =
		inSkip || (el.type === "element" && SKIP_TAGS.has((el as any).tagName));

	const children = parent.children as ElementContent[];

	for (let i = 0; i < children.length; i++) {
		const c = children[i];

		if (isText(c) && !nowSkip) {
			const replaced = splitWithMarks(c.value, rules);
			if (replaced.length !== 1 || replaced[0].type !== "text") {
				children.splice(i, 1, ...replaced);
				i += replaced.length - 1;
				continue;
			}
		}

		walk(c as unknown as Node, rules, nowSkip);
	}
}

/** Factory: pass tokens to get a rehype plugin */
export function rehypeKeywordHighlight(tokens: Token[]) {
	const rules = tokens.map(compile);
	return function attacher() {
		return function transformer(tree: Root) {
			if (!rules.length) return;
			walk(tree as unknown as Node, rules, false);
		};
	};
}
