import { Alert, Group, Loader, Stack, Title } from "@mantine/core";
import { IconMessages } from "@tabler/icons-react";
import { useEffect, useRef } from "react";
import { observer } from "mobx-react-lite";
import ConversationModel from "@/modules/chat/models/ConversationModel";
import MessageBubble from "@/modules/chat/components/MessageBubble";
import ChatMessageRow from "@/modules/chat/components/ChatMessageRow";
import { messageRole, type ChatMessageType } from "@/modules/chat/types/chatTypes";

interface ConversationAreaProps {
  activeChatId: string;
  conversationModel: ConversationModel;
}

interface ConversationMessagesProps {
  isLoading: boolean;
  messages: ChatMessageType[];
}

const ConversationMessages = ({ isLoading, messages }: ConversationMessagesProps) => {
  if (isLoading && messages.length === 0) {
    return (
      <Group flex={1} justify="center">
        <Loader size="sm" />
      </Group>
    );
  }

  if (messages.length === 0) {
    return (
      <Stack flex={1} align="center" justify="center" ta="center" gap="sm">
        <IconMessages size={96} stroke={1.2} color="var(--color-primary)" aria-hidden="true" />

        <Title order={3} c="var(--color-ink)">
          No message history, say hi!
        </Title>
      </Stack>
    );
  }

  return messages.map((message) => {
    const isUser = message.role === messageRole.user;

    return (
      <ChatMessageRow key={message.id} isUser={isUser}>
        <MessageBubble isUser={isUser} message={message} />
      </ChatMessageRow>
    );
  });
};

const ConversationArea = observer(({ activeChatId, conversationModel }: ConversationAreaProps) => {
  const { messages } = conversationModel;
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollArea = scrollAreaRef.current;

    if (scrollArea) {
      scrollArea.scrollTop = scrollArea.scrollHeight;
    }
  }, [activeChatId, messages.length]);

  return (
    <Stack ref={scrollAreaRef} flex={1} mih={0} gap="md" p="xl" className="chatConversationArea">
      <ConversationMessages isLoading={conversationModel.isLoading} messages={messages} />

      {conversationModel.loadingReply && (
        <ChatMessageRow isUser={false}>
          <Loader size="sm" />
        </ChatMessageRow>
      )}

      {conversationModel.error && (
        <Alert color="red" withCloseButton closeButtonLabel="סגירה" onClose={() => conversationModel.clearError()}>
          {conversationModel.error}
        </Alert>
      )}
    </Stack>
  );
});

export default ConversationArea;
