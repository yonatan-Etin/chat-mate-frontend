import { Avatar, Box, Group, Paper, Stack, Text } from "@mantine/core";
import { IconUserFilled } from "@tabler/icons-react";
import ReactMarkdown from "react-markdown";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";
import { formatTime } from "@/modules/chat/utils/chatUtils";
import { MESSAGE_AVATAR_SIZE } from "@/modules/chat/utils/const";
import robotAvatar from "@/assets/smallBot.png";

interface MessageBubbleProps {
  message: ChatMessageType;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === messageRole.user;

  return (
    <Group
      w="100%"
      wrap="nowrap"
      align="flex-start"
      justify={isUser ? "flex-end" : "flex-start"}
      className="chatMessageBubble"
    >
      {!isUser && (
        <Avatar
          src={robotAvatar}
          alt="ChatMate"
          size={MESSAGE_AVATAR_SIZE}
          radius="xl"
          bg="var(--color-primary-soft)"
        />
      )}
      <Paper maw="75%" p="md" radius="xl" bg={isUser ? "var(--color-message-user)" : "var(--color-message-assistant)"} className="">
        <Stack gap={4}>
          <Box ta="start" c="var(--color-ink)" className="chatMarkdown">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </Box>

          <Text ta={isUser ? "right" : "left"} size="xs" c="var(--color-muted)">
            <bdi>{formatTime(message.createdAt)}</bdi>
          </Text>
        </Stack>
      </Paper>

      {isUser && (
        <Avatar size={MESSAGE_AVATAR_SIZE} radius="xl" bg="var(--color-primary-soft)" c="var(--color-primary)">
          <IconUserFilled size={22} />
        </Avatar>
      )}
    </Group>
  );
};

export default MessageBubble;
