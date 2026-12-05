import { useEffect, useState } from "react";
import { Group } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import ConversationModel from "@/modules/chat/models/ConversationModel";
import { historyModel } from "@/modules/chat/models/historyModel";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { DEFAULT_TEMPORARY_CHAT_TITLE } from "@/modules/chat/utils/const";
import "@/modules/chat/components/Chat.css";

const ChatPage = observer(() => {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [conversationModel, setConversationModel] = useState<ConversationModel | null>(null);

  useEffect(() => {
    const initialChat = historyModel.addChat();
    setActiveChatId(initialChat.id);
    setConversationModel(ConversationModel.create(initialChat.id));
  }, []);

  const selectChat = async (chat: ChatType) => {
    const newConversationModel = ConversationModel.create(chat.id);
    const isPersisted = historyModel.chats.some((historyChat) => historyChat.id === chat.id);
    newConversationModel.setIsTemporary(!isPersisted);
    setActiveChatId(chat.id);
    setConversationModel(newConversationModel);
    if (!newConversationModel.isTemporary) {
      await newConversationModel.loadMessages();
    }
  };

  const handleSendMessage = async (chatId: string) => {
    const newConversationModel = conversationModel;
    if (!newConversationModel || newConversationModel.isLoading || newConversationModel.loadingReply) return;

    const shouldPersist = newConversationModel.isTemporary;
    const messageChatId = shouldPersist ? await newConversationModel.persistChat() : chatId;
    if (!messageChatId) return;

    if (shouldPersist) {
      setActiveChatId(messageChatId);
    }

    await newConversationModel.sendMessage(messageChatId);
    if (shouldPersist) {
      await historyModel.loadChats();
    }
  };

  const handleDeleteChat = async (chatId: string): Promise<boolean> => {
    const deleted = await historyModel.deleteChat(chatId);
    if (!deleted) return false;

    await selectChat(historyModel.addChat());
    return true;
  };

  const activeChatTitle =
    historyModel.chats.find((chat) => chat.id === activeChatId)?.title ?? DEFAULT_TEMPORARY_CHAT_TITLE;

  return (
    <Group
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
      />

      <ChatMainArea
        activeChatId={activeChatId}
        isTemporary={conversationModel?.isTemporary ?? false}
        title={activeChatTitle}
        conversationModel={conversationModel}
        onSendMessage={handleSendMessage}
        onDeleteChat={handleDeleteChat}
      />
    </Group>
  );
});

export default ChatPage;
