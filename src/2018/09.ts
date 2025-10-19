import input from "$input/2018/09.txt";
import { register } from "$lib/aoc";

class Node {
	public next: Node = this;
	public prev: Node = this;

	public constructor(public readonly value: number) {}

	public insert(value: number) {
		const node = new Node(value);
		node.next = this.next;
		node.prev = this;

		this.next.prev = node;
		this.next = node;

		return node;
	}

	public remove() {
		this.prev.next = this.next;
		this.next.prev = this.prev;

		return this.next;
	}
}

export default function day09() {
	const [players, lastMarble] = input.match(/\d+/g)!.map(Number);

	function play(lastMarble: number) {
		const scores = Array.from({ length: players }, () => 0);

		let marble = new Node(0);
		let player = 0;

		for (let i = 1; i <= lastMarble; i++) {
			if (i % 23 === 0) {
				scores[player] += i;

				for (let i = 0; i < 7; i++) {
					marble = marble.prev;
				}

				scores[player] += marble.value;
				marble = marble.remove();
			} else {
				marble = marble.next.insert(i);
			}

			player = (player + 1) % players;
		}

		return Math.max(...scores);
	}

	return [play(lastMarble), play(lastMarble * 100)];
}

register(day09, "Marble Mania", [385_820, 3_156_297_594]);
