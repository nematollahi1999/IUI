/** The upstream examples report events. Here they go to the console. */
export function useLog() {
	return (message: string) => console.info(message);
}
