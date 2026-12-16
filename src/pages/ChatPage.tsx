import { useMemo, useState } from "react";
import { Group } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import { ConversationModel } from "@/modules/chat/models/ConversationModel";
import { HistoryModel } from "@/modules/chat/models/historyModel";
import { createChatTitle } from "@/modules/chat/utils/chatUtils";
import { DEFAULT_CHAT_TITLE } from "@/modules/chat/utils/const";
import "@/modules/chat/components/Chat.css";

const ChatPage = observer(() => {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [conversationModel, setConversationModel] = useState(() => ConversationModel.create(null));
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const historyModel = useMemo(() => HistoryModel.create(), []);

  const canDelete = activeChatId !== null && !conversationModel.isLoading && !conversationModel.loadingReply;

  const selectChat = async (chatId: string) => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    const newConversationModel = ConversationModel.create(chatId);
    setConversationModel(newConversationModel);

    setActiveChatId(chatId);
    historyModel.setChatId(chatId);

    await newConversationModel.loadMessages(chatId);
  };

  const startTempChat = () => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    setActiveChatId(null);
    historyModel.setChatId(null);
    setConversationModel(ConversationModel.create(null));
  };

  const startNewChat = async (): Promise<string | null> => {
    const title = createChatTitle(conversationModel.draftMessage) || DEFAULT_CHAT_TITLE;
    const chatId = await conversationModel.createChat(title);
    if (chatId === null) {
      return null;
    }

    setActiveChatId(chatId);
    conversationModel.setChatId(chatId);
    historyModel.setChatId(chatId);

    await historyModel.loadChats();
    return chatId;
  };

  const handleSendMessage = async () => {
    if (conversationModel.isLoading || conversationModel.loadingReply) {
      return;
    }

    const isTempChat = activeChatId === null;
    const chatId = isTempChat ? await startNewChat() : activeChatId;

    if (chatId === null) {
      return;
    }

    const sent = await conversationModel.sendMessage(chatId);
    if (sent) {
      historyModel.moveChatToTop(chatId);
    }
  };

  const handleDeleteChat = async (): Promise<boolean> => {
    if (!canDelete || activeChatId === null) {
      return false;
    }

    const idForDeletion = activeChatId;
    const deleted = await historyModel.deleteChat(idForDeletion);

    if (!deleted) {
      return false;
    }

    if (historyModel.chatId === idForDeletion) {
      startTempChat();
    }

    return true;
  };

  const activeChatTitle = () => {
    const activeChat = historyModel.chats.find((chat) => chat.id === activeChatId);

    if (activeChat) {
      return activeChat.title;
    }

    return DEFAULT_CHAT_TITLE;
  };

  return (
    <Group className="screenLayout" gap={0} wrap="nowrap" align="stretch" h="100dvh" mih={0}>
      <ChatMainArea
        title={activeChatTitle()}
        canDelete={canDelete}
        conversationModel={conversationModel}
        onSendMessage={handleSendMessage}
        onDeleteChat={handleDeleteChat}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        isMobileSidebarOpen={isMobileSidebarOpen}
      />

      <ChatSidebar
        historyModel={historyModel}
        selectChat={selectChat}
        startTempChat={startTempChat}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        isMobileSidebarOpen={isMobileSidebarOpen}
      />
    </Group>
  );
});

export default ChatPage;
