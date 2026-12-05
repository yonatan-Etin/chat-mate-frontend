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

  const selectChat = (chat: ChatType) => {
    const model = ConversationModel.create(chat.id);
    const isPersisted = historyModel.chats.some((historyChat) => historyChat.id === chat.id);
    model.setIsTemporary(!isPersisted);
    setActiveChatId(chat.id);
    setConversationModel(model);
  };
  const activeChatTitle =
    historyModel.chats.find((chat) => chat.id === activeChatId)?.title ?? DEFAULT_TEMPORARY_CHAT_TITLE;

  return (
    <Group dir="ltr" gap={0} wrap="nowrap" align="stretch" mih="100vh">
      <ChatSidebar
        activeChatId={activeChatId}
        selectChat={selectChat}
      />

      <ChatMainArea
        activeChatId={activeChatId}
        isTemporary={conversationModel?.isTemporary ?? false}
        title={activeChatTitle}
      />
    </Group>
  );
});

export default ChatPage;
