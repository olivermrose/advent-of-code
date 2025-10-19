/* eslint-disable no-extend-native, no-new-func */

import input from "$input/2020/18.txt";
import { register } from "$lib/aoc";

import { sum } from "c8n";

// Does this count as abusing JS? ;)
export default function day18() {
	const homework = input
		.split("\n")
		.map((line) => line.replace(/\d/g, "($&)").replace(/\+/g, "['+']"));

	// @ts-ignore
	Number.prototype["+"] = new Function("n", "return this + n");

	// @ts-ignore
	Number.prototype["*"] = new Function("n", "return this * n");

	return [
		sum(homework.map((expr) => expr.replace(/\*/g, "['*']")).map(eval)),
		sum(homework.map(eval)),
	];
}

register(day18, "Operation Order", [3_159_145_843_816, 55_699_621_957_369]);
