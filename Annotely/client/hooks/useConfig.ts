import { getColors } from "@/lib/utils";
import { Dataset, HighlightPatternType, Label } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const useConfig = (id: string) => {
	const [dataset, setDataset] = useState<Dataset | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [processing, setProcessing] = useState<boolean>(false);
	const [selectedColumns, setSelectedColumns] = useState<string[]>([]);
	const [highlightColor, setHighlightColor] = useState<string>();
	const [selectedFile, setSelectedFile] = useState<number>();
	const [keywords, setKeywords] = useState<string>("");
	const [keyColumn, setKeyColumn] = useState<string | undefined>(undefined);
	const [labels, setLabels] = useState<Label[]>([]);
	const [inputLabels, setInputLabels] = useState<string>("");
	const [highlights, setHighlights] = useState<HighlightPatternType[]>([]);
	const router = useRouter();
	const highlightColors = [
		"#F0A000",
		"#A0DF05",
		"#B000D0",
		"#F00040",
		"#FFDDAA",
		"#80FF80",
		"#FFA0FF",
		"#00FFFF",
		"#FFB6C1",
		"#D3D3D3",
		"#ADD8E6",
		"#90EE90",
		"#FFDEAD",
		"#E6E6FA",
		"#FFB347",
		"#CFCFC4",
		"#FF6961",
		"#77DD77",
		"#AEC6CF",
		"#F49AC2",
		"#00FFFF",
		"#FFB6C1",
		"#D3D3D3",
		"#ADD8E6",
		"#90EE90",
		"#005B96",
		"#FFA07A",
		"#2B3440",
		"#243B55",
		"#1F3A3A",
		"#342A4A",
		"#3A2F2B",
		"#5A4A1F",
	];

	useEffect(() => {
		loadDataset(id);
	}, [id]);

	const loadDataset = async (id: string) => {
		setIsLoading(true);
		try {
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/dataset/${id}`,
				{
					method: "GET",
					cache: "no-store",
				}
			);

			if (!res.ok) {
				const t = await res.text();
				throw new Error(t || `Failed to load files (${res.status})`);
			}

			const json = await res.json();
			const data: Dataset = json.data;

			setDataset(data ?? []);
			setSelectedColumns(data.selectedColumns ?? []);
			setHighlightColor(data.highlightColor ?? "#FA0");
			setKeywords(data.keywords.join(", "));
			setLabels(data.labels);
			setKeyColumn(data.keyColumn);
			setInputLabels(data.labels.map((l) => l.name).join(", "));
			setHighlights(data.highlights);
			console.log(json);
		} catch (error) {
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	const saveConfig = async () => {
		setProcessing(true);
		try {
			console.log("KW:", keywords);
			console.log("L:", labels);
			const res = await fetch(
				`${process.env.NEXT_PUBLIC_BASE_URL}/dataset/config/${id}`,
				{
					method: "PATCH",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						selectedColumns,
						highlightColor,
						keyColumn,
						highlights,
						configured: true,
						keywords: keywords.split(","),
						labels: normLabels(inputLabels),
					}),
				}
			);

			if (!res.ok) {
				const t = await res.text();
				throw new Error(t || `Failed to update config (${res.status})`);
			}
			const json = await res.json();
			console.log(json);
			router.push(`/dataset/label/${id}`);
		} catch (error) {
			console.log(error);
		} finally {
			setProcessing(false);
		}
	};

	const normLabels = (v: string): Label[] => {
		const colors = getColors(v.length);
		return v
			.trim()
			.split(",")
			.map((l, idx) => ({
				name: l,
				color: colors[idx],
			}));
	};

	const addHighlight = () => {
		setHighlights((p) => [
			...p,
			{ id: p.length, pattern: "", color: highlightColors[0] },
		]);
	};

	const removeHighlight = (id: number) => {
		setHighlights((p) => p.filter((h) => h.id !== id));
	};

	const updateHighlight = ({
		id,
		pattern,
		color,
	}: {
		id: number;
		pattern: string | RegExp;
		color: string;
	}) => {
		setHighlights((p) => {
			const newH = [...p];
			const index = newH.findIndex((h) => h.id === id);
			if (color && !color.match(/^#([a-f\d]{3}|[a-f\d]{6})$/i))
				return newH;
			if (index !== -1) {
				newH[index] = { id, pattern, color };
			}
			return newH;
		});
	};

	return {
		dataset,
		isLoading,
		selectedColumns,
		setSelectedColumns,
		highlightColors,
		highlightColor,
		setHighlightColor,
		keywords,
		setKeywords,
		keyColumn,
		setKeyColumn,
		selectedFile,
		setSelectedFile,
		saveConfig,
		labels,
		setLabels,
		inputLabels,
		setInputLabels,
		processing,
		highlights,
		addHighlight,
		removeHighlight,
		updateHighlight,
	};
};
