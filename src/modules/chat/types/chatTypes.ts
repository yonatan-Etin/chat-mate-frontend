export enum messageRole {
	user = "user",
	assistant = "assistant",
}

export interface ChatType {
	id: string;
	messages: ChatMessageType[];
	title: string | null;
	createdAt: string;
}

export type ChatListItemType = Omit<ChatType, "messages">;

export interface ChatMessageType {
	id: string;
	role: messageRole;
	content: string;
	createdAt: string;
}
