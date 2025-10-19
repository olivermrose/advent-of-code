import input from "$input/2020/03.txt";
import { register } from "$lib/aoc";

const SLOPES = [
	[1, 1],
	[3, 1],
	[5, 1],
	[7, 1],
	[1, 2],
];

export default function day03() {
	const map = input.split("\n");
	const trees: number[] = [];

	for (const [x, y] of SLOPES) {
		let encountered = 0;

		for (let i = 1; i < map.length / y; i++) {
			if (map[i * y][(i * x) % map[0].length] === "#") {
				encountered++;
			}
		}

		trees.push(encountered);
	}

	return [trees[1], trees.reduce((a, b) => a * b)];
}

register(day03, "Toboggan Trajectory", [268, 3_093_068_400]);
