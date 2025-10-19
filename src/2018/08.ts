import input from "$input/2018/08.txt";
import { register } from "$lib/aoc";

import { sum } from "c8n";

function process(nodes: number[]): [number, number, number[]] {
	const [children, entries] = nodes.splice(0, 2);

	const values: number[] = [];
	let metadata = 0;

	for (let i = 0; i < children; i++) {
		const [total, value, root] = process(nodes);
		nodes = root;

		metadata += total;
		values.push(value);
	}

	metadata += sum(nodes.slice(0, entries));

	if (!children) {
		return [metadata, sum(nodes.slice(0, entries)), nodes.slice(entries)];
	}

	return [
		metadata,
		sum(nodes.slice(0, entries).map((node) => values[node - 1] ?? 0)),
		nodes.slice(entries),
	];
}

export default function day08() {
	const numbers = input.split(" ").map(Number);

	const [metadata, root] = process(numbers);
	return [metadata, root];
}

register(day08, "Memory Maneuver", [43_996, 35_189]);
