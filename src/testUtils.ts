export const sleep = (time: number): Promise<unknown> =>
	new Promise(r => setTimeout(r, time));
