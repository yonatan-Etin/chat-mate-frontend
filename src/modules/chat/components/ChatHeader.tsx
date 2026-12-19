import { useState } from "react";
import { ActionIcon, Group, Title } from "@mantine/core";
import { IconMenu2, IconTrash } from "@tabler/icons-react";
import DeleteChatDialog from "@/modules/chat/components/DeleteChatDialog";
import { DEFAULT_CHAT_TITLE } from "@/modules/chat/utils/const";

interface ChatHeaderProps {
  canDelete: boolean;
  title: string | null;
  onDelete: () => Promise<boolean>;
  setIsMobileSidebarOpen: (isOpen: boolean) => void;
}

const ChatHeader = ({ canDelete, title, onDelete, setIsMobileSidebarOpen }: ChatHeaderProps) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  return (
    <>
      <Group justify="space-between" px="lg" mih={66} className="chatHeader">
        <ActionIcon
          className="chatDeleteButton"
          variant="subtle"
          color="var(--color-muted)"
          aria-label="מחק שיחה"
          disabled={!canDelete}
          onClick={() => setIsDeleteDialogOpen(true)}
        >
          <IconTrash size={20} />
        </ActionIcon>

        <Group gap="xs" wrap="nowrap" className="chatHeaderTitleGroup">
          <Title order={4} c="var(--color-ink)" className="chatHeaderTitle">
            {title ?? DEFAULT_CHAT_TITLE}
          </Title>

          <ActionIcon
            className="chatMobileMenuButton"
            variant="subtle"
            color="var(--color-muted)"
            aria-label="פתח רשימת שיחות"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <IconMenu2 size={22}/>
          </ActionIcon>
        </Group>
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
