import axios from "axios";

export const formatDate = (date: Date): string => {
	if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "—";

	return new Intl.DateTimeFormat("he-IL", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
	}).format(date);
};

export const logError = (error: unknown, fallback: string): string => {
	if (axios.isAxiosError(error)) {
		const responseData = error.response?.data as { message?: unknown; error?: unknown } | undefined;
		const serverMessage = responseData?.message ?? responseData?.error;
		if (typeof serverMessage === "string") return serverMessage;
		if (error.response) return `${fallback} (HTTP ${error.response.status})`;
		return `${fallback}: ${error.message}`;
	}

	return error instanceof Error ? error.message : fallback;
};