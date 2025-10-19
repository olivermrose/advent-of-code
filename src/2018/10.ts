import input from "$input/2018/10.txt";
import { ocr, register } from "$lib/aoc";

export default function day10() {
	const points = input.split("\n").map((line) => {
		const coords = line.match(/-?\d+/g)!.map(Number);

		return {
			pos: coords.slice(0, 2),
			vel: coords.slice(2),
		};
	});

	const rows: number[][] = [];
	let seconds = 0;

	for (let i = 1; ; i++) {
		for (const point of points) {
			point.pos[0] += point.vel[0];
			point.pos[1] += point.vel[1];
		}

		const xs = points.map((p) => p.pos[0]);
		const ys = points.map((p) => p.pos[1]);

		const minX = Math.min(...xs);
		const maxX = Math.max(...xs);

		const minY = Math.min(...ys);
		const maxY = Math.max(...ys);

		const height = Math.abs(maxY - minY);

		if (height <= 10) {
			for (let y = minY; y <= maxY; y++) {
				const row: number[] = [];

				for (let x = minX; x <= maxX; x++) {
					row.push(points.some((p) => p.pos[0] === x && p.pos[1] === y) ? 1 : 0);
				}

				rows.push(row);
			}

			seconds = i;
			break;
		}
	}

	return [ocr(rows), seconds];
}

register(day10, "The Stars Align", ["GFANEHKJ", 10_086]);
