import { makeAutoObservable, runInAction } from "mobx";
import { loginApi } from "@/modules/auth/services/authApi";
import { TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";
import { historyModel } from "@/modules/chat/models/historyModel";
import type { LoginInput } from "@/modules/auth/types/authTypes";

interface IAuthModel {
  readonly token: string | null;
  readonly isLoading: boolean;
  readonly error: string | null;

  initializeAuth(): void;
  login(input: LoginInput): Promise<boolean>;
  logout(): void;
}

class AuthModel implements IAuthModel {
  private _token: string | null = localStorage.getItem(TOKEN_STORAGE_KEY);
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
    this.initializeAuth();

    window.addEventListener("storage", (event) => {
      if (event.key === TOKEN_STORAGE_KEY && event.newValue === null) {
        this.logout();
      }
    });
  }

  static create() {
    return new AuthModel();
  }

  get token() {
    return this._token;
  }

  get isLoading() {
    return this._isLoading;
  }

  get error() {
    return this._error;
  }

  initializeAuth() {
    this._token = localStorage.getItem(TOKEN_STORAGE_KEY);
  }

  async login(input: LoginInput): Promise<boolean> {
    this._isLoading = true;
    this._error = null;

    try {
      const token = await loginApi(input);

      if (!token) {
        throw new Error("Login response did not include a token");
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, token);

      runInAction(() => {
        this._token = token;
      });

      return true;
    } catch {
      runInAction(() => {
        this._error = "ההתחברות נכשלה. בדקו את הפרטים ונסו שוב.";
      });

      return false;
    } finally {
      runInAction(() => {
        this._isLoading = false;
      });
    }
  }

  logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    this._token = null;
    this._error = null;
    historyModel.clear();
  }
}

export const authModel: IAuthModel = AuthModel.create();
