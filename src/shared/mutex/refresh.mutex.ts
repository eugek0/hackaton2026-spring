import axios from "axios";
import { isUnauthorizedError } from "../typeguards";
import { environment } from "../environment";
import { logout } from "../utils";

export class RefreshMutex {
  private promise: Promise<void> | null = null;

  private static async refresh(): Promise<void> {
    try {
      const base = environment.VITE_SERVER_BASE_URL.replace(/\/+$/, "") + "/";
      const url = new URL("auth/refresh", base).toString();

      return await axios.get(url, { withCredentials: true });
    } catch (error) {
      if (!isUnauthorizedError(error)) throw error;
      throw logout();
    }
  }

  public execute(): Promise<void> {
    if (this.promise) return this.promise;

    this.promise = RefreshMutex.refresh().finally(() => {
      this.promise = null;
    });

    return this.promise;
  }
}

export const refresh = new RefreshMutex();
