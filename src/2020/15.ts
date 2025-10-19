import input from "$input/2020/15.txt";
import { register } from "$lib/aoc";

export default function day15() {
	const starting = input.split(",").map(Number);

	function speak(target: number) {
		const spoken = Array.from<number>({ length: target });
		starting.forEach((number, i) => (spoken[number] = i + 1));

		let current = starting.at(-1)!;

		for (let i = starting.at(-2)!; i < target; i++) {
			const previous = spoken[current];
			spoken[current] = i;

			current = previous ? i - previous : 0;
		}

		return current;
	}

	return [speak(2020), speak(30_000_000)];
}

register(day15, "Rambunctious Recitation", [1618, 548_531]);
