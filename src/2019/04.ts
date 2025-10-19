import input from "$input/2019/04.txt";
import { register } from "$lib/aoc";

export default function day04() {
	const [lower, upper] = input.split("-").map(Number);

	let matching1 = 0;
	let matching2 = 0;

	for (let i = lower; i < upper; i++) {
		matching1 += /^(?=1*2*3*4*5*6*7*8*9*$).*(\d)\1/.test(`${i}`) ? 1 : 0;
		matching2 += /^(?=1*2*3*4*5*6*7*8*9*$).*(\d)(?<!(?=\1)..)\1(?!\1)/.test(`${i}`) ? 1 : 0;
	}

	return [matching1, matching2];
}

register(day04, "Secure Container", [1033, 670]);
