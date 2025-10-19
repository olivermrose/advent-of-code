import input from "$input/2018/05.txt";
import { register } from "$lib/aoc";

function react(polymer: string) {
	const produced = ["."];

	for (const unit of polymer) {
		const last = produced.at(-1)!;

		if (last !== unit && last.toLowerCase() === unit.toLowerCase()) {
			produced.pop();
		} else {
			produced.push(unit);
		}
	}

	return produced.length - 1;
}

export default function day05() {
	const lengths: number[] = [];

	for (const char of "abcdefghijklmnopqrstuvwxyz") {
		const units = [];

		for (const unit of input) {
			if (unit.toLowerCase() !== char) {
				units.push(unit);
			}
		}

		lengths.push(react(units.join("")));
	}

	return [react(input), Math.min(...lengths)];
}

register(day05, "Alchemical Reduction", [9462, 4952]);
