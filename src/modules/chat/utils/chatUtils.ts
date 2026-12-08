import axios from "axios";
import { MAX_CHAT_TITLE_LENGTH, MILLISECONDS_PER_DAY } from "@/modules/chat/utils/const";

export const createChatTitle = (message: string): string => {
  const normalizedMessage = message.trim().replace(/\s+/g, " ");
  if (normalizedMessage.length <= MAX_CHAT_TITLE_LENGTH) return normalizedMessage;

  const wordBoundary = normalizedMessage.lastIndexOf(" ", MAX_CHAT_TITLE_LENGTH);
  const titleEnd = wordBoundary > 0 ? wordBoundary : MAX_CHAT_TITLE_LENGTH;
  return `${normalizedMessage.slice(0, titleEnd).trimEnd()}…`;
};

export const formatDate = (date: string): string => {
  const createdAt = new Date(date);
  if (Number.isNaN(createdAt.getTime())) {
    return "—";
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const createdDay = new Date(createdAt.getFullYear(), createdAt.getMonth(), createdAt.getDate());
  const daysAgo = Math.round((today.getTime() - createdDay.getTime()) / MILLISECONDS_PER_DAY);

  if (daysAgo === 0) {
    return createdAt.toLocaleTimeString("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
  }

  if (daysAgo === 1) {
    return "אתמול";
  }

  const startOfWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - today.getDay());
  if (createdDay >= startOfWeek && createdDay < today) {
    return createdAt.toLocaleDateString("he-IL", { weekday: "short" });
  }

  return createdAt.toLocaleDateString("he-IL", {
    day: "2-digit",
    month: "2-digit",
  });
};

export const formatTime = (date: string): string => {
  const formattedDate = new Date(date);
  if (Number.isNaN(formattedDate.getTime())) {
    return "";
  }

  return formattedDate.toLocaleTimeString("he-IL", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatError = (error: unknown): string => {
  const errorMessage = error instanceof Error ? error.message : "Unknown error";
  const status = axios.isAxiosError(error) ? error.response?.status : undefined;

  console.error("Request failed", { message: errorMessage, status });

  if (axios.isAxiosError(error)) {
    const response = error.response;

    if (!response) {
      return "";
    }

    const responseData = response.data;

    if (typeof responseData?.message === "string") {
      return responseData.message;
    }

    if (typeof responseData?.error === "string") {
      return responseData.error;
    }

    return `HTTP ${response.status}`;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "";
};
