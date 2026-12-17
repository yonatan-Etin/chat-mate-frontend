import type { ReactNode } from "react";
import { Avatar, Group } from "@mantine/core";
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
    justify={isUser ? "flex-start" : "flex-end"}
    className="chatMessageBubble"
  >
    {isUser && (
      <Avatar size={MESSAGE_AVATAR_SIZE} radius="xl" bg="var(--color-primary-soft)" c="var(--color-primary)">
        <IconUserFilled size={22} />
      </Avatar>
    )}

    {children}

    {!isUser && (
      <Avatar 
        src={robotAvatar}
        alt="ChatMate"
        size={MESSAGE_AVATAR_SIZE}
        radius="xl"
        bg="var(--color-primary-soft)" />
    )}
  </Group>
);

export default ChatMessageRow;
