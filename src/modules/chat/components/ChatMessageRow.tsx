import type { ReactNode } from "react";
import { Avatar, Group, Paper } from "@mantine/core";
import { IconUserFilled } from "@tabler/icons-react";
import robotAvatar from "@/assets/smallBot.png";
import { MESSAGE_AVATAR_SIZE } from "@/modules/chat/utils/const";

interface ChatMessageRowProps {
  isUser: boolean;
  children: ReactNode;
}

const ChatMessageRow = ({ isUser, children }: ChatMessageRowProps) => (
  <Group
    w="100%"
    wrap="nowrap"
    align="flex-start"
    justify={isUser ? "flex-end" : "flex-start"}
    className="chatMessageBubble"
  >
    {!isUser && (
      <Avatar src={robotAvatar} alt="ChatMate" size={MESSAGE_AVATAR_SIZE} radius="xl" bg="var(--color-primary-soft)" />
    )}

    <Paper maw="75%" p="md" radius="xl" bg={isUser ? "var(--color-message-user)" : "var(--color-message-assistant)"}>
      {children}
    </Paper>

    {isUser && (
      <Avatar size={MESSAGE_AVATAR_SIZE} radius="xl" bg="var(--color-primary-soft)" c="var(--color-primary)">
        <IconUserFilled size={22} />
      </Avatar>
    )}
  </Group>
);

export default ChatMessageRow;
