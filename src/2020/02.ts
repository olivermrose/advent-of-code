import input from "$input/2020/02.txt";
import { register } from "$lib/aoc";

import { count } from "c8n";

export default function day02() {
	const list = input.split("\n").map((line) => line.split(/[- ]/));

	let oldValid = 0;
	let newValid = 0;

	for (const [lo, hi, [letter], password] of list) {
		const min = Number(lo);
		const max = Number(hi);

		const occurrences = count(password, (c) => c === letter);

		const first = password[min - 1] === letter ? 1 : 0;
		const last = password[max - 1] === letter ? 1 : 0;

		oldValid += min <= occurrences && occurrences <= max ? 1 : 0;
		newValid += first ^ last;
	}

	return [oldValid, newValid];
}

register(day02, "Password Philosophy", [603, 404]);
