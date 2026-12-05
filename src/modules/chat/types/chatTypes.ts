export enum messageRole	 {
	user = "user",
	assistant = "assistant",
}

export interface ChatType {
	id: string;
	messages: ChatMessageType[];
	title: string;
	createdAt: string;
}

export interface ChatMessageType {
	id: string;
	role: messageRole;
	content: string;
	createdAt: string;
}
