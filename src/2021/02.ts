import input from "$input/2021/02.txt";
import { register } from "$lib/aoc";

export default function day02() {
	const instructions = input.split("\n").map((line) => line.split(" "));
	const depths = [0, 0];

	let position = 0;
	let aim = 0;

	for (const [command, x] of instructions) {
		const units = Number(x);

		if (command === "forward") {
			position += units;
			depths[1] += aim * units;
		} else {
			const direction = command === "up" ? -units : units;

			aim += direction;
			depths[0] += direction;
		}
	}

	return [depths[0] * position, depths[1] * position];
}

register(day02, "Dive!");
