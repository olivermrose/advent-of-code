import input from "$input/2024/06.txt";
import { register } from "$lib/aoc";

export default function day06() {
	const map = input.split("\n").map((line) => [...line]);

	const visited = new Set<string>();
	const visitedDirections = new Set<string>();

	const directions = [
		[-1, 0],
		[0, 1],
		[1, 0],
		[0, -1],
	];

	let position = [0, 0];
	let direction = -1;

	const patrol = [];

	for (let x = 0; x < map.length; x++) {
		for (let y = 0; y < map[0].length; y++) {
			if (map[x][y] === "^") {
				position = [x, y];
				direction = "^>v<".indexOf(map[x][y]);
				break;
			}
		}
	}

	visited.add(position.join(","));

	function inMap(x: number, y: number) {
		return x >= 0 && x < map.length && y >= 0 && y < map[0].length;
	}

	while (true) {
		const [dx, dy] = directions[direction];
		const nx = position[0] + dx;
		const ny = position[1] + dy;

		if (!inMap(nx, ny) || map[nx][ny] === "#") {
			direction = (direction + 1) % 4;
		} else {
			position = [nx, ny];
			visited.add(position.join(","));
		}

		const state = `${position.join(",")}:${direction}`;

		if (visitedDirections.has(state)) break;
		visitedDirections.add(state);

		patrol.push({ position, direction });
		// if (!inMap(position[0] + dx, position[1] + dy)) break;
	}

	console.log(patrol);

	return [visited.size - 1];
}

register(day06, "Guard Gallivant", [4_758]);
