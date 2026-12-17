import { makeAutoObservable, runInAction } from "mobx";
import { loginApi } from "@/modules/auth/services/authApi";
import { TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";
import type { LoginInput } from "@/modules/auth/types/authTypes";

interface IAuthModel {
  readonly token: string | null;
  readonly isLoading: boolean;
  readonly error: string | null;

  login(input: LoginInput): Promise<boolean>;
  syncTokenFromStorage(token: string | null): void;
  logout(): void;
}

class AuthModel implements IAuthModel {
  private static instance: AuthModel | null = null;

  private _token: string | null = localStorage.getItem(TOKEN_STORAGE_KEY);
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
  }

  static getInstance(): AuthModel {
    if (!AuthModel.instance) {
      AuthModel.instance = new AuthModel();
    }

    return AuthModel.instance;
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

  private setToken(token: string | null) {
    this._token = token;
  }

  private setIsLoading(isLoading: boolean) {
    this._isLoading = isLoading;
  }

  private setError(error: string | null) {
    this._error = error;
  }

  async login(input: LoginInput): Promise<boolean> {
    this.setIsLoading(true);
    this.setError(null);

    try {
      const token = await loginApi(input);

      if (!token) {
        throw new Error("Login response did not include a token");
      }

      localStorage.setItem(TOKEN_STORAGE_KEY, token);

      runInAction(() => {
        this.setToken(token);
      });

      return true;
    } catch {
      runInAction(() => {
        this.setError("ההתחברות נכשלה. בדקו את הפרטים ונסו שוב.");
      });

      return false;
    } finally {
      runInAction(() => {
        this.setIsLoading(false);
      });
    }
  }

  logout() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    this.setToken(null);
    this.setError(null);
  }

  syncTokenFromStorage(token: string | null) {
    this.setToken(token);
    this.setError(null);
  }
}

export const authModel: IAuthModel = AuthModel.getInstance();
