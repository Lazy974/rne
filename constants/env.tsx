import Constants from "expo-constants";

const { APP_ENV, API_URL } =
  Constants.expoConfig?.extra ?? Constants.manifest?.extra;

export const env = {
  APP_ENV: APP_ENV,
  APP_URL: API_URL,
};
