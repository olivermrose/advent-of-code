import input from "$input/2021/01.txt";
import { register } from "$lib/aoc";

import { sum, windows } from "c8n";

function count(depths: number[]) {
	let increases = 0;

	for (let i = 0; i < depths.length; i++) {
		if (depths[i] > depths[i - 1]) increases++;
	}

	return increases;
}

export default function day01() {
	const depths = input.split("\n").map(Number);

	return [count(depths), count(windows(depths, 3).map(sum).toArray())];
}

register(day01, "Sonar Sweep");
