import { io, Socket } from "socket.io-client";
import { env } from "@/lib/env";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(env.NEXT_PUBLIC_API_BASE_URL, {
      autoConnect: false,
      transports: ["websocket"],
    });
  }
  return socket;
}


