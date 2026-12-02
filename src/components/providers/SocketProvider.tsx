"use client";

import { useAuth } from "@/components/providers/authContext";
import { useSocket } from "@/hooks/use-socket";
import { joinAgora, leaveAgora } from "@/lib/agora";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import toast from "react-hot-toast";
import { Socket } from "socket.io-client";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import Image from "next/image";
import { getImagePath } from "@/lib/getImagePath";
import { inter } from "../fonts/fonts";
import { Button } from "../ui/button";
import { Phone, PhoneOff } from "lucide-react";
import CallUI from "../call/CallUi";
import { ICallType, ICallUserInfo } from "@/types";

export type CallData = {
  channelName: string;
  caller: ICallUserInfo;
  callLogId?: string;
  appointmentId: string;
  type: ICallType;
};

type SocketContextType = {
  socket: Socket | null;
  incomingCall: CallData | null;
  outgoingCall: { channelName: string; callee: ICallUserInfo } | null;
  callAccepted: boolean;
  acceptCall: (appointmentId: string) => void;
  rejectCall: () => void;
  callUser: (
    callee: ICallUserInfo,
    appointmentId: string,
    type: ICallType,
  ) => void;
};

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const { auth } = useAuth();
  const socket = useSocket(auth?.user?.id || "");

  const [incomingCall, setIncomingCall] = useState<CallData | null>(null);
  const [remoteUser, setRemoteUser] = useState<ICallUserInfo | null>(null);
  const [channelName, setChannelName] = useState<string | null>(null);

  const [callStatus, setCallStatus] = useState("calling...");
  const [outgoingCall, setOutgoingCall] = useState<{
    channelName: string;
    callee: ICallUserInfo;
  } | null>(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [activeCallType, setActiveCallType] = useState<ICallType | null>(null);

  useEffect(() => {
    if (!socket) return;

    socket.on("incomingCall", (data: CallData) => {
      setIncomingCall(data);
      setRemoteUser(data.caller);
    });

    socket.on("callRejected", ({ callerName }) => {
      toast.error(`${callerName} rejected the call`);
      cleanup();
    });

    socket.on("callStatus", ({ status }) => {
      setCallStatus(status);
    });

    socket.on("callAccepted", ({ channelName, token, type, appId }) => {
      setCallAccepted(true);
      setActiveCallType(type);
      joinAgora(channelName, token, type, appId);
      setChannelName(channelName);
    });

    socket.on("callEnded", ({ reason }) => {
      toast.success(reason);
      cleanup();
    });

    socket.on("callError", ({ message }) => {
      toast.error(message);
      cleanup();
    });

    socket.on("callEndedAutomatically", () => {
      toast.success("Call ended automatically");
      cleanup();
    });

    return () => {
      socket.off("incomingCall");
      socket.off("callStatus");
      socket.off("callAccepted");
      socket.off("callEnded");
      socket.off("callError");
      socket.off("callEndedAutomatically");
      socket.off("callRejected");
    };
  }, [socket]);

  const callUser = (
    callee: ICallUserInfo,
    appointmentId: string,
    type: ICallType,
  ) => {
    if (!socket || !auth?.user) return;
    const channelName = `call_${Date.now()}`;
    socket.emit("callUser", {
      callerId: auth.user.id,
      calleeId: callee.id,
      channelName,
      type,
      appointmentId,
    });
    setOutgoingCall({ channelName, callee });
    setActiveCallType(type);
    setRemoteUser(callee);
    setChannelName(channelName);
  };

  const acceptCall = () => {
    if (!socket || !incomingCall) return;
    setActiveCallType(incomingCall.type);
    socket.emit("acceptCall", {
      channelName: incomingCall.channelName,
      callLogId: incomingCall.callLogId,
      appointmentId: incomingCall.appointmentId,
    });
    setIncomingCall(null);
  };

  const rejectCall = () => {
    if (!socket || !incomingCall) return;
    socket.emit("rejectCall", {
      channelName: incomingCall.channelName,
      callLogId: incomingCall.callLogId,
      callerName: incomingCall.caller.name,
    });
    cleanup();
  };

  const endCall = () => {
    if (!socket) return;
    socket.emit("endCall", {
      channelName,
    });
    setCallStatus("Call Ended");
    cleanup();
  };

  const cleanup = () => {
    setIncomingCall(null);
    setOutgoingCall(null);
    setRemoteUser(null);
    setCallAccepted(false);
    setActiveCallType(null);
    leaveAgora();
    setChannelName(null);
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        incomingCall,
        outgoingCall,
        callAccepted,
        acceptCall,
        rejectCall,
        callUser,
      }}
    >
      {children}

      {/* 📞 Incoming Call Modal */}
      <Dialog open={incomingCall !== null}>
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          className="max-w-xl"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Incoming Call</DialogTitle>
          <div className="flex flex-col items-center gap-2">
            <div className="size-20 rounded-full relative overflow-hidden border">
              <Image
                src={getImagePath(incomingCall?.caller?.avatar ?? "")}
                fill
                alt={incomingCall?.caller?.name ?? "User"}
                className="object-cover "
              />
            </div>
            <p className={`${inter.className} text-base text-center `}>
              {incomingCall?.caller?.name}
            </p>
            <p className={`${inter.className} text-xs capitalize text-center`}>
              Incoming {incomingCall?.type} Call
            </p>
            <div className="mt-5 flex items-center gap-5 justify-center">
              <Button
                onClick={acceptCall}
                variant={"icon"}
                className="bg-green-600 text-white hover:bg-green-600/80"
              >
                <Phone />
              </Button>
              <Button
                onClick={rejectCall}
                variant={"icon"}
                className="bg-destructive text-white hover:bg-destructive/80"
              >
                <PhoneOff />
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ☎️ Outgoing Call */}
      <Dialog open={outgoingCall !== null}>
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          className="max-w-xl"
          showCloseButton={false}
        >
          <DialogTitle className="sr-only">Outgoing Call</DialogTitle>
          <div className="flex flex-col items-center gap-2">
            <div className="size-20 rounded-full relative overflow-hidden border">
              <Image
                src={getImagePath(outgoingCall?.callee?.avatar ?? "")}
                fill
                alt={outgoingCall?.callee?.name ?? "User"}
                className="object-cover "
              />
            </div>
            <p className={`${inter.className} text-base text-center `}>
              {outgoingCall?.callee?.name}
            </p>
            <p className={`${inter.className} text-xs capitalize text-center`}>
              {callStatus}
            </p>
            <Button
              onClick={endCall}
              variant={"icon"}
              className="bg-destructive text-white mt-5 hover:bg-destructive/80"
            >
              <PhoneOff />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {callAccepted && auth?.user && remoteUser && activeCallType && (
        <CallUI
          open={callAccepted}
          onEnd={endCall}
          type={activeCallType}
          localUser={{
            id: auth.user.id,
            name: auth.user.profile?.name ?? "",
            avatar: auth.user.profile?.avatar ?? "",
          }}
          remoteUser={remoteUser}
        />
      )}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context)
    throw new Error("useSocketContext must be used within SocketProvider");
  return context;
};
