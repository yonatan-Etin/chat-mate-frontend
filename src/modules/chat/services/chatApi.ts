import api from "@/config/api";
import { logError } from "@/modules/chat/utils/chatUtils";
import { messageRole } from "@/modules/chat/types/chatTypes";
import type { ChatMessageType, ChatType } from "../types/chatTypes";

const CHAT_PATH = "/chat";

export const createChatApi = async (title: string): Promise<ChatType> => {
  try {
    const response = await api.post(CHAT_PATH, { title });

    return response.data;
  } catch (error) {
    throw new Error(logError(error, "Failed to create chat"));
  }
};

export const loadChatsApi = async (): Promise<ChatType[]> => {
  try {
    const response = await api.get(CHAT_PATH);

    return response.data;
  } catch (error) {
    throw new Error(logError(error, "Failed to load chats"));
  }
};

export const deleteChatApi = async (chatId: string): Promise<void> => {
  try {
    await api.delete(`${CHAT_PATH}/${chatId}`);
  } catch (error) {
    throw new Error(logError(error, "Failed to delete chat"));
  }
};

export const loadChatApi = async (chatId: string): Promise<ChatType> => {
  try {
    const response = await api.get(`${CHAT_PATH}/${chatId}`);

    return response.data;
  } catch (error) {
    throw new Error(logError(error, "Failed to load chat"));
  }
};

export const sendMessageApi = async (chatId: string, message: string): Promise<ChatMessageType> => {
  try {
    const response = await api.patch(`${CHAT_PATH}/${chatId}`, { content: message, role: messageRole.user });

    return response.data;
  } catch (error) {
    throw new Error(logError(error, "Failed to send message"));
  }
};
