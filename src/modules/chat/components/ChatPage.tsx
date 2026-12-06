import { useEffect, useState } from "react";
import { Group } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import ConversationModel from "@/modules/chat/models/ConversationModel";
import { historyModel } from "@/modules/chat/models/historyModel";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { createChatTitle } from "@/modules/chat/utils/chatUtils";
import { DEFAULT_TEMPORARY_CHAT_TITLE } from "@/modules/chat/utils/const";
import "@/modules/chat/components/Chat.css";

const ChatPage = observer(() => {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [conversationModel, setConversationModel] = useState<ConversationModel | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const initialChat = historyModel.addChat();
    setActiveChatId(initialChat.id);
    setConversationModel(ConversationModel.create(initialChat.id));
  }, []);

  const selectChat = async (chat: ChatType) => {
    setIsMobileSidebarOpen(false);
    const newConversationModel = ConversationModel.create(chat.id);
    const isPersisted = historyModel.chats.some((historyChat) => historyChat.id === chat.id);

    newConversationModel.setIsTemporary(!isPersisted);
    setActiveChatId(chat.id);
    setConversationModel(newConversationModel);

    if (!newConversationModel.isTemporary) {
      await newConversationModel.loadMessages();
    }
  };

  const handleSendMessage = async () => {
    const newConversationModel = conversationModel;
    if (!newConversationModel || newConversationModel.isLoading || newConversationModel.loadingReply) {
      return;
    }

    const shouldPersist = newConversationModel.isTemporary;
    if (shouldPersist) {
      const title = createChatTitle(newConversationModel.draftMessage);
      const persistentId = await newConversationModel.persistChat(title || DEFAULT_TEMPORARY_CHAT_TITLE);
      if (!persistentId) return;

      setActiveChatId(persistentId);
      await newConversationModel.sendMessage(persistentId);
      await historyModel.loadChats();
    } else {
      const activeChatId = newConversationModel.activeChatId;
      if (!activeChatId) return;

      await newConversationModel.sendMessage(activeChatId);
    }
  };

  const handleDeleteChat = async (): Promise<boolean> => {
    if (!activeChatId || conversationModel?.isTemporary) return false;

    const chatId = activeChatId;
    const deleted = await historyModel.deleteChat(chatId);
    
    if (!deleted){
      return false;
    } 

    await selectChat(historyModel.addChat());
    return true;
  };

  const activeChatTitle = (() => {
    const activeChat = historyModel.chats.find((chat) => chat.id === activeChatId);
    if (activeChat) {
      return activeChat.title;
    }
    return DEFAULT_TEMPORARY_CHAT_TITLE;
  })();

  return (
    <Group
      className="chatLayout"
      dir="ltr"
      gap={0}
      wrap="nowrap"
      align="stretch"
      h="100dvh"
      mih={0}
      style={{ overflow: "hidden" }}
    >

      <ChatSidebar 
        activeChatId={activeChatId} 
        selectChat={selectChat} 
        isMobileOpen={isMobileSidebarOpen} 
        />

      <ChatMainArea
        activeChatId={activeChatId}
        isTemporary={conversationModel?.isTemporary ?? false}
        title={activeChatTitle}
        conversationModel={conversationModel}
        onSendMessage={handleSendMessage}
        onDeleteChat={handleDeleteChat}
        onOpenSidebar={() => setIsMobileSidebarOpen(true)}
        showSidebarMenu={historyModel.chats.length > 0}
        isMobileSidebarOpen={isMobileSidebarOpen}
      />
    </Group>
  );
});

export default ChatPage;
