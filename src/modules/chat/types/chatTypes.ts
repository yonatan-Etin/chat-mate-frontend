export enum UserRole {
	User = "user",
	Assistant = "assistant",
}

export interface ChatType {
	id: string;
	messages: ChatMessageType[];
	title: string;
	createdAt: Date;
}

export interface ChatMessageType {
	id: string;
	role: UserRole;
	content: string;
	createdAt: Date;
}
