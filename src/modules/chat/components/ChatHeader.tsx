import { useState } from "react";
import { ActionIcon, Group, Title } from "@mantine/core";
import { IconMenu2, IconTrash } from "@tabler/icons-react";
import DeleteChatDialog from "@/modules/chat/components/DeleteChatDialog";

interface ChatHeaderProps {
  isTemporary: boolean;
  title: string;
  onDelete: () => Promise<boolean>;
  onOpenSidebar: () => void;
  showSidebarMenu: boolean;
}

const ChatHeader = ({ isTemporary, title, onDelete, onOpenSidebar, showSidebarMenu }: ChatHeaderProps) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const deleted = await onDelete();
      if (deleted) setIsDeleteDialogOpen(false);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <Group dir="ltr" justify="space-between" px="lg" h={66} className="chatHeader">
        <Group dir="ltr" gap="xs" wrap="nowrap" className="chatHeaderTitleGroup">
          {showSidebarMenu && (
            <ActionIcon
              className="chatMobileMenuButton"
              variant="subtle"
              color="var(--color-muted)"
              aria-label="פתח רשימת שיחות"
              onClick={onOpenSidebar}
            >
              <IconMenu2 size={22} />
            </ActionIcon>
          )}
          <Title order={4} c="var(--color-ink)" className="chatHeaderTitle">
            {title}
          </Title>
        </Group>
        <ActionIcon
          variant="subtle"
          color="var(--color-muted)"
          aria-label="מחק שיחה"
          disabled={isTemporary || isDeleting}
          onClick={() => setIsDeleteDialogOpen(true)}
        >
          <IconTrash size={20} />
        </ActionIcon>
      </Group>
      <DeleteChatDialog
        opened={isDeleteDialogOpen}
        isDeleting={isDeleting}
        onClose={() => {
          if (!isDeleting) setIsDeleteDialogOpen(false);
        }}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default ChatHeader;
