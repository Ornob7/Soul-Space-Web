import { api } from "@/lib/api";
import { apiRoutes } from "@/lib/route";
import { IIsUserBlockedOrMe } from "@/types";
import React, { Fragment } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/button";

type Props = {
  isUserBlockedOrMe: IIsUserBlockedOrMe;
  receiverId: string;
};
function BlockStatusBanner({ isUserBlockedOrMe, receiverId }: Props) {
  const { isBlocked, isBlockedMe } = isUserBlockedOrMe;
  return (
    <Fragment>
      {(isBlocked || isBlockedMe) && (
        <div className="border-t bg-gray-50 p-4 text-center text-sm text-gray-600">
          {isBlocked && !isBlockedMe && (
            <div className="space-y-2">
              <p>You blocked this user.</p>
              <Button
                className="bg-[#2BB673] hover:bg-[#2BB673]/90 text-white"
                onClick={async () => {
                  try {
                    await api.post(`${apiRoutes.users.unblockedUser}`, {
                      blockedId: receiverId,
                    });
                    toast.success("User unblocked");
                    window.location.reload();
                  } catch {
                    toast.error("Failed to unblock user");
                  }
                }}
              >
                Unblock
              </Button>
            </div>
          )}

          {isBlockedMe && <p>You can’t reply to this conversation.</p>}
        </div>
      )}
    </Fragment>
  );
}

export default BlockStatusBanner;
