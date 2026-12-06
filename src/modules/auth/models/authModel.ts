import { makeAutoObservable, runInAction } from "mobx";
import { loginApi } from "@/modules/auth/services/authApi";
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
  private _token: string | null = localStorage.getItem("token");
  private _isLoading = false;
  private _error: string | null = null;

  private constructor() {
    makeAutoObservable(this);
    this.initializeAuth();

    window.addEventListener("auth:unauthorized", () => this.logout());
    
    window.addEventListener("storage", (event) => {
      if (event.key === "token" && event.newValue === null) {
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
    this._token = localStorage.getItem("token");
  }

  async login(input: LoginInput): Promise<boolean> {
    this._isLoading = true;
    this._error = null;

    try {
      const token = await loginApi(input);

      if (!token) {
        throw Error;
      }

      localStorage.setItem("token", token);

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
    localStorage.removeItem("token");
    this._token = null;
    this._error = null;
  }
}

export const authModel: IAuthModel = AuthModel.create();
