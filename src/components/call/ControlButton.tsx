import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

function ControlButton({
  active,
  onClick,
  on,
  off,
}: {
  active: boolean;
  onClick: () => void;
  on: React.ReactNode;
  off: React.ReactNode;
}) {
  return (
    <Button
      variant={"icon"}
      onClick={onClick}
      className={cn("rounded-full size-11")}
    >
      {active ? on : off}
    </Button>
  );
}
export default ControlButton;
