import { useState } from "react";
import { ActionIcon, Group, Title } from "@mantine/core";
import { IconMenu2, IconTrash } from "@tabler/icons-react";
import DeleteChatDialog from "@/modules/chat/components/DeleteChatDialog";

interface ChatHeaderProps {
  isTemporary: boolean;
  title: string;
  onDelete: () => Promise<boolean>;
  setIsMobileSidebarOpen: (isOpen: boolean) => void;
}

const ChatHeader = ({ isTemporary, title, onDelete, setIsMobileSidebarOpen }: ChatHeaderProps) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  return (
    <>
      <Group dir="ltr" justify="space-between" px="lg" h={66} className="chatHeader">
        <Group dir="ltr" gap="xs" wrap="nowrap" className="chatHeaderTitleGroup">
          <ActionIcon
            className="chatMobileMenuButton"
            variant="subtle"
            color="var(--color-muted)"
            aria-label="פתח רשימת שיחות"
            onClick={() => setIsMobileSidebarOpen(true)}>

            <IconMenu2 size={22}/>
          </ActionIcon>

          <Title order={4} c="var(--color-ink)" className="chatHeaderTitle">
            {title}
          </Title>
        </Group>

        <ActionIcon
          className="chatDeleteButton"
          variant="subtle"
          color="var(--color-muted)"
          aria-label="מחק שיחה"
          disabled={isTemporary}
          onClick={() => setIsDeleteDialogOpen(true)}
        >
          <IconTrash size={20} />
        </ActionIcon>
      </Group>
      
      <DeleteChatDialog
        opened={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={onDelete}
      />
    </>
  );
};

export default ChatHeader;
