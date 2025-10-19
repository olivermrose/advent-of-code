import input from "$input/2018/06.txt";
import { register } from "$lib/aoc";

import { getOrSet, minmax } from "c8n";

const THRESHOLD = 10_000;

export default function day06() {
	const coords = input.split("\n").map((line) => {
		const [x, y] = line.split(", ").map(Number);
		return { x, y };
	});

	let regionSize = 0;

	const [minX, maxX] = minmax(coords.map((c) => c.x));
	const [minY, maxY] = minmax(coords.map((c) => c.y));

	const sizes = new Map<string, number>();
	const areas = new Set<string>();

	for (let x = minX; x <= maxX; x++) {
		for (let y = minY; y <= maxY; y++) {
			const distances = coords
				.map((c) => ({
					coord: c,
					distance: Math.abs(c.x - x) + Math.abs(c.y - y),
				}))
				.sort((a, b) => a.distance - b.distance);

			const closest = distances[0];

			if (closest.distance !== distances[1].distance) {
				const point = `${closest.coord.x},${closest.coord.y}`;
				sizes.set(point, getOrSet(sizes, point, 0) + 1);

				if (x === minX || x === maxX || y === minY || y === maxY) {
					areas.add(point);
				}
			}

			const total = coords.reduce((sum, c) => sum + Math.abs(c.x - x) + Math.abs(c.y - y), 0);
			if (total < THRESHOLD) regionSize++;
		}
	}

	const finiteSizes = sizes
		.entries()
		.filter(([point]) => !areas.has(point))
		.map(([_, size]) => size);

	return [Math.max(...finiteSizes), regionSize];
}

register(day06, "Chronal Coordinates", [5626, 46_554]);
