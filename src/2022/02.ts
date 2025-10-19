import input from "$input/2022/02.txt";
import { register } from "$lib/aoc";

export default function day02() {
	let score1 = 0;
	let score2 = 0;

	const X = "X".charCodeAt(0); // 88

	for (const line of input.split("\n")) {
		const opponent = line[0].charCodeAt(0);
		const response = line[2].charCodeAt(0);

		score1 += response - X + 1;

		/**
		 * - |  A  B  C     A B C    A B C
		 * ==|========= -20 ===== %3 =====
		 * X | 23 22 21     3 2 1    0 2 1
		 * Y | 24 23 22     4 3 2    1 0 2
		 * Z | 25 24 23     5 4 3    2 1 0
		 */
		const outcome1 = (response - opponent - 20) % 3;
		score1 += [3, 6, 0][outcome1];

		/**
		 * + |  A   B   C       A B C    A B C
		 * ==|============ -153 ===== %3 =====
		 * X | 153 154 155      0 1 2    0 1 2
		 * Y | 154 155 156      1 2 3    1 2 0
		 * Z | 155 156 157      2 3 4    2 0 1
		 */
		const outcome2 = (response + opponent - 153) % 3;
		score2 += (outcome2 || 3) + (response - X) * 3;
	}

	return [score1, score2];
}

register(day02, "Rock Paper Scissors");
