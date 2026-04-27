"use client";

import { useEffect } from "react";
import { initTelegramApp } from "@/lib/telegram";

export default function TelegramInitializer() {
  useEffect(() => {
    initTelegramApp();
  }, []);

  return null;
}