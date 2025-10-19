import input from "$input/2023/02.txt";
import { register } from "$lib/aoc";

export default function day02() {
	const constraint = [
		["red", 12],
		["green", 13],
		["blue", 14],
	] as const;

	const games = input.split("\n").map((line) => {
		const [, id] = line.match(/^Game (\d+)/)!;

		const bag = line.matchAll(/(\d+) (\w+)/g)!.reduce<Record<string, number>>(
			(subsets, [, cubes, color]) => ({
				...subsets,
				[color]: Math.max(subsets[color] ?? 0, Number(cubes)),
			}),
			{},
		);

		return { id: Number(id), bag };
	});

	const idSum = games
		.filter((game) => constraint.every(([color, cubes]) => game.bag[color] <= cubes))
		.reduce((sum, game) => sum + game.id, 0);

	const powerSum = games
		.map((game) => Object.values(game.bag).reduce((power, cubes) => power * cubes))
		.reduce((sum, power) => sum + power, 0);

	return [idSum, powerSum];
}

register(day02, "Cube Conundrum");
