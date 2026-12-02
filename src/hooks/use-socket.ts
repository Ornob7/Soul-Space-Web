"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

let globalSocket: Socket | null = null;

export const useSocket = (userId?: string) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    if (!userId) return;

    if (!globalSocket) {
      globalSocket = io(process.env.NEXT_PUBLIC_SOCKET_BASE_URL!, {
        transports: ["websocket"],
        query: { userId },
      });

      globalSocket.on("connect", () => {
        console.log("✅ Socket connected:", globalSocket?.id);
        setSocket(globalSocket);
      });

      globalSocket.on("connect_error", (err) => {
        console.error("❌ Socket error:", err.message);
      });
    } else {
      setSocket(globalSocket);
    }

    return () => {};
  }, [userId]);

  return socket;
};
