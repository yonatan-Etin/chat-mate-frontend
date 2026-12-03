export enum UserRole {
	User = "user",
	Assistant = "assistant",
}

export interface ChatType {
	id: string;
	title: string;
	createdAt: Date;
}

export interface ChatMessageType {
	id: string;
	chatId: string;
	role: UserRole;
	content: string;
	createdAt: Date;
}
