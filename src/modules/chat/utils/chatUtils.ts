import axios from "axios";

export const createChatTitle = (message: string): string => {
	const normalizedMessage = message.trim().replace(/\s+/g, " ");
	if (normalizedMessage.length <= 50) return normalizedMessage;

	const wordBoundary = normalizedMessage.lastIndexOf(" ", 50);
	const titleEnd = wordBoundary > 0 ? wordBoundary : 50;
	return `${normalizedMessage.slice(0, titleEnd).trimEnd()}…`;
};

export const formatDate = (date: string): string => {
	const createdAt = new Date(date);
	if (Number.isNaN(createdAt.getTime())) return "—";

	const now = new Date();
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const createdDay = new Date(createdAt.getFullYear(), createdAt.getMonth(), createdAt.getDate());
	const daysAgo = Math.round((today.getTime() - createdDay.getTime()) / (24 * 60 * 60 * 1000));

	if (daysAgo === 0) {
		return new Intl.DateTimeFormat("he-IL", {
			hour: "2-digit",
			minute: "2-digit",
			hourCycle: "h23",
		}).format(createdAt);
	}

	if (daysAgo === 1) return "אתמול";

	const startOfWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
	if (createdDay >= startOfWeek && createdDay < today) {
		return new Intl.DateTimeFormat("he-IL", { weekday: "short" }).format(createdAt);
	}

	return new Intl.DateTimeFormat("he-IL", {
		day: "2-digit",
		month: "2-digit",
	}).format(createdAt);
};

export const formatTime = (date: string): string => {
	const formattedDate = new Date(date);
	if (Number.isNaN(formattedDate.getTime())) return "";

	return new Intl.DateTimeFormat("he-IL", {
		hour: "2-digit",
		minute: "2-digit",
	}).format(formattedDate);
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