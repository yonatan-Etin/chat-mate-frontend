import { makeAutoObservable, runInAction } from "mobx";
import type { ChatMessageType, ChatType } from "@/modules/chat/types/chatTypes";

interface IConversationModel {
  readonly activeChatId: string | null;
  readonly chat: ChatType;
  readonly messages: ChatMessageType[];
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly draftMessage: string;
  readonly loadingReply: boolean;
  readonly isTemporary: boolean;

  loadMessages(load: (chatId: string) => Promise<ChatMessageType[]>): Promise<void>;
  sendMessage(send: (chatId: string, content: string) => Promise<ChatMessageType>): Promise<boolean>;
  setDraftMessages(message: string): void;
  dispose(): void;
  clearError(): void;
  persistChat(persist: (chat: ChatType) => Promise<ChatType>): Promise<boolean>;
}

class ConversationModel implements IConversationModel {
  private _activeChatId: string | null;
  private _chat: ChatType;
  private _messages: ChatMessageType[] = [];
  private _isLoading = false;
  private _error: string | null = null;
  private _draftMessage = "";
  private _loadingReply = false;
  private _isTemporary: boolean;

  private constructor(chat: ChatType, isTemporary = false) {
    this._chat = chat;
    this._activeChatId = chat.id;
    this._isTemporary = isTemporary;
    makeAutoObservable(this);
  }

  static create(chat: ChatType, isTemporary = false) {
    return new ConversationModel(chat, isTemporary);
  }

  get activeChatId() {
    return this._activeChatId;
  }

  get chat() {
    return this._chat;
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

  async loadMessages(load: (chatId: string) => Promise<ChatMessageType[]>) {
    if (!this._activeChatId) return;

    this._isLoading = true;
    this._error = null;
    try {
      const messages = await load(this._activeChatId);
      runInAction(() => {
        this._messages = messages;
      });
    } catch {
      runInAction(() => {
        this._error = "טעינת ההודעות נכשלה. נסו שוב.";
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  async sendMessage(send: (chatId: string, content: string) => Promise<ChatMessageType>) {
    const content = this._draftMessage.trim();
    if (!content || !this._activeChatId || this._loadingReply) return false;

    this._draftMessage = "";
    this._loadingReply = true;
    this._error = null;
    try {
      const message = await send(this._activeChatId, content);
      runInAction(() => {
        this._messages.push(message);
      });
      return true;
    } catch {
      runInAction(() => {
        this._draftMessage = content;
        this._error = "שליחת ההודעה נכשלה. נסו שוב.";
      });
      return false;
    } finally {
      runInAction(() => {
        this._loadingReply = false;
      });
    }
  }

  setDraftMessages(message: string) {
    this._draftMessage = message;
  }

  dispose() {
    this._activeChatId = null;
    this._messages = [];
    this._draftMessage = "";
    this._isLoading = false;
    this._loadingReply = false;
    this._error = null;
  }

  clearError() {
    this._error = null;
  }

  async persistChat(persist: (chat: ChatType) => Promise<ChatType>) {
    if (!this._isTemporary) return true;

    this._isLoading = true;
    this._error = null;
    try {
      const chat = await persist(this._chat);
      runInAction(() => {
        this._chat = chat;
        this._activeChatId = chat.id;
        this._isTemporary = false;
      });
      return true;
    } catch {
      runInAction(() => {
        this._error = "שמירת השיחה נכשלה. נסו שוב.";
      });
      return false;
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }
}

export default ConversationModel;
