import { ActionIcon, Group, Title } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

interface ChatHeaderProps {
  isTemporary: boolean;
}

const ChatHeader = ({ isTemporary }: ChatHeaderProps) => {
  return (
    <Group dir="ltr" justify="space-between" px="lg" h={66} className="chatHeader">

      <Title order={4} c="var(--color-ink)">
        רעיונות לפרויקט
      </Title>

      <ActionIcon
        variant="subtle"
        color="var(--color-muted)"
        aria-label="מחק שיחה"
        disabled={isTemporary}
      >
        <IconTrash size={20} />
      </ActionIcon>
      
    </Group>
  );
};

export default ChatHeader;
