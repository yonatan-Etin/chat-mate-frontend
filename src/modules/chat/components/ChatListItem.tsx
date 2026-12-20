import { Avatar, Menu, Text } from "@mantine/core";
import { IconMessageCircle } from "@tabler/icons-react";
import { formatDate } from "@/modules/chat/utils/chatUtils";
import { DEFAULT_CHAT_TITLE } from "@/modules/chat/utils/const";
import type { ChatListItemType } from "../types/chatTypes";

interface ChatListItemProps {
  chat: ChatListItemType;
  isActive: boolean;
  onSelect: () => void;
}

const ChatListItem = ({ chat, isActive, onSelect }: ChatListItemProps) => {
  return (
    <Menu.Item
      mb={6}
      px={6}
      className={`chatMenuItem${isActive ? " chatMenuItemActive" : ""}`}
      classNames={{ itemLabel: "chatMenuItemLabel" }}
      onClick={onSelect}
      rightSection={
        <Avatar size={32} radius="xl" variant="filled" color="var(--color-sidebar-active)">
          <IconMessageCircle size={18} stroke={1.8} aria-hidden="true" />
        </Avatar>
      }
      leftSection={
        <Text size="xs" c="var(--color-sidebar-muted)">
          {formatDate(chat.createdAt)}
        </Text>
      }
    >
      <Text ta="start" size="sm" truncate="end" c="var(--color-surface)" dir="auto">
        {chat.title ?? DEFAULT_CHAT_TITLE}
      </Text>
    </Menu.Item>
  );
};

export default ChatListItem;