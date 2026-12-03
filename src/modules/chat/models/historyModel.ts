import { makeAutoObservable, runInAction } from "mobx";
import type { ChatType } from "@/modules/chat/types/chatTypes";

interface IHistoryModel {
  readonly activeChatId: string | null;
  readonly chats: ChatType[];
  readonly isLoading: boolean;
  readonly error: string | null;

  addChat(chat: ChatType): void;
  deleteChat(chatId: string): void;
  loadChats(load: () => Promise<ChatType[]>): Promise<void>;
  renameChat(chatId: string, title: string): void;
  setChatId(chatId: string | null): void;
  clearError(): void;
}

class HistoryModel implements IHistoryModel {
  private _activeChatId: string | null = null;
  private _chats: ChatType[] = [
    { id: "project-ideas", title: "רעיונות לפרויקט", createdAt: new Date() },
    { id: "study-tips", title: "טיפים ללימודים", createdAt: new Date() },
    { id: "general-chat", title: "שיחה כללית", createdAt: new Date() },
  ];
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
  }

  static create() {
    return new HistoryModel();
  }

  get activeChatId() {
    return this._activeChatId;
  }

  get chats() {
    return this._chats;
  }

  get isLoading() {
    return this._isLoading;
  }

  get error() {
    return this._error;
  }

  addChat(chat: ChatType) {
    this._chats.unshift(chat);
    this._activeChatId = chat.id;
    this._error = null;
  }

  deleteChat(chatId: string) {
    this._chats = this._chats.filter((chat) => chat.id !== chatId);
    if (this._activeChatId === chatId) {
      this._activeChatId = null;
    }
  }

  async loadChats(load: () => Promise<ChatType[]>) {
    this._isLoading = true;
    this._error = null;

    try {
      const chats = await load();
      runInAction(() => {
        this._chats = chats;
      });
    } catch {
      runInAction(() => {
        this._error = "טעינת השיחות נכשלה. נסו שוב.";
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  renameChat(chatId: string, title: string) {
    this._chats = this._chats.map((chat) => (chat.id === chatId ? { ...chat, title } : chat));
  }

  setChatId(chatId: string | null) {
    this._activeChatId = chatId;
  }

  clearError() {
    this._error = null;
  }
}

export const historyModel: IHistoryModel = HistoryModel.create();
