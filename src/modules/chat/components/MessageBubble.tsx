import { Box, Paper, Stack, Text } from "@mantine/core";
import ReactMarkdown from "react-markdown";
import type { ChatMessageType } from "@/modules/chat/types/chatTypes";
import { formatTime } from "@/modules/chat/utils/chatUtils";

interface MessageBubbleProps {
  isUser: boolean;
  message: ChatMessageType;
}

const MessageBubble = ({ isUser, message }: MessageBubbleProps) => {
  return (
    <Paper maw="75%" p="md" radius="xl" bg={isUser ? "var(--color-message-user)" : "var(--color-message-assistant)"}>
      <Stack gap={4}>
        <Box dir="auto" ta="start" c="var(--color-ink)" className="chatMarkdown">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </Box>

        <Text ta={isUser ? "right" : "left"} size="xs" c="var(--color-muted)">
          <bdi>{formatTime(message.createdAt)}</bdi>
        </Text>
      </Stack>
    </Paper>
  );
};

export default MessageBubble;
