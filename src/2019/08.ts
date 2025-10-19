import input from "$input/2019/08.txt";
import { ocr, register } from "$lib/aoc";

const WIDTH = 25;
const HEIGHT = 6;

const SIZE = WIDTH * HEIGHT;

export default function day08() {
	const password = input.split("").map(Number);

	const layers: number[][] = [];
	const image = Array.from({ length: SIZE }, () => 2);

	let digits: number[] = [];
	let min = Infinity;

	for (let i = 0; i < password.length / SIZE; i++) {
		const layer = password.slice(i * SIZE, (i + 1) * SIZE);
		const colors = [0, 0, 0];

		layers.push(layer);

		for (const digit of layer) {
			if (digit < 3) colors[digit]++;
		}

		if (colors[0] < min) {
			[min] = colors;
			digits = colors;
		}

		for (let j = 0; j < SIZE; j++) {
			if (image[j] === 2) image[j] = layer[j];
		}
	}

	const message: number[][] = [];

	for (let y = 0; y < HEIGHT; y++) {
		message.push(image.slice(y * WIDTH, (y + 1) * WIDTH));
	}

	return [digits[1] * digits[2], ocr(message)];
}

register(day08, "Space Image Format", [1920, "PCULA"]);
