import { useMemo, useState } from "react";
import { Group } from "@mantine/core";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import ConversationModel from "@/modules/chat/models/ConversationModel";
import "@/modules/chat/components/Chat.css";

const ChatPage = () => {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isTemporary, setIsTemporary] = useState(false);
  const conversationModel = useMemo(
    () => (activeChatId ? ConversationModel.create(activeChatId, isTemporary) : null),
    [activeChatId, isTemporary],
  );

  return (
    <Group dir="ltr" gap={0} wrap="nowrap" align="stretch" mih="100vh">
      <ChatSidebar
        activeChatId={activeChatId}
        setActiveChatId={setActiveChatId}
        setIsTemporary={setIsTemporary} />
        
      <ChatMainArea activeChatId={activeChatId} isTemporary={conversationModel?.isTemporary ?? false} />
    </Group>
  );
};

export default ChatPage;
