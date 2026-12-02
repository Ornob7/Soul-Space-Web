"use client";

import React from "react";
import { Button } from "../ui/button";
import { useSocketContext } from "../providers/SocketProvider";
import { ICallType, ICallUserInfo } from "@/types";

type Props = {
  callee: ICallUserInfo;
  type: ICallType;
  appointmentId: string;
  isSessionAvailable: boolean;
};
function JoinSessionButton({
  appointmentId,
  callee,
  type,
  isSessionAvailable,
}: Props) {
  const { callUser } = useSocketContext();
  return (
    <Button
      disabled={!isSessionAvailable}
      onClick={() =>
        isSessionAvailable && callUser(callee, appointmentId, type)
      }
      className="bg-[#2BB673] h-12 w-[170px] text-base hover:bg-[#2BB673]/90"
    >
      Join Session
    </Button>
  );
}

export default JoinSessionButton;
