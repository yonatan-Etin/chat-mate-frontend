import { Button, Group, Image, Menu, Stack, Title } from "@mantine/core";
import { IconChevronDown, IconLogout, IconPlus } from "@tabler/icons-react";
import robotAvatar from "@/assets/Glossy Blue Robot Mascot Face.png";
import ChatLink from "@/modules/chat/components/ChatLink";
import { historyModel } from "@/modules/chat/models/historyModel";

const ChatSidebar = () => {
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

      <Menu width="target">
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
          {historyModel.chats.map((conversation) => (
            <ChatLink key={conversation.id} title={conversation.title} createdAt={conversation.createdAt} />
          ))}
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
      >
        התנתקות
      </Button>
    </Stack>
  );
};

export default ChatSidebar;
