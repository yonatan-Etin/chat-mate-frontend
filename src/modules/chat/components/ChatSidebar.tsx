import { ActionIcon, Alert, Button, Group, Image, Menu, Stack, Text, Title } from "@mantine/core";
import { IconChevronDown, IconLogout, IconPlus, IconX } from "@tabler/icons-react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import robotAvatar from "@/assets/regularBot.png";
import { authModel } from "@/modules/auth/models/authModel";
import ChatListItem from "@/modules/chat/components/ChatListItem";
import type { ChatType } from "@/modules/chat/types/chatTypes";
import { CHAT_LIST_MAX_HEIGHT, SIDEBAR_WIDTH } from "@/modules/chat/utils/const";
import type { IHistoryModel } from "../models/historyModel";

interface ChatSidebarProps {
  historyModel: IHistoryModel;
  selectChat: (chat: ChatType) => Promise<void>;
  startNewChat: () => void;
  setIsMobileSidebarOpen: (isOpen: boolean) => void;
  isMobileSidebarOpen: boolean;
}

const ChatSidebar = observer(
  ({ historyModel, selectChat, startNewChat, setIsMobileSidebarOpen, isMobileSidebarOpen }: ChatSidebarProps) => {
    useEffect(() => {
      historyModel.loadChats();
    }, [historyModel]);

    const Dropdown = () => {
      return (
        <Menu.Dropdown p={0} mah={CHAT_LIST_MAX_HEIGHT} className="chatMenuDropdown chatConversationArea">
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
              <ChatListItem
                key={chat.id}
                chat={chat}
                isActive={chat.id === historyModel.chatId}
                onSelect={() => selectChat(chat)}
              />
            ))
          ) : (
            <Text c="var(--color-muted)" size="sm" p="xs">
              אין שיחות להצגה
            </Text>
          )}
        </Menu.Dropdown>
      );
    };

    return (
      <Stack
        className={`chatSidebarPane${isMobileSidebarOpen ? " chatMobilePaneActive" : ""}`}
        h="100%"
        miw={SIDEBAR_WIDTH}
        w={SIDEBAR_WIDTH}
        p="md"
        gap="md"
        bg="var(--color-sidebar)"
      >
        <Group
          className="chatSidebarBrand"
          gap="xs"
          wrap="nowrap"
          justify={isMobileSidebarOpen ? "space-between" : "flex-end"}
        >
          {isMobileSidebarOpen && (
            <ActionIcon
              className="chatMobileSidebarClose"
              variant="subtle"
              color="var(--color-surface)"
              aria-label="סגירת תפריט השיחות"
              onClick={() => setIsMobileSidebarOpen(false)}
            >
              <IconX size={18} />
            </ActionIcon>
          )}

          <Group gap="xs" wrap="nowrap">
            <Title order={4} c="var(--color-surface)">
              ChatMate
            </Title>

            <Image src={robotAvatar} alt="ChatMate robot" w={40} h={40} fit="contain" />
          </Group>
        </Group>

        <Button
          leftSection={<IconPlus size={18} />}
          bg="var(--color-primary)"
          className="chatPrimaryButton"
          onClick={startNewChat}
        >
          שיחה חדשה
        </Button>

        <Menu defaultOpened closeOnClickOutside={false} closeOnItemClick={false} width="target">
          <Menu.Target>
            <Button
              fullWidth
              variant="subtle"
              color="var(--color-sidebar-muted)"
              className="chatSidebarButton"
              justify="space-between"
              leftSection={<IconChevronDown size={16} />}
            >
              השיחות שלי
            </Button>
          </Menu.Target>
          <Dropdown />
        </Menu>

        <Button
          mt="auto"
          variant="subtle"
          color="var(--color-surface)"
          className="chatSidebarButton"
          justify="flex-end"
          rightSection={<IconLogout size={18} />}
          onClick={() => authModel.logout()}
        >
          התנתקות
        </Button>
      </Stack>
    );
  },
);

export default ChatSidebar;
