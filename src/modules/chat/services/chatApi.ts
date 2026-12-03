import apiClient from "@/config/sharedApi";
import { logError } from "@/modules/chat/utils/chatUtils";
import type { ChatType } from "../types/chatTypes";

const CHAT_PATH = "/chat";

export const createChatApi = async (id: string): Promise<ChatType> => {
	try {
		const response = await apiClient.post(CHAT_PATH, { id });
		return response.data;
	} catch (error) {
		throw new Error(logError(error, "Failed to create chat"));
	}
};

export const loadChatsApi = async (): Promise<ChatType[]> => {
	try {
		const response = await apiClient.get(CHAT_PATH);
		return response.data;
	} catch (error) {
		throw new Error(logError(error, "Failed to load chats"));
	}
};
