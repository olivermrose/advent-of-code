import input from "$input/2018/04.txt";
import { register } from "$lib/aoc";
import { sum } from "c8n";

// todo: variable names
export default function day04() {
	const records = input.split("\n").sort();

	const sleepTimes = new Map<number, number[]>();

	let currentGuard = 0;
	let start = 0;

	for (const record of records) {
		const [, minute, action] = /\[.+?(\d+)] (.+)/.exec(record)!;

		if (action.startsWith("Guard")) {
			const [, id] = /#(\d+)/.exec(action)!;
			currentGuard = Number(id);

			if (!sleepTimes.has(currentGuard)) {
				sleepTimes.set(
					currentGuard,
					Array.from({ length: 60 }, () => 0),
				);
			}
		} else if (action === "falls asleep") {
			start = Number(minute);
		} else if (action === "wakes up") {
			const times = sleepTimes.get(currentGuard)!;

			for (let i = start; i < Number(minute); i++) {
				times[i]++;
			}
		}
	}

	let sleepiest = 0;

	let max = 0;
	let maxMin = 0;

	let bestGuard = 0;
	let bestMin = 0;

	for (const [guard, minutes] of sleepTimes) {
		const total = sum(minutes);

		if (total > max) {
			max = total;
			sleepiest = guard;
		}

		for (let i = 0; i < 60; i++) {
			if (minutes[i] > maxMin) {
				maxMin = minutes[i];
				bestGuard = guard;
				bestMin = i;
			}
		}
	}

	const minute = sleepTimes
		.get(sleepiest)!
		.reduce((max, count, min) => (count > sleepTimes.get(sleepiest)![max] ? min : max));

	return [sleepiest * minute, bestGuard * bestMin];
}

register(day04, "Repose Record", [84_834, 53_427]);
