import { makeAutoObservable, runInAction } from "mobx";
import { createChatApi, loadChatApi, sendMessageApi } from "@/modules/chat/services/chatApi";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";
import { DEFAULT_TEMPORARY_CHAT_TITLE } from "@/modules/chat/utils/const";

interface IConversationModel {
  readonly activeChatId: string | null;
  readonly messages: ChatMessageType[];
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly draftMessage: string;
  readonly loadingReply: boolean;
  readonly isTemporary: boolean;

  loadMessages(): Promise<void>;
  sendMessage(chatId: string): Promise<boolean>;
  setDraftMessage(message: string): void;
  setIsTemporary(isTemporary: boolean): void;
  dispose(): void;
  clearError(): void;
  persistChat(): Promise<string | null>;
}

class ConversationModel implements IConversationModel {
  private _activeChatId: string | null;
  private _messages: ChatMessageType[] = [];
  private _isLoading = false;
  private _error: string | null = null;
  private _draftMessage: string = "";
  private _loadingReply: boolean = false;
  private _isTemporary: boolean = true;

  private constructor(initialChatId: string) {
    this._activeChatId = initialChatId;
    makeAutoObservable(this);
  }

  static create(initialChatId: string) {
    return new ConversationModel(initialChatId);
  }

  get activeChatId() {
    return this._activeChatId;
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

  setIsTemporary(isTemporary: boolean) {
    this._isTemporary = isTemporary;
  }

  async loadMessages(): Promise<void> {
    const chatId = this._activeChatId;
    if (!chatId) return;

    this._isLoading = true;
    this._error = null;
    try {
      const chat = await loadChatApi(chatId);
      runInAction(() => {
        this._messages = chat.messages;
      });
    } catch (error) {
      runInAction(() => {
        this._error = error instanceof Error ? error.message : "טעינת ההודעות נכשלה. נסו שוב.";
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  async sendMessage(chatId: string): Promise<boolean> {
    const content = this._draftMessage.trim();
    if (!content || !chatId || this._loadingReply || this._isLoading) return false;

    const userMessage: ChatMessageType = {
      id: crypto.randomUUID(),
      role: messageRole.user,
      content,
      createdAt: new Date().toISOString(),
    };

    runInAction(() => {
      this._messages.push(userMessage);
      this._loadingReply = true;
      this._error = null;
    });

    try {
      const assistantMessage = await sendMessageApi(chatId, content);
      runInAction(() => {
        this._messages.push(assistantMessage);
        this._draftMessage = "";
      });
      return true;
    } catch (error) {
      runInAction(() => {
        this._messages = this._messages.filter((message) => message.id !== userMessage.id);
        this._draftMessage = content;
        this._error = error instanceof Error ? error.message : "שליחת ההודעה נכשלה. נסו שוב.";
      });
      return false;
    } finally {
      runInAction(() => {
        this._loadingReply = false;
      });
    }
  }

  setDraftMessage(message: string) {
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

  async persistChat(): Promise<string | null> {
    if (!this._isTemporary) return this._activeChatId;
    if (!this._activeChatId || this._isLoading || this._loadingReply) return null;

    this._isLoading = true;
    this._error = null;
    try {
      const chat = await createChatApi(DEFAULT_TEMPORARY_CHAT_TITLE);
      runInAction(() => {
        this._activeChatId = chat.id;
        this._isTemporary = false;
      });
      return chat.id;
    } catch (error) {
      runInAction(() => {
        this._error = error instanceof Error ? error.message : "שמירת השיחה נכשלה. נסו שוב.";
      });
      return null;
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }
}

export default ConversationModel;
