import { Menu, Text } from "@mantine/core";
import { IconMessageCircle } from "@tabler/icons-react";
import { formatDate } from "@/modules/chat/utils/chatUtils";
import type { ChatType } from "../types/chatTypes";

interface ChatLinkProps {
  chat: ChatType;
  isActive: boolean;
  onSelect: () => void;
}

const ChatLink = ({ chat, isActive, onSelect }: ChatLinkProps) => {
  return (
    <Menu.Item
      dir="ltr"
      mb={6}
      className={`chatMenuItem${isActive ? " chatMenuItemActive" : ""}`}
      classNames={{ itemLabel: "chatMenuItemLabel" }}
      onClick={onSelect}
      leftSection={<IconMessageCircle size={18} stroke={1.8} color="var(--color-surface)" aria-hidden="true" />}
      rightSection={
        <Text dir="rtl" size="xs" c="var(--color-surface)">
          {formatDate(chat.createdAt)}
        </Text>
      }
    >
      <Text dir="rtl" ta="right" size="sm" truncate="end" c="var(--color-surface)">
        {chat.title}
      </Text>
    </Menu.Item>
  );
};

export default ChatLink;
