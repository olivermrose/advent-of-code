import input from "$input/2022/03.txt";
import { register } from "$lib/aoc";

export default function day03() {
	const prioritySum = 0;

	for (const line of input.split("\n")) {
		const firstCompartment = line.slice(0, line.length / 2);
		const secondCompartment = line.slice(line.length / 2);
	}
}

register(day03, "Rucksack Reorganization");
