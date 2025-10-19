/* eslint-disable unicorn/prefer-includes */

import input from "$input/2018/02.txt";
import { register } from "$lib/aoc";

import { countBy } from "c8n";

export default function day02() {
	const candidates = input.split("\n");
	const patterns = new Set<string>();

	let two = 0;
	let three = 0;
	let common = "";

	for (const id of candidates) {
		const counts = countBy(id, (letter) => letter);

		two += counts.values().some((v) => v === 2) ? 1 : 0;
		three += counts.values().some((v) => v === 3) ? 1 : 0;

		if (common) continue;

		for (let i = 0; i < id.length; i++) {
			const pattern = `${id.slice(0, i)}.${id.slice(i + 1)}`;

			if (patterns.has(pattern)) {
				common = pattern.replace(".", "");
				break;
			}

			patterns.add(pattern);
		}
	}

	return [two * three, common];
}

register(day02, "Inventory Management System", [7904, "wugbihckpoymcpaxefotvdzns"]);
