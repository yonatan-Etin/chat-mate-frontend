import { makeAutoObservable, runInAction } from "mobx";
import { createChatApi, loadChatApi, sendMessageApi } from "@/modules/chat/services/chatApi";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";

interface IConversationModel {
  readonly messages: ChatMessageType[];
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly draftMessage: string;
  readonly loadingReply: boolean;
  readonly isTemporary: boolean;

  loadMessages(chatId: string): Promise<void>;
  sendMessage(chatId: string): Promise<boolean>;
  setDraftMessage(message: string): void;
  setIsTemporary(isTemporary: boolean): void;
  clearError(): void;
  persistChat(title: string): Promise<string | null>;
}

class ConversationModel implements IConversationModel {
  private _messages: ChatMessageType[] = [];
  private _isLoading = false;
  private _error: string | null = null;
  private _draftMessage: string = "";
  private _loadingReply: boolean = false;
  private _isTemporary: boolean = true;

  private constructor() {
    makeAutoObservable(this);
  }

  static create() {
    return new ConversationModel();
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

  get isTemporary() {
    return this._isTemporary;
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

  setIsTemporary(isTemporary: boolean) {
    this._isTemporary = isTemporary;
  }

  async loadMessages(chatId: string): Promise<void> {
    try {
      this.setIsLoading(true);
      this.setError(null);

      const chat = await loadChatApi(chatId);

      runInAction(() => {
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

    const userMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: messageRole.user,
      content,
      createdAt: new Date().toISOString(),
    };

    runInAction(() => {
      this.setMessages([...this._messages, userMessage]);
      this.setLoadingReply(true);
      this.setError(null);
    });

    try {
      const assistantMessage = await sendMessageApi(chatId, content);
      runInAction(() => {
        this.setMessages([...this._messages, assistantMessage]);
        this.setDraftMessage("");
      });

      return true;
    } catch (error) {
      runInAction(() => {
        this.setMessages(this._messages.filter((message) => message.id !== userMessage.id));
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

  async persistChat(title: string): Promise<string | null> {
    if (!this._isTemporary) {
      return null;
    }

    if (this._isLoading || this._loadingReply) {
      return null;
    }

    this.setIsLoading(true);
    this.setError(null);

    try {
      const chat = await createChatApi(title);
      runInAction(() => {
        this.setIsTemporary(false);
      });

      return chat.id;
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("שמירת השיחה נכשלה. נסו שוב.");
        }
      });

      return null;
    } finally {
      runInAction(() => {
        this.setIsLoading(false);
      });
    }
  }
}

export default ConversationModel;
