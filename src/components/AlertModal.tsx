import React from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "./ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";
import { inter } from "./fonts/fonts";
import { Button, buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

type Props = {
  trigger: React.ReactNode;
  onConfirm: (
    open: boolean,
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
  ) => void;
  isPending?: boolean;
};
function AlertModal({ trigger, onConfirm, isPending }: Props) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Are you absolutely sure?</DialogTitle>
        </DialogHeader>
        <div>
          <p className={`${inter.className}`}>
            This action cannot be undone. This will permanently remove your data from our servers.
          </p>
        </div>
        <DialogFooter>
          <DialogClose className={cn(buttonVariants({ variant: "outline" }))}>
            Cancel
          </DialogClose>
          <Button disabled={isPending} onClick={() => onConfirm(open, setOpen)}>
            Continue
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default AlertModal;
