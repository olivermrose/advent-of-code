import input from "$input/2020/04.txt";
import { register } from "$lib/aoc";

const RULES: Record<string, (value: string) => boolean> = {
	byr: (value) => /19[^01]\d|200[0-2]/.test(value),
	iyr: (value) => /20(1\d|20)/.test(value),
	eyr: (value) => /20(2\d|30)/.test(value),
	hgt: (value) => /^((59|6\d|7[0-6])in|(1[5-8]\d|19[0-3])cm)/.test(value),
	hcl: (value) => /#[a-f\d]{6}/.test(value),
	ecl: (value) => /amb|blu|brn|gry|grn|hzl|oth/.test(value),
	pid: (value) => /^\d{9}$/.test(value),
};

export default function day04() {
	const passports = input
		.split("\n\n")
		.map((block) => block.split("\n").flatMap((line) => line.split(/\s+/)));

	let valid1 = 0;
	let valid2 = 0;

	for (const passport of passports) {
		const fields = passport.filter((field) => !field.startsWith("cid"));
		let passed = 0;

		if (fields.length === 7) {
			valid1++;

			for (const [field, value] of fields.map((field) => field.split(":"))) {
				passed += RULES[field](value) ? 1 : 0;
			}

			valid2 += passed === 7 ? 1 : 0;
		}
	}

	return [valid1, valid2];
}

register(day04, "Passport Processing", [264, 224]);
