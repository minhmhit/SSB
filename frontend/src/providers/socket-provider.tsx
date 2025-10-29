"use client";
import React from "react";
import { Socket } from "socket.io-client";
import { getSocket } from "@/lib/socket";

type SocketContextValue = {
  socket: Socket | null;
  connected: boolean;
};

const SocketContext = React.createContext<SocketContextValue>({ socket: null, connected: false });

export function SocketProvider({ children }: { children: React.ReactNode }) {
  const [socket, setSocket] = React.useState<Socket | null>(null);
  const [connected, setConnected] = React.useState(false);

  React.useEffect(() => {
    const s = getSocket();
    setSocket(s);
    function onConnect() { setConnected(true); }
    function onDisconnect() { setConnected(false); }
    s.on("connect", onConnect);
    s.on("disconnect", onDisconnect);
    s.connect();
    return () => {
      s.off("connect", onConnect);
      s.off("disconnect", onDisconnect);
      s.disconnect();
    };
  }, []);

  return <SocketContext.Provider value={{ socket, connected }}>{children}</SocketContext.Provider>;
}

export function useSocket() {
  return React.useContext(SocketContext);
}


