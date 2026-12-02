"use client";

import { useEffect, useState } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  PhoneOff,
  Expand,
  Minimize,
} from "lucide-react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  toggleCamera,
  toggleMic,
  registerRemoteVideoListener,
} from "@/lib/agora";
import { ICallType, ICallUserInfo } from "@/types";
import ControlButton from "./ControlButton";
import { CallAvatar, CenterAvatar } from "./CenterAvatar";

interface CallUIProps {
  open: boolean;
  onEnd: () => void;
  localUser: ICallUserInfo; // 👈 YOU
  remoteUser: ICallUserInfo; // 👈 OTHER PERSON
  type: ICallType;
}

export default function CallUI({
  open,
  onEnd,
  localUser,
  remoteUser,
  type,
}: CallUIProps) {
  const isAudioCall = type === ICallType.AUDIO;
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(!isAudioCall);
  const [remoteCameraOn, setRemoteCameraOn] = useState(!isAudioCall);
  const [fullscreen, setFullscreen] = useState(false);
  const [seconds, setSeconds] = useState(0);

  /* Remote camera listener */
  useEffect(() => {
    registerRemoteVideoListener(setRemoteCameraOn);
  }, []);

  /* Call timer */
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    seconds % 60,
  ).padStart(2, "0")}`;

  return (
    <Dialog open={open}>
      <DialogContent
        showCloseButton={false}
        onInteractOutside={(e) => e.preventDefault()}
        className={cn(
          "!p-0 !border-0 !shadow-none overflow-hidden",
          fullscreen
            ? "!w-screen !max-w-screen h-screen !rounded-none"
            : "!max-w-5xl aspect-video",
        )}
      >
        <DialogTitle className="sr-only">Call</DialogTitle>

        <div className="relative w-full h-full bg-white overflow-hidden">
          {/* REMOTE VIDEO */}
          {!isAudioCall && <div id="remote-video" className="w-full h-full" />}

          {/* REMOTE CAMERA OFF */}
          {!remoteCameraOn && (
            <CenterAvatar isAudioOnly={isAudioCall} user={remoteUser} />
          )}

          {/* TIMER */}
          <span className="absolute top-4 right-6 text-white font-mono z-20">
            {time}
          </span>

          {/* LOCAL VIDEO */}
          {!isAudioCall && (
            <div
              id="local-video"
              className={cn(
                "absolute bottom-4 right-4 w-40 h-44 rounded-md overflow-hidden border z-40",
                !cameraOn && "opacity-0",
              )}
            />
          )}

          {/* LOCAL CAMERA OFF */}
          {!cameraOn && !isAudioCall && (
            <div className="absolute bottom-4 right-4 w-40 h-44 bg-white/20 rounded-md flex items-center justify-center z-40">
              <CallAvatar user={localUser} small />
            </div>
          )}

          {/* CONTROLS */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="flex gap-4 bg-white/20 backdrop-blur px-6 py-3 rounded-full">
              <ControlButton
                active={micOn}
                onClick={() => {
                  toggleMic(!micOn);
                  setMicOn(!micOn);
                }}
                on={<Mic className="size-5" />}
                off={<MicOff className="size-5" />}
              />

              {!isAudioCall && (
                <ControlButton
                  active={cameraOn}
                  onClick={() => {
                    toggleCamera(!cameraOn);
                    setCameraOn(!cameraOn);
                  }}
                  on={<Video className="size-5" />}
                  off={<VideoOff className="size-5" />}
                />
              )}

              <Button
                variant="icon"
                onClick={onEnd}
                className="bg-red-600 text-white rounded-full size-11 hover:bg-red-700"
              >
                <PhoneOff className="size-5" />
              </Button>

              <Button
                variant="ghost"
                onClick={() => setFullscreen(!fullscreen)}
                className="rounded-full size-11 bg-white text-gray-900"
              >
                {fullscreen ? (
                  <Minimize className="size-5" />
                ) : (
                  <Expand className="size-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
