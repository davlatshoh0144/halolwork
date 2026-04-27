"use client";

import { useSyncExternalStore } from "react";

export type UserState = {
  id: string | null;
  name: string | null;
  telegram_id: string | null;
};

type ProfilePayload = {
  id: string;
  full_name: string | null;
  username: string | null;
  telegram_id: string;
};

let state: UserState = {
  id: null,
  name: null,
  telegram_id: null,
};

const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return state;
}

export function useUser() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function setUser(profile: ProfilePayload) {
  state = {
    id: profile.id,
    name: profile.full_name || profile.username || null,
    telegram_id: profile.telegram_id,
  };
  emitChange();
}

export function clearUser() {
  state = {
    id: null,
    name: null,
    telegram_id: null,
  };
  emitChange();
}

