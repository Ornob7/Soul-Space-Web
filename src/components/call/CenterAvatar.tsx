import { getImagePath } from "@/lib/getImagePath";
import { cn } from "@/lib/utils";
import { ICallUserInfo } from "@/types";
import Image from "next/image";

function CallAvatar({ user, small }: { user: ICallUserInfo; small?: boolean }) {
  return (
    <div
      className={cn(
        "relative rounded-full overflow-hidden border border-white/50 shadow-lg",
        small ? "size-14" : "size-28",
      )}
    >
      <Image
        fill
        src={getImagePath(user.avatar ?? "")}
        alt={user.name}
        className="object-cover"
      />
    </div>
  );
}

function CenterAvatar({
  user,
  isAudioOnly,
}: {
  user: ICallUserInfo;
  isAudioOnly?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col bg-black/60 backdrop-blur-lg items-center justify-center text-white z-20">
      <CallAvatar user={user} />
      <p className="mt-3 text-lg">{user.name}</p>
      {!isAudioOnly && <p className="text-sm opacity-70">Camera off</p>}
    </div>
  );
}

export { CallAvatar, CenterAvatar };
