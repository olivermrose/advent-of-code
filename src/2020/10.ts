import input from "$input/2020/10.txt";
import { register } from "$lib/aoc";

import { zip } from "c8n";

export default function day10() {
	const joltages = input
		.split("\n")
		.map(Number)
		.sort((a, b) => a - b);

	const jolts: Record<number, number> = { 1: 0, 3: 0 };
	const arrangements: Record<number, number> = { 0: 1 };

	const adapters = [0, ...joltages, Math.max(...joltages) + 3];

	for (const [a, b] of zip(adapters.slice(1), adapters)) {
		jolts[a - b]++;

		arrangements[a] = [3, 2, 1]
			.map((rating) => arrangements[a - rating] ?? 0)
			.reduce((sum, val) => sum + val);
	}

	return [jolts[1] * jolts[3], arrangements[adapters.at(-1)!]];
}

register(day10, "Adapter Array", [2240, 99_214_346_656_768]);
