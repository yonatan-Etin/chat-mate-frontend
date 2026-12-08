import { Stack } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatHeader from "@/modules/chat/components/ChatHeader";
import ConversationArea from "@/modules/chat/components/ConversationArea";
import InputArea from "@/modules/chat/components/InputArea";
import type ConversationModel from "@/modules/chat/models/ConversationModel";

interface ChatMainAreaProps {
  activeChatId: string;
  isTemporary: boolean;
  title: string;
  conversationModel: ConversationModel;
  onSendMessage: () => Promise<void>;
  onDeleteChat: () => Promise<boolean>;
  setIsMobileSidebarOpen: (isOpen: boolean) => void;
  isMobileSidebarOpen: boolean;
}

const ChatMainArea = observer(
  ({
    activeChatId,
    isTemporary,
    title,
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
          isTemporary={isTemporary}
          title={title}
          onDelete={onDeleteChat}
          setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        />

        <ConversationArea activeChatId={activeChatId} conversationModel={conversationModel} />

        <InputArea conversationModel={conversationModel} onSendMessage={onSendMessage} />
      </Stack>
    );
  },
);

export default ChatMainArea;
