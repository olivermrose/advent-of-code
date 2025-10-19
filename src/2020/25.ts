import input from "$input/2020/25.txt";
import { register } from "$lib/aoc";

const DIVISOR = 2020_12_27;

export default function day25() {
	const [card, door] = input.split("\n").map(Number);
	let key = 1;

	for (let value = 1; value !== card; ) {
		value = (value * 7) % DIVISOR;
		key = (key * door) % DIVISOR;
	}

	return key;
}

register(day25, "Combo Breaker", 6_011_069);
