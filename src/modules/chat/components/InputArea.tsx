import { ActionIcon, Group, Textarea } from "@mantine/core";
import { IconSend } from "@tabler/icons-react";
import type { KeyboardEvent } from "react";
import { observer } from "mobx-react-lite";
import type { IConversationModel } from "../models/ConversationModel";
interface InputAreaProps {
  conversationModel: IConversationModel;
  onSendMessage: () => Promise<void>;
}

const InputArea = observer(({ conversationModel, onSendMessage }: InputAreaProps) => {
  const canSend = Boolean(
    conversationModel.draftMessage.trim() && !conversationModel.isLoading && !conversationModel.isAwaitingReply,
  );

  const handleSend = async () => {
    if (!canSend) {
      return;
    }

    await onSendMessage();
  };

  const handleKeyDown = async (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      await handleSend();
    }
  };

  return (
    <Group wrap="nowrap" align="center" p="lg" className="chatInputArea">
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

      <Textarea
        flex={1}
        radius="md"
        autosize
        minRows={1}
        maxRows={3}
        aria-label="הודעה חדשה"
        placeholder="הקלידו הודעה..."
        classNames={{ input: "chatInput" }}
        value={conversationModel.draftMessage}
        onChange={(e) => conversationModel.setDraftMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={conversationModel.isLoading || conversationModel.isAwaitingReply}
      />
    </Group>
  );
});

export default InputArea;
