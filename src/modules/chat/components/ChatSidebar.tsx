import { Alert, Button, Group, Image, Menu, ScrollArea, Stack, Text, Title } from "@mantine/core";
import { IconChevronDown, IconLogout, IconPlus } from "@tabler/icons-react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import robotAvatar from "@/assets/regularBot.png";
import { authModel } from "@/modules/auth/models/authModel";
import ChatLink from "@/modules/chat/components/ChatLink";
import { historyModel } from "@/modules/chat/models/historyModel";
import type { ChatType } from "@/modules/chat/types/chatTypes";

interface ChatSidebarProps {
  activeChatId: string | null;
  selectChat: (chat: ChatType) => Promise<void>;
  isMobileOpen: boolean;
}

const ChatSidebar = observer(({ activeChatId, selectChat, isMobileOpen }: ChatSidebarProps) => {
  useEffect(() => {
    historyModel.loadChats();
  }, []);

  const handleNewChat = async () => {
    await selectChat(historyModel.createTemporaryChat());
  };

  const handleLogout = () => {
    authModel.logout();
  };

  return (
    <Stack
      className={`chatSidebarPane${isMobileOpen ? " chatMobilePaneActive" : ""}`}
      h="100%"
      miw={250}
      w={250}
      p="md"
      gap="md"
      bg="var(--color-sidebar)"
    >
      <Group dir="ltr" gap="xs" wrap="nowrap">
        <Image src={robotAvatar} alt="ChatMate robot" w={40} h={40} fit="contain" />

        <Title order={4} c="var(--color-surface)">
          ChatMate
        </Title>
      </Group>

      <Button
        leftSection={<IconPlus size={18} />}
        bg="var(--color-primary)"
        className="chatPrimaryButton"
        onClick={handleNewChat}
      >
        שיחה חדשה
      </Button>

      <Menu defaultOpened closeOnClickOutside={false} closeOnItemClick={false} width="target">
        <Menu.Target>
          <Button
            dir="ltr"
            fullWidth
            variant="subtle"
            color="var(--color-sidebar-muted)"
            className="chatSidebarButton"
            justify="space-between"
            rightSection={<IconChevronDown size={16} />}
          >
            השיחות שלי
          </Button>
        </Menu.Target>
        <Menu.Dropdown className="chatMenuDropdown">
          <ScrollArea.Autosize
            type="never"
            mah="calc(100vh - 230px)"
            offsetScrollbars={false}
            scrollbars="y"
            classNames={{ viewport: "chatHistoryViewport" }}
          >
            {historyModel.error ? (
              <Alert color="red" withCloseButton closeButtonLabel="סגירה" onClose={() => historyModel.clearError()}>
                {historyModel.error}
              </Alert>
            ) : historyModel.isLoading ? (
              <Text c="var(--color-muted)" size="sm" p="xs">
                טוען שיחות...
              </Text>
            ) : historyModel.chats.length ? (
              historyModel.chats.map((chat) => (
                <ChatLink
                  key={chat.id}
                  chat={chat}
                  isActive={chat.id === activeChatId}
                  onSelect={() => selectChat(chat)}
                />
              ))
            ) : (
              <Text c="var(--color-muted)" size="sm" p="xs">
                אין שיחות להצגה
              </Text>
            )}
          </ScrollArea.Autosize>
        </Menu.Dropdown>
      </Menu>

      <Button
        dir="ltr"
        mt="auto"
        variant="subtle"
        color="var(--color-surface)"
        className="chatSidebarButton"
        justify="flex-start"
        leftSection={<IconLogout size={18} />}
        onClick={handleLogout}
      >
        התנתקות
      </Button>
    </Stack>
  );
});

export default ChatSidebar;
