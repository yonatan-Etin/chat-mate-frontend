import api from "@/config/api";
import { messageRole } from "@/modules/chat/types/chatTypes";
import type { ChatListItemType, ChatMessageType, ChatType } from "@/modules/chat/types/chatTypes";
import { formatError } from "@/modules/chat/utils/chatUtils";

const CHAT_PATH = "/chat";

export const createChatApi = async (title: string): Promise<ChatType> => {
  try {
    const response = await api.post(CHAT_PATH, { title });

    return response.data;
  } catch (error) {
    throw new Error(formatError(error));
  }
};

export const loadChatsApi = async (): Promise<ChatListItemType[]> => {
  try {
    const response = await api.get(CHAT_PATH);

    return response.data;
  } catch (error) {
    throw new Error(formatError(error));
  }
};

export const deleteChatApi = async (chatId: string): Promise<void> => {
  try {
    await api.delete(`${CHAT_PATH}/${chatId}`);
  } catch (error) {
    throw new Error(formatError(error));
  }
};

export const loadChatApi = async (chatId: string): Promise<ChatType> => {
  try {
    const response = await api.get(`${CHAT_PATH}/${chatId}`);

    return response.data;
  } catch (error) {
    throw new Error(formatError(error));
  }
};

export const sendMessageApi = async (chatId: string, message: string): Promise<{ userMessage: ChatMessageType; botMessage: ChatMessageType }> => {
  try {
    const response = await api.post(`${CHAT_PATH}/${chatId}/messages`, { content: message, role: messageRole.user });

    return response.data;
  } catch (error) {
    throw new Error(formatError(error));
  }
};
