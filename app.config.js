import "dotenv/config";

export default {
  expo: {
    name: "RNE",
    slug: "RNE",
    version: "1.0.0",

    extra: {
      eas: {
        projectId: "c6225166-2a5e-4708-a45a-00f32d9d3d28",
      },
      APP_ENV: process.env.APP_ENV,
      API_URL: process.env.API_URL,
    },

    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "rne",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,

    ios: {
      supportsTablet: true,
    },

    android: {
      adaptiveIcon: {
        backgroundColor: "#E6F4FE",
        foregroundImage: "./assets/images/android-icon-foreground.png",
        backgroundImage: "./assets/images/android-icon-background.png",
        monochromeImage: "./assets/images/android-icon-monochrome.png",
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },

    web: {
      output: "static",
      favicon: "./assets/images/favicon.png",
    },

    plugins: [
      "expo-router",
      [
        "expo-splash-screen",
        {
          image: "./assets/images/splash-icon.png",
          imageWidth: 200,
          resizeMode: "contain",
          backgroundColor: "#ffffff",
          dark: {
            backgroundColor: "#000000",
          },
        },
      ],
    ],

    experiments: {
      typedRoutes: true,
      reactCompiler: true,
    },
  },
};
