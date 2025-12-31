import { Dataset, Label, LabelStat, Row, RSS, Token } from "@/types";
import { useCallback, useEffect, useMemo, useState } from "react";

export default function useCoding(id: string) {
	const [keys, setKeys] = useState<string[]>([]);
	const [rows, setRows] = useState<Record<string, Row>>({});
	const [dataset, setDataset] = useState<Dataset | undefined>(undefined);
	const [currentIndex, setCurrentIndex] = useState<number>(0);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [processing, setProcessing] = useState<boolean>(false);
	const [tokens, setTokens] = useState<Token[]>([]);
	const [codes, setCodes] = useState<string[]>([]);
	const [themes, setThemes] = useState<string[]>([]);
	const [stayOnPage, setStayOnPage] = useState<boolean>(true);
	const [notes, setNotes] = useState<string>("");
	const [colorIndex, setColorIndex] = useState<number>(0);
	const [openColors, setOpenColors] = useState<boolean>(false);
	const [colors, setColors] = useState<
		{ name: string; value: string | null }[]
	>([
		{ name: "No Color", value: null },
		{ name: "#F87171", value: "#F87171" },
		{ name: "#34D399", value: "#34D399" },
		{ name: "#60A5FA", value: "#60A5FA" },
		{ name: "#FBBF24", value: "#FBBF24" },
		{ name: "#A78BFA", value: "#A78BFA" },
		{ name: "#F472B6", value: "#F472B6" },
		{ name: "#34D399", value: "#34D399" },
		{ name: "#F59E0B", value: "#F59E0B" },
		{ name: "#10B981", value: "#10B981" },
		{ name: "#60A5FA", value: "#60A5FA" },
		{ name: "#8B5CF6", value: "#8B5CF6" },
		{ name: "#EC4899", value: "#EC4899" },
		{ name: "#A78BFA", value: "#A78BFA" },
		{ name: "#F472B6", value: "#F472B6" },
		{ name: "#F59E0B", value: "#F59E0B" },
		{ name: "#10B981", value: "#10B981" },
		{ name: "#60A5FA", value: "#60A5FA" },
		{ name: "#8B5CF6", value: "#8B5CF6" },
		{ name: "#3B82F6", value: "#3B82F6" },
		{ name: "#EF4444", value: "#EF4444" },
		{ name: "#14B8A6", value: "#14B8A6" },
		{ name: "#EC4899", value: "#EC4899" },
	]);

	useEffect(() => {
		const c: string[] = Array.from(
			new Set(
				Object.values(rows).flatMap((r) =>
					(r.code ?? "")
						.split(",")
						.map((s) => s.trim())
						.filter(Boolean)
				)
			)
		).sort((a, b) => a.localeCompare(b));

		const t: string[] = Array.from(
			new Set(
				Object.values(rows).flatMap((r) =>
					(r.theme ?? "")
						.split(",")
						.map((s) => s.trim())
						.filter(Boolean)
				)
			)
		).sort((a, b) => a.localeCompare(b));

		setCodes(c);
		setThemes(t);
	}, [dataset, rows]);

	const parseRows = useCallback((keyCol: string, dSet: Dataset) => {
		const m = new Map<string, Row>();

		for (const r of dSet?.rows ?? []) {
			const rec = r.data;
			const keyVal = rec?.[keyCol];
			if (!keyVal) continue;

			const rest: RSS = { ...rec };
			delete rest[keyCol];

			const k = String(keyVal);
			m.set(k, {
				data: rest,
				id: r.id,
				label: r.label ?? "",
				code: r.code,
				theme: r.theme,
				note: r.note,
				label_color: r.label_color,
                code_color: r.code_color,
				fileId: dSet.id,
			});
		}

		setKeys(Array.from(m.keys()));
		setRows(Object.fromEntries(m));
	}, []);

	const loadDatasetAndConfig = useCallback(
		async (id: string) => {
			setIsLoading(true);
			try {
				// Load row
				const res = await fetch(
					`${process.env.NEXT_PUBLIC_BASE_URL}/label/${id}`,
					{
						method: "GET",
						cache: "no-store",
					}
				);
				const { ok, ...data }: { ok: boolean; data: Dataset } =
					await res.json();

				if (!ok) {
					throw new Error("Failed loading dataset");
				}
				setDataset(data.data ?? undefined);
				parseRows(data.data.keyColumn, data.data!);
				setTokens(
					data.data.keywords.map((t) => ({
						pattern: t,
						color: data.data.highlightColor,
					}))
				);
				setTokens(
					data.data.highlights.map(
						(h) =>
							({
								pattern: h.pattern,
								color: h.color,
							} as Token)
					)
				);
			} catch (error) {
				console.log(error);
			} finally {
				setIsLoading(false);
			}
		},
		[parseRows]
	);

	const getLabelStats = (
		rows: Record<string, Row>,
		labels: Label[],
		unlabeledName = "Unlabeled",
		unlabeledColor = "#9CA3AF",
		fallbackColor = "#A78BFA"
	): LabelStat[] => {
		const counts = new Map<string, number>();
		for (const k of Object.keys(rows)) {
			const raw = (rows[k].label ?? "").trim();
			const key = raw || unlabeledName;
			counts.set(key, (counts.get(key) ?? 0) + 1);
		}

		const stats: LabelStat[] = labels.map((l) => ({
			label: l.name,
			count: counts.get(l.name) ?? 0,
			color: l.color,
		}));

		const known = new Set(labels.map((l) => l.name));
		for (const [key, count] of counts) {
			if (!known.has(key) && key !== unlabeledName) {
				stats.push({ label: key, count, color: fallbackColor });
			}
		}

		stats.push({
			label: unlabeledName,
			count: counts.get(unlabeledName) ?? 0,
			color: unlabeledColor,
		});

		return stats;
	};

	useEffect(() => {
		loadDatasetAndConfig(id);
	}, [id, loadDatasetAndConfig]);

	const stats = useMemo(
		() => getLabelStats(rows!, dataset?.labels ?? []),
		[rows, dataset?.labels]
	);

	const updateCode = async ({
		rowId,
		values,
	}: {
		rowId: string;
		values: string[];
	}) => {
		setProcessing(true);
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/code/updateCode/`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						rowId: Number(rowId),
						codes: values,
					}),
				}
			);
			const json = (await res.json()) as { ok: boolean; data: Row };
			if (!json.ok) throw new Error("Failed updating label");

			const row = json.data;
			const rec = row.data;
			const keyCol = dataset?.keyColumn;
			if (!keyCol) throw new Error("No keyColumn on dataset");

			const keyVal = rec[keyCol];
			if (!keyVal) throw new Error(`Key "${keyCol}" missing in row data`);

			const rest: RSS = { ...rec };
			delete rest[keyCol];

			const k = String(keyVal);
			const newRow: Row = {
				data: rest,
				id: row.id,
				label: row.label ?? "",
				code: row.code,
				theme: row.theme,
				note: row.note,
				fileId: row.id,
			};

			console.log(newRow);
			setRows((prev) => ({ ...prev, [k]: newRow }));
			if (!stayOnPage)
				setCurrentIndex((p) => Math.min(p + 1, keys.length - 1));
		} catch (error) {
			console.log(error);
		} finally {
			setProcessing(false);
		}
	};

	const updateTheme = async ({
		rowId,
		values,
	}: {
		rowId: string;
		values: string[];
	}) => {
		setProcessing(true);
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/code/updateTheme/`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						rowId: Number(rowId),
						themes: values,
					}),
				}
			);
			const json = (await res.json()) as { ok: boolean; data: Row };
			if (!json.ok) throw new Error("Failed updating theme");

			const row = json.data;
			const rec = row.data;
			const keyCol = dataset?.keyColumn;
			if (!keyCol) throw new Error("No keyColumn on dataset");

			const keyVal = rec[keyCol];
			if (!keyVal) throw new Error(`Key "${keyCol}" missing in row data`);

			const rest: RSS = { ...rec };
			delete rest[keyCol];

			const k = String(keyVal);
			const newRow: Row = {
				data: rest,
				id: row.id,
				label: row.label ?? "",
				code: row.code,
				theme: row.theme,
				note: row.note,
				fileId: row.id,
			};
			console.log(newRow);
			setRows((prev) => ({ ...prev, [k]: newRow }));
			if (!stayOnPage)
				setCurrentIndex((p) => Math.min(p + 1, keys.length - 1));
		} catch (error) {
			console.log(error);
		} finally {
			setProcessing(false);
		}
	};

	const updateNotes = async ({
		rowId,
		note,
	}: {
		rowId: string;
		note: string;
	}) => {
		if (!note.trim() || processing) return;
		setProcessing(true);
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/code/updateNote/`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						rowId: Number(rowId),
						note: note,
					}),
				}
			);
			const json = (await res.json()) as { ok: boolean; data: Row };
			if (!json.ok) throw new Error("Failed updating notes");

			const row = json.data;
			const rec = row.data;
			const keyCol = dataset?.keyColumn;
			if (!keyCol) throw new Error("No keyColumn on dataset");

			const keyVal = rec[keyCol];
			if (!keyVal) throw new Error(`Key "${keyCol}" missing in row data`);

			const rest: RSS = { ...rec };
			delete rest[keyCol];

			const k = String(keyVal);
			const newRow: Row = {
				data: rest,
				id: row.id,
				label: row.label ?? "",
				code: row.code,
				theme: row.theme,
				note: row.note,
				fileId: row.id,
			};
			console.log(newRow);
			setRows((prev) => ({ ...prev, [k]: newRow }));
			if (!stayOnPage)
				setCurrentIndex((p) => Math.min(p + 1, keys.length - 1));
		} catch (error) {
			console.log(error);
		} finally {
			setProcessing(false);
		}
	};

	const exportCSV = async ({
		fileId,
		selected,
		start,
		end,
	}: {
		fileId: number;
		selected: string[];
		start: number;
		end: number;
	}) => {
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_API_BASE_URL}/dataset/export/${fileId}`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ columns: selected, start, end }),
				}
			);
			if (!res.ok) {
				const t = await res.text();
				throw new Error(t || `Export failed (${res.status})`);
			}
			const blob = await res.blob();
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			// backend sets name, but for safety:
			a.download = `dataset_${fileId}_${start}-${end}.csv`;
			document.body.appendChild(a);
			a.click();
			a.remove();
			URL.revokeObjectURL(url);
		} catch (error) {
			throw error;
		}
	};

	const updateRowColor = async (rowId: number, color: string | null) => {
		try {
			setProcessing(true);
			console.log(
				`${process.env.NEXT_PUBLIC_BASE_URL}/label/update-row-color`
			);
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/label/update-row-color`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						rowId: Number(rowId),
						color: color,
					}),
				}
			);
			const json = (await res.json()) as { ok: boolean; data: Row };
			if (!json.ok) throw new Error("Failed updating row color");
			const row = json.data;
			const rec = row.data;
			const keyCol = dataset?.keyColumn;
			if (!keyCol) throw new Error("No keyColumn on dataset");
			const keyVal = rec[keyCol];
			if (!keyVal) throw new Error(`Key "${keyCol}" missing in row data`);
			const rest: RSS = { ...rec };
			delete rest[keyCol];
			const k = String(keyVal);
			const newRow: Row = {
				data: rest,
				id: row.id,
				label: row.label ?? "",
				code: row.code,
				theme: row.theme,
				note: row.note,
				label_color: row.label_color,
                code_color: row.code_color,
				fileId: row.id,
			};
			console.log(newRow);
			setRows((prev) => ({ ...prev, [k]: newRow }));
		} catch (error) {
			console.log(error);
		} finally {
			setProcessing(false);
		}
	};

	const onKeyDown = async (e: React.KeyboardEvent<HTMLDivElement>) => {
		if (!colors.length) return;

		if (e.key === "ArrowDown") {
			e.preventDefault();
			setColorIndex((i) => (i + 1) % colors.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setColorIndex((i) => (i - 1 + colors.length) % colors.length);
		} else if (e.key === "Enter") {
			e.preventDefault();
			await updateRowColor(rows[keys[currentIndex]].id, colors[colorIndex].value);
			setOpenColors(false);
		} else if (e.key === "Escape") {
			e.preventDefault();
			setOpenColors(false);
		}
	};

	return {
		keys,
		rows,
		stats,
		currentIndex,
		setCurrentIndex,
		isLoading,
		dataset,
		updateCode,
		updateTheme,
		tokens,
		exportCSV,
		getLabelStats,
		codes,
		setCodes,
		themes,
		setThemes,
		processing,
		stayOnPage,
		setStayOnPage,
		notes,
		setNotes,
		updateNotes,
		colors,
		setColors,
		colorIndex,
		setColorIndex,
		onKeyDown,
		openColors,
		setOpenColors,
		updateRowColor,
	};
}
