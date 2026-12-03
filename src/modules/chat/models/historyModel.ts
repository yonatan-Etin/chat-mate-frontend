import { makeAutoObservable, runInAction } from "mobx";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { createChatApi, loadChatsApi } from "@/modules/chat/services/chatApi";

interface IHistoryModel {
  readonly activeChatId: string | null;
  readonly chats: ChatType[];
  readonly isLoading: boolean;
  readonly error: string | null;

  addChat(title: string): Promise<ChatType | null>;
  deleteChat(chatId: string): void;
  loadChats(): Promise<ChatType[]>;
  setChatId(chatId: string | null): void;
  clearError(): void;
}

class HistoryModel implements IHistoryModel {
  private _activeChatId: string | null = null;
  private _chats: ChatType[] = [
    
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

  async addChat(title: string): Promise<ChatType | null> {
    this._isLoading = true;
    this._error = null;

    try {
      const chat = await createChatApi(title);
      runInAction(() => {
        this._chats.unshift(chat);
        this._activeChatId = chat.id;
      });
      return chat;
    } catch {
      runInAction(() => {
        this._error = "יצירת השיחה נכשלה. נסו שוב.";
      });
      return null;
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  deleteChat(chatId: string) {
    this._chats = this._chats.filter((chat) => chat.id !== chatId);
    if (this._activeChatId === chatId) {
      this._activeChatId = null;
    }
  }

  async loadChats(): Promise<ChatType[]> {
    this._isLoading = true;
    this._error = null;

    try {
      const chats = await loadChatsApi();
      runInAction(() => {
        this._chats = chats;
      });
      return chats;
    } catch (error) {
      runInAction(() => {
        this._error = error instanceof Error ? error.message : "טעינת השיחות נכשלה. נסו שוב.";
      });
      return [];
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
