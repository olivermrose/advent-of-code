import input from "$input/2024/10.txt";
import { register } from "$lib/aoc";
import { divmod } from "$lib/math";

export default function day10() {
	const map = input.split("\n").map((line) => [...line].map(Number));

	function hike(prev: number, x: number, y: number) {
		let points = new Set<string>();
		const height = map[y]?.[x];

		if (height) {
			if (height > prev && height - prev === 1) {
				if (height === 9) {
					points.add(`${x},${y}`);
				} else {
					points = points
						.union(hike(height, x + 1, y))
						.union(hike(height, x, y + 1))
						.union(hike(height, x - 1, y))
						.union(hike(height, x, y - 1));
				}
			}
		}

		return points;
	}

	let score = 0;

	for (let y = 0; y < map.length; y++) {
		for (let x = 0; x < map[y].length; x++) {
			const height = map[y][x];
			if (height !== 0) continue;

			const points = new Set<string>()
				.union(hike(height, x + 1, y))
				.union(hike(height, x, y + 1))
				.union(hike(height, x - 1, y))
				.union(hike(height, x, y - 1));

			score += points.size;
		}
	}

	return [score];
}

register(day10, "Hoof It");
