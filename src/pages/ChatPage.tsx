import { useMemo, useState } from "react";
import { Group } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import {ConversationModel} from "@/modules/chat/models/ConversationModel";
import { HistoryModel } from "@/modules/chat/models/historyModel";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { createChatTitle } from "@/modules/chat/utils/chatUtils";
import { DEFAULT_CHAT_TITLE } from "@/modules/chat/utils/const";
import "@/modules/chat/components/Chat.css";

const ChatPage = observer(() => {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [conversationModel, setConversationModel] = useState(() => ConversationModel.create(null));
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const historyModel = useMemo(() => HistoryModel.create(), []);

  const canDelete = activeChatId !== null 
    && !conversationModel.isLoading 
    && !conversationModel.loadingReply;

  const selectChat = async (chat: ChatType) => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    const newConversationModel = ConversationModel.create(chat.id);
    setActiveChatId(chat.id);
    historyModel.setChatId(chat.id);
    setConversationModel(newConversationModel);

    await newConversationModel.loadMessages(chat.id);
  };

  const startNewChat = () => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    setActiveChatId(null);
    historyModel.setChatId(null);
    setConversationModel(ConversationModel.create(null));
  };

  const handleSendMessage = async () => {
    if (conversationModel.isLoading || conversationModel.loadingReply) {
      return;
    }

    if (activeChatId !== null) {
      const sent = await conversationModel.sendMessage(activeChatId);
      if (sent) {
        historyModel.moveChatToTop(activeChatId);
      }
      return;
    }

    const title = createChatTitle(conversationModel.draftMessage) || DEFAULT_CHAT_TITLE;
    const chatId = await conversationModel.createChat(title);
    if (chatId === null) {
      return;
    }

    setActiveChatId(chatId);
    conversationModel.setChatId(chatId);
    historyModel.setChatId(chatId);
    await historyModel.loadChats();
    const sent = await conversationModel.sendMessage(chatId);

    if (sent) {
      historyModel.moveChatToTop(chatId);
    }
  };

  const handleDeleteChat = async (): Promise<boolean> => {
    if (!canDelete) {
      return false;
    }

    const deleted = await historyModel.deleteChat(activeChatId);

    if (!deleted) {
      return false;
    }

    setActiveChatId(null);
    historyModel.setChatId(null);
    setConversationModel(ConversationModel.create(null));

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
        startNewChat={startNewChat}
        setIsMobileSidebarOpen={setIsMobileSidebarOpen}
        isMobileSidebarOpen={isMobileSidebarOpen}
      />
    </Group>
  );
});

export default ChatPage;
