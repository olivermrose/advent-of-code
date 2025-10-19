import input from "$input/2019/01.txt";
import { register } from "$lib/aoc";

import { sum } from "c8n";

const calc = (mass: number) => Math.floor(mass / 3) - 2;

export default function day01() {
	const masses = input.split("\n").map(Number);
	let fuel = 0;

	for (let mass of masses) {
		mass = calc(mass);

		while (mass > 0) {
			fuel += mass;
			mass = calc(mass);
		}
	}

	return [sum(masses.map(calc)), fuel];
}

register(day01, "The Tyranny of the Rocket Equation", [3_287_899, 49_289_63]);
