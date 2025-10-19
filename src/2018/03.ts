import input from "$input/2018/03.txt";
import { register } from "$lib/aoc";

import { count, getOrSet } from "c8n";

export default function day03() {
	const claims = input.split("\n").map((line) => line.match(/\d+/g)!.map(Number));

	const fabric = new Map<string, number[]>();
	const overlaps = new Map<number, Set<number>>();

	for (const [a, left, top, width, height] of claims) {
		overlaps.set(a, new Set());

		for (let x = left; x < left + width; x++) {
			for (let y = top; y < top + height; y++) {
				const position = `${x},${y}`;

				if (fabric.has(position)) {
					for (const b of fabric.get(position)!) {
						overlaps.get(b)!.add(a);
						overlaps.get(a)!.add(b);
					}
				}

				getOrSet(fabric, position, []).push(a);
			}
		}
	}

	return [
		count(fabric.values(), (v) => v.length > 1),
		overlaps.keys().find((id) => overlaps.get(id)!.size === 0),
	];
}

register(day03, "No Matter How You Slice It", [119_572, 775]);
