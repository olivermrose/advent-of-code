import input from "$input/2024/04.txt";
import { register } from "$lib/aoc";

import { sum, windows } from "c8n";

// prettier-ignore
const NEIGHBORS = [
	[-1, -1], [-1, 0], [-1, 1],
	[ 0, -1],          [ 0, 1],
	[ 1, -1], [ 1, 0], [ 1, 1],
]

function search(grid: string[], word: string) {
	const rows = grid.length;
	const cols = grid[0].length;

	let count = 0;

	function checkMatch(x: number, y: number, dx: number, dy: number) {
		if (x < 0 || x >= rows || y < 0 || y >= cols) {
			return false;
		}

		for (let i = 0; i < word.length; i++) {
			const nx = x + dx * i;
			const ny = y + dy * i;

			if (nx < 0 || nx >= rows || ny < 0 || ny >= cols || grid[nx][ny] !== word[i]) {
				return false;
			}
		}

		return true;
	}

	for (let x = 0; x < rows; x++) {
		for (let y = 0; y < cols; y++) {
			if (grid[x][y] === "X") {
				for (const [dx, dy] of NEIGHBORS) {
					if (checkMatch(x, y, dx, dy)) count++;
				}
			}
		}
	}

	return count;
}

function countXMasOccurrences(grid: string[]) {
	return windows(grid, 3)
		.map((ln) => {
			let count = 0;

			let main = "";
			let anti = "";

			for (let i = 1; i < grid[0].length - 1; i++) {
				if (ln[1][i] !== "A") {
					continue;
				}

				main += ln[0][i - 1];
				main += ln[2][i + 1];

				anti += ln[0][i + 1];
				anti += ln[2][i - 1];

				count +=
					(main === "MS" || main === "SM") && (anti === "MS" || anti === "SM") ? 1 : 0;
			}

			return count;
		})
		.reduce((a, b) => a + b, 0);
}

export default function day04() {
	const grid = input.split("\n");

	return [search(grid, "XMAS"), countXMasOccurrences(grid)];
}

register(day04, "Ceres Search", [2370]);
