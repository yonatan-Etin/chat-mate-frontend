import { Stack } from "@mantine/core";
import ChatHeader from "@/modules/chat/components/ChatHeader";
import ConversationArea from "@/modules/chat/components/ConversationArea";
import InputArea from "@/modules/chat/components/InputArea";

const ChatMainArea = () => {
  return (
    <Stack flex={1} miw={0} gap={0} bg="var(--color-surface)">
      <ChatHeader />
      <ConversationArea />
      <InputArea />
    </Stack>
  );
};

export default ChatMainArea;
