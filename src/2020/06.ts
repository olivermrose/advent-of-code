import input from "$input/2020/06.txt";
import { register } from "$lib/aoc";

export default function day06() {
	const groups = input.split("\n\n").map((block) => block.split("\n").map((line) => [...line]));

	let any = 0;
	let all = 0;

	for (const answers of groups) {
		any += new Set(answers.flat()).size;
		all += answers.reduce((acc, answer) => acc.filter((char) => answer.includes(char))).length;
	}

	return [any, all];
}

register(day06, "Custom Customs", [7120, 3570]);
