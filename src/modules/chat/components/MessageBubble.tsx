import { Box, Stack, Text } from "@mantine/core";
import ReactMarkdown from "react-markdown";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";
import { formatTime } from "@/modules/chat/utils/chatUtils";
import ChatMessageRow from "@/modules/chat/components/ChatMessageRow";

interface MessageBubbleProps {
  message: ChatMessageType;
}

const MessageBubble = ({ message }: MessageBubbleProps) => {
  const isUser = message.role === messageRole.user;

  return (
    <ChatMessageRow isUser={isUser}>
      <Stack gap={4}>
        <Box ta="start" c="var(--color-ink)" className="chatMarkdown">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </Box>

        <Text ta={isUser ? "right" : "left"} size="xs" c="var(--color-muted)">
          <bdi>{formatTime(message.createdAt)}</bdi>
        </Text>
      </Stack>
    </ChatMessageRow>
  );
};

export default MessageBubble;
