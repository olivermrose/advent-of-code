import input from "$input/2022/01.txt";
import { register } from "$lib/aoc";

export default function day01() {
	const calories = input
		.split("\n\n")
		.map((group) => group.split("\n").reduce((a, b) => a + Number(b), 0));

	return [
		Math.max(...calories),
		calories
			.sort()
			.slice(-3)
			.reduce((a, b) => a + b),
	];
}

register(day01, "Calorie Counting");
