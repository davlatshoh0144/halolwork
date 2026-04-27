import crypto from "node:crypto";

export type TelegramInitDataUser = {
  id: number | string;
  username?: string;
  first_name?: string;
  last_name?: string;
  photo_url?: string;
};

export function verifyTelegramInitData(initData: string, botToken: string): boolean {
  try {
    if (!initData || !botToken) return false;

    const params = new URLSearchParams(initData);
    const hash = params.get("hash");
    if (!hash) return false;

    params.delete("hash");

    const dataCheckString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}=${value}`)
      .join("\n");

    if (!dataCheckString) return false;

    const secretKey = crypto.createHmac("sha256", "WebAppData").update(botToken).digest();
    const calculatedHash = crypto.createHmac("sha256", secretKey).update(dataCheckString).digest("hex");

    const hashBuffer = Buffer.from(hash, "hex");
    const calculatedBuffer = Buffer.from(calculatedHash, "hex");
    if (hashBuffer.length !== calculatedBuffer.length) return false;

    return crypto.timingSafeEqual(hashBuffer, calculatedBuffer);
  } catch {
    return false;
  }
}

export function getTelegramUserFromInitData(initData: string): TelegramInitDataUser | null {
  try {
    const params = new URLSearchParams(initData);
    const userRaw = params.get("user");
    if (!userRaw) return null;

    const parsed = JSON.parse(userRaw) as TelegramInitDataUser;
    if (!parsed || parsed.id === undefined || parsed.id === null) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

