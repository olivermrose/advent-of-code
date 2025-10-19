import input from "$input/2018/25.txt";
import { register } from "$lib/aoc";

export default function day25() {
	const points = input.split("\n").map((line) => line.split(",").map(Number));
}

register(day25, "Four-Dimensional Adventure", 394);
