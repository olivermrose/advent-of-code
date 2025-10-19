import input from "$input/2020/05.txt";
import { register } from "$lib/aoc";

export default function day05() {
	const passes = input
		.split("\n")
		.map((line) => Number.parseInt(line.replace(/[FL]/g, "0").replace(/[BR]/g, "1"), 2));

	const max = Math.max(...passes);
	const seats = Array.from({ length: max }, (_, i) => i);

	return [max, seats.filter((id) => !passes.includes(id)).at(-1)];
}

register(day05, "Binary Boarding", [885, 623]);
