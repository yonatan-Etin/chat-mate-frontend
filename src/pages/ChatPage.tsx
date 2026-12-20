import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Group } from "@mantine/core";
import { observer } from "mobx-react-lite";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import { ConversationModel } from "@/modules/chat/models/ConversationModel";
import { HistoryModel } from "@/modules/chat/models/historyModel";
import { AppRoutes } from "@/modules/auth/utils/const";
import { getChatRoute } from "@/modules/chat/utils/chatUtils";
import "@/modules/chat/components/Chat.css";

const ChatPage = observer(() => {
  const { chatId } = useParams();
  const activeChatId = chatId ?? null;
  const navigate = useNavigate();
  const [conversationModel, setConversationModel] = useState(() => ConversationModel.create(null));
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const historyModel = useMemo(() => HistoryModel.create(), []);

  useEffect(() => {
    if (conversationModel.chatId === activeChatId) {
      return;
    }

    const newConversationModel = ConversationModel.create(activeChatId);
    setConversationModel(newConversationModel);
    historyModel.setChatId(activeChatId);

    if (activeChatId !== null) {
      void newConversationModel.loadChat(activeChatId);
    }
  }, [activeChatId]);

  const selectChat = async (chatId: string) => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    navigate(getChatRoute(chatId));
  };

  const startTempChat = () => {
    if (conversationModel.isLoading) {
      return;
    }

    setIsMobileSidebarOpen(false);
    navigate(AppRoutes.Chat);
  };

  const startNewChat = async (): Promise<string | null> => {
    const chat = await conversationModel.createChat();

    if (chat === null) {
      return null;
    }

    conversationModel.setChatId(chat.id);
    historyModel.setChatId(chat.id);
    historyModel.addChat(chat);
    navigate(getChatRoute(chat.id));

    return chat.id;
  };

  const handleSendMessage = async () => {
    if (conversationModel.isLoading || conversationModel.isAwaitingReply) {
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
    if (!conversationModel.canDelete || activeChatId === null) {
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

  return (
    <Group className="screenLayout" gap={0} wrap="nowrap" align="stretch" h="100dvh" mih={0}>
      <ChatMainArea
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
