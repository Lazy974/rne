import axios from "axios";

import { env } from "@/constants/env";
// const token = "token"; JWT OAUTH

const config = {
  baseURL: env.APP_URL,
  headers: {
    "Content-Type": "application/json",
    // "Authorization": `bearer ${token}`,
  },
};

export const apiClient = axios.create(config);
