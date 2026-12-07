import { Alert, Avatar, Group, Loader, Paper, Stack, Title } from "@mantine/core";
import { IconMessages } from "@tabler/icons-react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import ConversationModel from "@/modules/chat/models/ConversationModel";
import robotAvatar from "@/assets/smallBot.png";
import MessageBubble from "@/modules/chat/components/MessageBubble";
import { MESSAGE_AVATAR_SIZE } from "@/modules/chat/utils/const";

interface ConversationAreaProps {
  activeChatId: string;
  conversationModel: ConversationModel;
}

const ConversationArea = observer(({ activeChatId, conversationModel }: ConversationAreaProps) => {
  const messages = conversationModel.messages;

  useEffect(() => {
    const scrollArea = document.getElementById("conversation-scroll-area");
    if (scrollArea) {
      scrollArea.scrollTop = scrollArea.scrollHeight;
    }
  }, [activeChatId, messages.length]);

  return (
    <Stack id="conversation-scroll-area" flex={1} mih={0} gap="md" p="xl" className="chatConversationArea">
      {conversationModel.isLoading && messages.length === 0 ? (
        <Group flex={1} justify="center">
          <Loader size="sm" />
        </Group>
      ) : messages.length === 0 ? (
        <Stack flex={1} align="center" justify="center" ta="center" gap="sm">
          <IconMessages size={96} stroke={1.2} color="var(--color-primary)" aria-hidden="true" />

          <Title order={3} c="var(--color-ink)">
            No message history, say hi!
          </Title>
        </Stack>
      ) : (
        messages.map((message) => <MessageBubble key={message.id} message={message} />)
      )}

      {conversationModel.loadingReply && (
        <Group w="100%" wrap="nowrap" align="flex-start">
          <Avatar src={robotAvatar} alt="ChatMate" size={MESSAGE_AVATAR_SIZE} radius="xl" bg="var(--color-primary-soft)" />

          <Paper p="md" radius="xl" bg="var(--color-message-assistant)">
            <Loader size="sm" />
          </Paper>
        </Group>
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
