import { useState, type FC, type MouseEventHandler } from "react";
import { UserLock } from "lucide-react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenuItem,
} from "@/shared/shadcn";
import { useBlockUserMutation } from "@/entities/profile";

export interface BlockUserProps {
  userId: string;
}

export const BlockUser: FC<BlockUserProps> = ({ userId }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const { mutate } = useBlockUserMutation();

  const onClick: MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation();
  };

  const onCloseModal = () => {
    setIsModalOpen(false);
  };

  const onOpenChange = (open: boolean) => {
    setIsModalOpen(open);
  };

  const onBlock = () => {
    onCloseModal();
    mutate({ userId });
  };

  return (
    <Dialog onOpenChange={onOpenChange} open={isModalOpen}>
      <DialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(event) => event.preventDefault()}
          onClick={onClick}
          icon={<UserLock />}
          variant="destructive"
        >
          Заблокировать
        </DropdownMenuItem>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Внимание!</DialogTitle>
        </DialogHeader>
        <p>Вы действительно хотите заблокировать этого пользователя?</p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Отмена</Button>
          </DialogClose>
          <Button
            onClick={onBlock}
            icon={<UserLock />}
            type="submit"
            variant="destructive"
          >
            Заблокировать
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
