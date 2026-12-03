import { Group } from "@mantine/core";
import ChatSidebar from "@/modules/chat/components/ChatSidebar";
import ChatMainArea from "@/modules/chat/components/ChatMainArea";
import "@/modules/chat/components/Chat.css";

const ChatPage = () => {
  return (
    <Group dir="ltr" gap={0} wrap="nowrap" align="stretch" mih="100vh">
      <ChatSidebar />
      <ChatMainArea />
    </Group>
  );
};

export default ChatPage;
