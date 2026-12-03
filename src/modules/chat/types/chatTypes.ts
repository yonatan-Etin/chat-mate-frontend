export interface ChatType {
	id: string;
	title: string;
	createdAt: Date;
}

export interface ChatMessageType {
	id: string;
	chatId: string;
	role: "user" | "assistant";
	content: string;
	createdAt: Date;
}
