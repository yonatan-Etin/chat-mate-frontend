import { Stack, Text } from "@mantine/core";
import { IconMessages } from "@tabler/icons-react";
import ChatHeader from "@/modules/chat/components/ChatHeader";
import ConversationArea from "@/modules/chat/components/ConversationArea";
import InputArea from "@/modules/chat/components/InputArea";
import type ConversationModel from "@/modules/chat/models/ConversationModel";

interface ChatMainAreaProps {
  activeChatId: string | null;
  isTemporary: boolean;
  title: string;
  conversationModel: ConversationModel | null;
  onSendMessage: () => Promise<void>;
  onDeleteChat: () => Promise<boolean>;
  onOpenSidebar: () => void;
  showSidebarMenu: boolean;
  isMobileSidebarOpen: boolean;
}

const ChatMainArea = ({
  activeChatId,
  isTemporary,
  title,
  conversationModel,
  onSendMessage,
  onDeleteChat,
  onOpenSidebar,
  showSidebarMenu,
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
      style={{ overflow: "hidden" }}
    >
      {activeChatId === null ? (
        <Stack flex={1} align="center" justify="center" ta="center" gap="sm" p="xl">
          <IconMessages size={96} stroke={1.2} color="var(--color-primary)" aria-hidden="true" />
          <Text c="var(--color-muted)" maw={320}>
            בחרו שיחה מהרשימה או לחצו על ״שיחה חדשה״ כדי להתחיל.
          </Text>
        </Stack>
      ) : (
        <>
          <ChatHeader
            isTemporary={isTemporary}
            title={title}
            onDelete={onDeleteChat}
            onOpenSidebar={onOpenSidebar}
            showSidebarMenu={showSidebarMenu}
          />
          <ConversationArea conversationModel={conversationModel} />
          <InputArea
            conversationModel={conversationModel}
            onSendMessage={onSendMessage}
          />
        </>
      )}
    </Stack>
  );
};

export default ChatMainArea;
