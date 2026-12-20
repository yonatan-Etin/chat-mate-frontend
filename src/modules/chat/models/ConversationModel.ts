import { makeAutoObservable, runInAction } from "mobx";
import { createChatApi, loadChatApi, sendMessageApi } from "@/modules/chat/services/chatApi";
import { messageRole, type ChatListItemType, type ChatMessageType } from "@/modules/chat/types/chatTypes";
import { createChatTitle } from "@/modules/chat/utils/chatUtils";

export interface IConversationModel {
  readonly chatId: string | null;
  readonly title: string | null;
  readonly messages: ChatMessageType[];
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly draftMessage: string;
  readonly loadingReply: boolean;
  readonly canDelete: boolean;

  setChatId(chatId: string | null): void;
  createChat(): Promise<ChatListItemType | null>;
  loadChat(chatId: string): Promise<void>;
  sendMessage(chatId: string): Promise<boolean>;
  setDraftMessage(message: string): void;
  clearError(): void;
}

export class ConversationModel implements IConversationModel {
  private _chatId: string | null;
  private _title: string | null = null;
  private _messages: ChatMessageType[] = [];
  private _isLoading = false;
  private _error: string | null = null;
  private _draftMessage: string = "";
  private _loadingReply: boolean = false;

  private constructor(chatId: string | null) {
    this._chatId = chatId;
    makeAutoObservable(this);
  }

  static create(chatId: string | null = null) {
    return new ConversationModel(chatId);
  }

  get chatId() {
    return this._chatId;
  }

  get title() {
    return this._title;
  }

  get messages() {
    return this._messages;
  }

  get isLoading() {
    return this._isLoading;
  }

  get error() {
    return this._error;
  }

  get draftMessage() {
    return this._draftMessage;
  }

  get loadingReply() {
    return this._loadingReply;
  }

  get canDelete() {
    return this._chatId !== null && !this._isLoading && !this._loadingReply;
  }

  setChatId(chatId: string | null) {
    this._chatId = chatId;
  }

  private setTitle(title: string | null) {
    this._title = title;
  }

  private setMessages(messages: ChatMessageType[]) {
    this._messages = messages;
  }

  private setIsLoading(isLoading: boolean) {
    this._isLoading = isLoading;
  }

  private setError(error: string | null) {
    this._error = error;
  }

  private setLoadingReply(loadingReply: boolean) {
    this._loadingReply = loadingReply;
  }

  async createChat(): Promise<ChatListItemType | null> {
    this.setIsLoading(true);
    this.setError(null);

    try {
      const title = createChatTitle(this._draftMessage);
      const chat = await createChatApi(title);

      runInAction(() => {
        this.setTitle(chat.title);
      });

      return { id: chat.id, title: chat.title, createdAt: chat.createdAt };
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("יצירת השיחה נכשלה. נסו שוב.");
        }
      });

      return null;
    } finally {
      runInAction(() => {
        this.setIsLoading(false);
      });
    }
  }

  async loadChat(chatId: string): Promise<void> {
    try {
      this.setIsLoading(true);
      this.setError(null);

      const chat = await loadChatApi(chatId);

      runInAction(() => {
        this.setTitle(chat.title);
        this.setMessages(chat.messages);
      });
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("טעינת ההודעות נכשלה. נסו שוב.");
        }
      });
    } finally {
      runInAction(() => {
        this.setIsLoading(false);
      });
    }
  }

  async sendMessage(chatId: string): Promise<boolean> {
    const content = this._draftMessage.trim();
    
    if (!content || this._loadingReply || this._isLoading) {
      return false;
    }

    const tempMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: messageRole.user,
      content,
      createdAt: new Date().toISOString(),
    };

    runInAction(() => {
      this.setMessages([...this._messages, tempMessage]);
      this.setLoadingReply(true);
      this.setError(null);
    });

    try {
      const { userMessage, botMessage } = await sendMessageApi(chatId, content);
      runInAction(() => {
        this.setMessages([
          ...this._messages.filter((m) => m.id !== tempMessage.id),
          userMessage,
          botMessage,
        ]);
        this.setDraftMessage("");
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.setMessages(this._messages.filter((message) => message.id !== tempMessage.id));
        this.setDraftMessage(content);
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("שליחת ההודעה נכשלה. נסו שוב.");
        }
      });

      return false;
    } finally {
      runInAction(() => {
        this.setLoadingReply(false);
      });
    }
  }

  setDraftMessage(message: string) {
    this._draftMessage = message;
  }

  clearError() {
    this.setError(null);
  }
}

