import input from "$input/2020/01.txt";
import { register } from "$lib/aoc";

export default function day01() {
	const expenses = new Set(input.split("\n").map(Number));

	function find(entries: number, target = 2020): number[] | undefined {
		if (entries === 1) {
			return expenses.has(target) ? [target] : undefined;
		}

		for (const expense of expenses) {
			const found = find(entries - 1, target - expense);

			if (found) {
				return [...found, expense];
			}
		}
	}

	const [a, b] = find(2)!;
	const [i, j, k] = find(3)!;

	return [a * b, i * j * k];
}

register(day01, "Report Repair", [982_464, 162_292_410]);
