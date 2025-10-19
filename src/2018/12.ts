import input from "$input/2018/12.txt";
import { register } from "$lib/aoc";
import { windows, zip } from "c8n";

export default function day12() {
	const initial = input
		.split(" ")[2]
		.split("")
		.map<number>((pot) => (pot === "#" ? 1 : 0));

	const notes = input.split("\n\n")[1].split("\n");

	const rules = new Map<string, number>();
	const sums: Record<number, number> = {};

	for (const note of notes) {
		const [llcrr, n] = note.split(" => ");
		const pattern = [...llcrr].map((pot) => (pot === "#" ? 1 : 0)).join("");

		rules.set(pattern, n === "#" ? 1 : 0);
	}

	let plants = initial;
	let generations = 0;
	let left = 0;

	const diffs = Array.from({ length: 10 }, () => 0);
	sums[0] = plants.reduce((sum, pot, i) => sum + (pot ? i : 0), 0);

	for (let i = 1; ; i++) {
		plants = windows([0, 0, 0, 0, ...plants, 0, 0, 0, 0], 5)
			.map((pattern) => rules.get(pattern.join("")) ?? 0)
			.toArray();

		left -= 2;

		const rest = plants.map((_, i) => i + left);
		sums[i] = zip(plants, rest).reduce((sum, [pot, i]) => sum + (pot ? i : 0), 0);

		diffs.shift();
		diffs.push(sums[i] - sums[i - 1]);

		if (new Set(diffs).size === 1) {
			generations = i;
			break;
		}
	}

	return [sums[20], sums[generations] + diffs[0] * (50_000_000_000 - generations)];
}

register(day12, "Subterranean Sustainability", [2063, 1_600_000_000_328]);
