import type { Socket } from "socket.io-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

let socket: Socket | null = null;

export function getSocket() {
  if (typeof window === "undefined") return null;
  if (!socket) {
    const { io } = require("socket.io-client") as typeof import("socket.io-client");
    socket = io(API_URL, {
      transports: ["websocket"],
      autoConnect: true
    });
  }
  return socket;
}
