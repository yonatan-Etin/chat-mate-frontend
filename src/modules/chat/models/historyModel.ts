import { makeAutoObservable, runInAction } from "mobx";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { deleteChatApi, loadChatsApi } from "@/modules/chat/services/chatApi";
import { DEFAULT_TEMPORARY_CHAT_TITLE } from "@/modules/chat/utils/const";

interface IHistoryModel {
  readonly activeChatId: string | null;
  readonly chats: ChatType[];
  readonly isLoading: boolean;
  readonly error: string | null;

  addChat(): ChatType;
  deleteChat(chatId: string): Promise<boolean>;
  loadChats(): Promise<void>;
  setChatId(chatId: string): void;
  clearError(): void;
}

class HistoryModel implements IHistoryModel {
  private _activeChatId: string | null = null;
  private _chats: ChatType[] = [];
  private _isLoading = false;
  private _error: string | null = null;

  private constructor(initialChatId: string | null = null) {
    this._activeChatId = initialChatId;
    makeAutoObservable(this);
  }

  static create(initialChatId: string | null = null): IHistoryModel {
    return new HistoryModel(initialChatId);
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

  addChat(): ChatType {
    const temporaryChat: ChatType = {
      id: crypto.randomUUID(),
      messages: [],
      title: DEFAULT_TEMPORARY_CHAT_TITLE,
      createdAt: new Date().toISOString(),
    };
    return temporaryChat;
  }

  async deleteChat(chatId: string): Promise<boolean> {
    this._isLoading = true;
    this._error = null;

    try {
      await deleteChatApi(chatId);
      runInAction(() => {
        this._chats = this._chats.filter((chat) => chat.id !== chatId);
        if (this._activeChatId === chatId) {
          this._activeChatId = null;
        }
      });
      return true;
    } catch (error) {
      runInAction(() => {
        this._error = error instanceof Error ? error.message : "מחיקת השיחה נכשלה. נסו שוב.";
      });
      return false;
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  async loadChats(): Promise<void> {
    this._isLoading = true;
    this._error = null;

    try {
      const chats = await loadChatsApi();
      runInAction(() => {
        this._chats = chats;
      });
    } catch (error) {
      runInAction(() => {
        this._error = error instanceof Error ? error.message : "טעינת השיחות נכשלה. נסו שוב.";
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
