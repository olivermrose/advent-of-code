import input from "$input/2019/06.txt";
import { register } from "$lib/aoc";

export default function day06() {
	const map = input.split("\n").map((line) => line.split(")"));

	const orbits: Record<string, string> = {};
	const counts: Record<string, number> = {};

	for (const [a, b] of map) {
		orbits[b] = a;
	}

	function distance(object: string) {
		if (object === "COM") return 0;
		if (counts[object]) return counts[object];

		counts[object] = 1 + distance(orbits[object]);
		return counts[object];
	}

	function traverse(object: string) {
		const path: string[] = [];

		while (object !== "COM") {
			path.push(object);
			object = orbits[object];
		}

		return path;
	}

	const you = traverse(orbits.YOU);
	const san = traverse(orbits.SAN);

	const objects = new Set(you);
	let transfers = 0;

	for (const object of san) {
		if (objects.has(object)) {
			transfers = you.indexOf(object) + san.indexOf(object);
			break;
		}
	}

	return [Object.keys(orbits).reduce((sum, object) => sum + distance(object), 0), transfers];
}

register(day06, "Universal Orbit Map", [315_757, 481]);
