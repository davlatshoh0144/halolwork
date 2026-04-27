export type TelegramMiniAppUser = {
  id: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  language_code?: string;
};

type TelegramThemeParams = {
  bg_color?: string;
  secondary_bg_color?: string;
  text_color?: string;
  hint_color?: string;
  link_color?: string;
  button_color?: string;
  button_text_color?: string;
};

type TelegramWebApp = {
  initDataUnsafe?: {
    user?: TelegramMiniAppUser;
  };
  themeParams?: TelegramThemeParams;
  ready?: () => void;
};

const TELEGRAM_USER_STORAGE_KEY = "halolwork_telegram_user";

function getTelegramWebApp(): TelegramWebApp | null {
  if (typeof window === "undefined") return null;

  const telegram = (window as Window & {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }).Telegram;

  return telegram?.WebApp ?? null;
}

function applyTelegramTheme(themeParams?: TelegramThemeParams) {
  if (typeof document === "undefined" || !themeParams) return;

  const root = document.documentElement;
  if (themeParams.bg_color) {
    root.style.setProperty("--background", themeParams.bg_color);
  }
  if (themeParams.text_color) {
    root.style.setProperty("--foreground", themeParams.text_color);
  }
  if (themeParams.button_color) {
    root.style.setProperty("--telegram-button", themeParams.button_color);
  }
  if (themeParams.link_color) {
    root.style.setProperty("--telegram-link", themeParams.link_color);
  }
  root.dataset.telegramMiniApp = "true";
}

export function isTelegramMiniApp() {
  return Boolean(getTelegramWebApp());
}

export function getTelegramUser(): TelegramMiniAppUser | null {
  const userFromInitData = getTelegramWebApp()?.initDataUnsafe?.user;
  if (userFromInitData) {
    saveTelegramUser(userFromInitData);
    return userFromInitData;
  }

  return getStoredTelegramUser();
}

export function initTelegramApp(): TelegramMiniAppUser | null {
  const webApp = getTelegramWebApp();
  if (!webApp) {
    return getStoredTelegramUser();
  }

  try {
    webApp.ready?.();
  } catch {
    // Continue safely in non-Telegram environments.
  }

  applyTelegramTheme(webApp.themeParams);

  const user = webApp.initDataUnsafe?.user ?? null;
  if (user) {
    saveTelegramUser(user);
    return user;
  }

  return getStoredTelegramUser();
}

export function saveTelegramUser(user: TelegramMiniAppUser | null) {
  if (typeof window === "undefined") return;

  if (!user) {
    window.localStorage.removeItem(TELEGRAM_USER_STORAGE_KEY);
    return;
  }

  window.localStorage.setItem(TELEGRAM_USER_STORAGE_KEY, JSON.stringify(user));
}

export function getStoredTelegramUser(): TelegramMiniAppUser | null {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(TELEGRAM_USER_STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as TelegramMiniAppUser;
    if (!parsed || typeof parsed.id !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export const initializeTelegramMiniAppUser = initTelegramApp;
export const getTelegramInitUser = getTelegramUser;