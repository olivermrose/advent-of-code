import input from "$input/2021/06.txt";
import { register } from "$lib/aoc";

import { sum } from "c8n";

export default function day06() {
	const fish = input.split(",").map(Number);

	function spawn() {
		// eslint-disable-next-line unicorn/no-new-array
		const fishes = new Array(9).fill(0);

		for (const age of fish) {
			fishes[age]++;
		}

		return fishes;
	}

	function simulate(days: number) {
		const fish = spawn();

		for (let i = 0; i < days; i++) {
			fish[(i + 7) % 9] += fish[i % 9];
		}

		return sum(Object.values(fish));
	}

	return [simulate(80), simulate(256)];
}

register(day06, "Lanternfish");
