import fs from "node:fs/promises";
import process from "node:process";
import util from "node:util";

const sessionCookie = process.env.AOC_SESSION;

if (!sessionCookie) {
	throw new Error("AOC_SESSION environment variable is not set");
}

const args = util.parseArgs({
	args: process.argv.slice(2),
	allowPositionals: true,
});

const [year, day] = args.positionals;

async function download(year: string, day: string) {
	const response = await fetch(`https://adventofcode.com/${year}/day/${day}/input`, {
		headers: {
			Cookie: `session=${sessionCookie}`,
		},
	});

	const input = await response.text();
	const path = `./input/${year}/${day.padStart(2, "0")}.txt`;

	try {
		await fs.access(path, fs.constants.W_OK);
		console.warn(`${year}/${day} already exists`);
	} catch {
		try {
			await fs.mkdir(`./input/${year}`);
		} catch {}

		await fs.writeFile(path, input);
		console.log(`${year}/${day} created`);
	}
}

const now = new Date();
const activeYear = now.getMonth() < 11 ? now.getFullYear() - 1 : now.getFullYear();

if (year === "all") {
	for (let i = 2015; i <= activeYear; i++) {
		for (let j = 1; j <= 25; j++) {
			await download(String(i), String(j));
		}
	}
} else if (!/20\d{2}/.test(year)) {
	await download(String(activeYear), year);
} else {
	for (let i = 1; i <= 25; i++) {
		await download(year, String(i));
	}
}
