import axios from "axios";
import { AppRoutes } from "@/modules/auth/utils/const";
import { MAX_CHAT_TITLE_LENGTH, MILLISECONDS_PER_DAY } from "@/modules/chat/utils/const";

export const getChatRoute = (chatId: string): string => {
  return `${AppRoutes.Chat}/${encodeURIComponent(chatId)}`;
};

export const createChatTitle = (message: string): string => {
  const normalizedMessage = message.trim().replace(/\s+/g, " ");
  
  if (normalizedMessage.length <= MAX_CHAT_TITLE_LENGTH) return normalizedMessage;

  const wordBoundary = normalizedMessage.lastIndexOf(" ", MAX_CHAT_TITLE_LENGTH);
  const titleEnd = wordBoundary > 0 ? wordBoundary : MAX_CHAT_TITLE_LENGTH;
 
  return normalizedMessage.slice(0, titleEnd).trimEnd();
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
  if (!axios.isAxiosError(error)) {
    console.error("Request failed", error);

    return error instanceof Error ? error.message : "";
  }

  const { response } = error;
  console.error("Request failed", { message: error.message, status: response?.status });

  if (!response) {
    return "";
  }

  const { data, status } = response;

  if (typeof data?.message === "string") {
    return data.message;
  }

  if (typeof data?.error === "string") {
    return data.error;
  }

  return `HTTP ${status}`;
};
