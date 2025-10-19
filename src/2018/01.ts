import input from "$input/2018/01.txt";
import { register } from "$lib/aoc";

export default function day01() {
	const changes = input.split("\n").map(Number);

	let frequency = 0;
	let twice = false;

	const reached = new Set([0]);

	while (!twice) {
		for (const change of changes) {
			frequency += change;

			if (reached.has(frequency)) {
				twice = true;
				break;
			}

			reached.add(frequency);
		}
	}

	return [eval(changes.join("+")), frequency];
}

register(day01, "Chronal Calibration", [425, 57_538]);
