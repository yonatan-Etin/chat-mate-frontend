import { makeAutoObservable, runInAction } from "mobx";
import type { ChatListItemType } from "@/modules/chat/types/chatTypes";
import { deleteChatApi, loadChatsApi } from "@/modules/chat/services/chatApi";

export interface IHistoryModel {
  readonly chatId: string | null;
  readonly chats: ChatListItemType[];
  readonly isLoading: boolean;
  readonly error: string | null;

  setChatId(chatId: string | null): void;
  moveChatToTop(chatId: string): void;
  addChat(chat: ChatListItemType): void;
  deleteChat(chatId: string): Promise<boolean>;
  loadChats(): Promise<void>;
  clearError(): void;
}

export class HistoryModel implements IHistoryModel {
  private _chatId: string | null = null;
  private _chats: ChatListItemType[] = [];
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
  }

  static create(): HistoryModel {
    return new HistoryModel();
  }

  get chatId() {
    return this._chatId;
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

  private setChats(chats: ChatListItemType[]) {
    this._chats = chats;
  }

  private setIsLoading(isLoading: boolean) {
    this._isLoading = isLoading;
  }

  private setError(error: string | null) {
    this._error = error;
  }

  setChatId(chatId: string | null) {
    this._chatId = chatId;
  }

  moveChatToTop(chatId: string) {
    const chat = this._chats.find((chat) => chat.id === chatId);
    if (!chat || this._chats[0]?.id === chatId) {
      return;
    }

    this.setChats([chat, ...this._chats.filter((chat) => chat.id !== chatId)]);
  }

  addChat(chat: ChatListItemType) {
    this.setChats([chat, ...this._chats.filter((c) => c.id !== chat.id)]);
  }

  async deleteChat(chatId: string): Promise<boolean> {
    try {
      this.setError(null);

      await deleteChatApi(chatId);

      runInAction(() => {
        this.setChats(this._chats.filter((chat) => chat.id !== chatId));
      });

      return true;
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("מחיקת השיחה נכשלה. נסו שוב.");
        }
      });

      return false;
    }
  }

  async loadChats(): Promise<void> {
    try {
      this.setIsLoading(true);
      this.setError(null);

      const chats = await loadChatsApi();

      runInAction(() => {
        this.setChats(chats);
      });
    } catch (error) {
      runInAction(() => {
        if (error instanceof Error && error.message) {
          this.setError(error.message);
        } else {
          this.setError("טעינת השיחות נכשלה. נסו שוב.");
        }
      });
    } finally {
      runInAction(() => {
        this.setIsLoading(false);
      });
    }
  }

  clearError() {
    this.setError(null);
  }
}