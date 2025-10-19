import input from "$input/2021/10.txt";
import { register } from "$lib/aoc";

const POINTS: Record<string, number[]> = {
	")": [3, 1],
	"]": [57, 2],
	"}": [1197, 3],
	">": [25_137, 4],
};

const PAIRS: Record<string, string> = {
	"(": ")",
	"[": "]",
	"{": "}",
	"<": ">",
};

export default function day10() {
	const chunks = input.split("\n").map((line) => [...line]);
	const scores: [Record<string, number>, number[]] = [{}, []];

	outer: for (const chunk of chunks) {
		const open = [];
		let score = 0;

		for (const char of chunk) {
			if (char in PAIRS) {
				open.push(char);
			} else if (PAIRS[open.pop()!] !== char) {
				scores[0][char] = (scores[0][char] ?? 0) + 1;
				continue outer;
			}
		}

		while (open.length) {
			score = score * 5 + POINTS[PAIRS[open.pop()!]][1];
		}

		scores[1].push(score);
	}

	return [
		Object.entries(scores[0]).reduce(
			(score, [char, count]) => score + POINTS[char][0] * count,
			0,
		),
		scores[1].sort((a, b) => a - b)[(scores[1].length / 2) | 0],
	];
}

register(day10, "Syntax Scoring");
