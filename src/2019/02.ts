import input from "$input/2019/02.txt";
import { register } from "$lib/aoc";

const OUTPUT = 19_690_720;

export default function day02() {
	const integers = input.split(",").map(Number);

	function run(noun: number, verb: number) {
		const values = [integers[0], noun, verb, ...integers.slice(3)];

		for (let i = 0; i < values.length; i += 4) {
			const opcode = values[i];
			const a = values[values[i + 1]];
			const b = values[values[i + 2]];
			const address = values[i + 3];

			if (opcode === 1) {
				values[address] = a + b;
			} else if (opcode === 2) {
				values[address] = a * b;
			} else if (opcode === 99) {
				break;
			}
		}

		return values[0];
	}

	let noun = 0;
	let verb = 0;

	for (let i = 10_000; i--; ) {
		noun = Math.floor(i / 100);
		verb = i % 100;

		if (run(noun, verb) === OUTPUT) {
			break;
		}
	}

	return [run(12, 2), 100 * noun + verb];
}

register(day02, "1202 Program Alarm", [9_581_917, 2505]);
