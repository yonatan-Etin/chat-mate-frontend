import { makeAutoObservable, runInAction } from "mobx";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { deleteChatApi, loadChatsApi } from "@/modules/chat/services/chatApi";
import { DEFAULT_TEMPORARY_CHAT_TITLE } from "@/modules/chat/utils/const";

interface IHistoryModel {
  readonly chats: ChatType[];
  readonly isLoading: boolean;
  readonly error: string | null;

  createTemporaryChat(): ChatType;
  deleteChat(chatId: string): Promise<boolean>;
  loadChats(): Promise<void>;
  clearError(): void;
  clear(): void;
}

class HistoryModel implements IHistoryModel {
  private _chats: ChatType[] = [];
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
  }

  static create(): IHistoryModel {
    return new HistoryModel();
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

  createTemporaryChat(): ChatType {
    const temporaryChat: ChatType = {
      id: crypto.randomUUID(),
      messages: [],
      title: DEFAULT_TEMPORARY_CHAT_TITLE,
      createdAt: new Date().toISOString(),
    };

    return temporaryChat;
  }

  async deleteChat(chatId: string): Promise<boolean> {
    try {
      this._error = null;

      await deleteChatApi(chatId);

      runInAction(() => {
        this._chats = this._chats.filter((chat) => chat.id !== chatId);
      });

      return true;
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this._error = error.message;
        } else {
          this._error = "מחיקת השיחה נכשלה. נסו שוב.";
        }
      });

      return false;
    }
  }

  async loadChats(): Promise<void> {
    try {
      this._isLoading = true;
      this._error = null;

      const chats = await loadChatsApi();

      runInAction(() => {
        this._chats = chats;
      });
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this._error = error.message;
        } else {
          this._error = "טעינת השיחות נכשלה. נסו שוב.";
        }
      });
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  clearError() {
    this._error = null;
  }

  clear() {
    this._chats = [];
    this._isLoading = false;
    this._error = null;
  }
}

export const historyModel: IHistoryModel = HistoryModel.create();
