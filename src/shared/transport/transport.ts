import axios from "axios";
import { isUnauthorizedError } from "../typeguards";
import { environment } from "../environment";
import { refresh } from "../mutex";
import { logout } from "../utils";

export const transport = axios.create();

transport.defaults.withCredentials = true;
transport.defaults.baseURL = environment.VITE_SERVER_BASE_URL;

transport.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!isUnauthorizedError(error)) throw error;

    try {
      await refresh.execute();
      if (error.config) return await axios(error.config);
    } catch (error) {
      if (!isUnauthorizedError(error)) throw error;
      throw logout();
    }
  },
);
