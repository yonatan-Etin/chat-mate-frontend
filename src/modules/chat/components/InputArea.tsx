import { ActionIcon, Group, TextInput } from "@mantine/core";
import { IconSend } from "@tabler/icons-react";
import { observer } from "mobx-react-lite";
import ConversationModel from "@/modules/chat/models/ConversationModel";

interface InputAreaProps {
  activeChatId: string | null;
  conversationModel: ConversationModel | null;
  onSendMessage: (chatId: string) => Promise<void>;
}

const InputArea = observer(({ activeChatId, conversationModel, onSendMessage }: InputAreaProps) => {
  const canSend = Boolean(
    activeChatId &&
      conversationModel &&
      conversationModel.draftMessage.trim() &&
      !conversationModel.isLoading &&
      !conversationModel.loadingReply,
  );

  const handleSend = async () => {
    if (!activeChatId || !canSend) return;

    await onSendMessage(activeChatId);
  };

  return (
    <Group dir="ltr" wrap="nowrap" p="lg" className="chatInputArea">
      <TextInput
        flex={1}
        radius="md"
        aria-label="הודעה חדשה"
        placeholder="הקלידו הודעה..."
        classNames={{ input: "chatInput" }}
        value={conversationModel?.draftMessage ?? ""}
        onChange={(e) => conversationModel?.setDraftMessage(e.target.value)}
        onKeyDown={async (e) => {
          if (e.key === "Enter") await handleSend();
        }}
        disabled={!conversationModel || conversationModel.isLoading || conversationModel.loadingReply}
      />
      <ActionIcon
        type="button"
        size="lg"
        radius="md"
        bg="var(--color-primary)"
        aria-label="שלח הודעה"
        className="chatPrimaryButton"
        disabled={!canSend}
        onClick={handleSend}
      >
        <IconSend size={18} />
      </ActionIcon>
    </Group>
  );
});

export default InputArea;
