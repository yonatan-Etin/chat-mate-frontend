import { Button, Group, Image, Menu, Stack, Text, Title } from "@mantine/core";
import { IconChevronDown, IconLogout, IconPlus } from "@tabler/icons-react";
import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import type { Dispatch, SetStateAction } from "react";
import robotAvatar from "@/assets/Glossy Blue Robot Mascot Face.png";
import { authModel } from "@/modules/auth/models/authModel";
import ChatLink from "@/modules/chat/components/ChatLink";
import { historyModel } from "@/modules/chat/models/historyModel";

interface ChatSidebarProps {
  activeChatId: string | null;
  setActiveChatId: Dispatch<SetStateAction<string | null>>;
}

const ChatSidebar = observer(({ activeChatId, setActiveChatId }: ChatSidebarProps) => {
  useEffect(() => {
    const onReload = async () => {
      await historyModel.loadChats();
    };

    onReload();
  }, []);

  const handleLogout = () => {
    authModel.logout();
  };

  return (
    <Stack flex="0 0 250px" p="md" gap="md" bg="var(--color-sidebar)">
      <Group dir="ltr" gap="xs" wrap="nowrap">
        <Image src={robotAvatar} alt="ChatMate robot" w={40} h={40} fit="contain" />

        <Title order={4} c="var(--color-surface)">
          ChatMate
        </Title>
      </Group>

      <Button leftSection={<IconPlus size={18} />} bg="var(--color-primary)" className="chatPrimaryButton">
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
          {historyModel.error ? (
            <Text c="var(--color-danger)" size="sm" p="xs">
              {historyModel.error}
            </Text>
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
                onSelect={() => setActiveChatId(chat.id)}
              />
            ))
          ) : (
            <Text c="var(--color-muted)" size="sm" p="xs">
              אין שיחות להצגה
            </Text>
          )}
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
