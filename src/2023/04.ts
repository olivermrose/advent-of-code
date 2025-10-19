import input from "$input/2023/04.txt";
import { register } from "$lib/aoc";

export default function day04() {
	const cards = input.split("\n").map((line) =>
		line
			.split(": ")[1]
			.split(" | ")
			.map((list) => list.split(" ").map(Number)),
	);
}

register(day04, "Scratchcards");
