import { createInterface } from 'node:readline/promises';

export function canPrompt(): boolean {
	return Boolean(process.stdin.isTTY && process.stdout.isTTY);
}

export async function confirm(question: string, defaultValue = true): Promise<boolean> {
	const rl = createInterface({ input: process.stdin, output: process.stdout });
	try {
		const suffix = defaultValue ? '[Y/n]' : '[y/N]';
		const answer = (await rl.question(`${question} ${suffix} `)).trim().toLowerCase();
		if (answer === '') return defaultValue;
		return answer === 'y' || answer === 'yes';
	} finally {
		rl.close();
	}
}
