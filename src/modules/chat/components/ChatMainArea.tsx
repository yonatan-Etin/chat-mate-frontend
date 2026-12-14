import { Stack } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatHeader from "@/modules/chat/components/ChatHeader";
import ConversationArea from "@/modules/chat/components/ConversationArea";
import InputArea from "@/modules/chat/components/InputArea";
import type { IConversationModel } from "@/modules/chat/models/ConversationModel";

interface ChatMainAreaProps {
  title: string;
  canDelete: boolean;
  conversationModel: IConversationModel;
  onSendMessage: () => Promise<void>;
  onDeleteChat: () => Promise<boolean>;
  setIsMobileSidebarOpen: (isOpen: boolean) => void;
  isMobileSidebarOpen: boolean;
}

const ChatMainArea = observer(
  ({
    title,
    canDelete,
    conversationModel,
    onSendMessage,
    onDeleteChat,
    setIsMobileSidebarOpen,
    isMobileSidebarOpen,
  }: ChatMainAreaProps) => {
    return (
      <Stack
        className={`chatMainPane${isMobileSidebarOpen ? "" : " chatMobilePaneActive"}`}
        flex={1}
        h="100%"
        miw={0}
        mih={0}
        gap={0}
        bg="var(--color-surface)"
      >
        <ChatHeader
          canDelete={canDelete}
          title={title}
          onDelete={onDeleteChat}
          setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        />

        <ConversationArea conversationModel={conversationModel} />

        <InputArea conversationModel={conversationModel} onSendMessage={onSendMessage} />
      </Stack>
    );
  },
);

export default ChatMainArea;
