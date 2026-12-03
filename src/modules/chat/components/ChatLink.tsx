import { Menu, Text } from "@mantine/core";
import { IconMessageCircle } from "@tabler/icons-react";

interface ChatLinkProps {
  title: string;
  time: string;
}

const ChatLink = ({ title, time }: ChatLinkProps) => {
  return (
    <Menu.Item
      className="chatMenuItem"
      leftSection={<IconMessageCircle size={18} stroke={1.8} aria-hidden="true" />}
      rightSection={
        <Text size="xs" c="var(--color-muted)">
          {time}
        </Text>
      }
    >
      {title}
    </Menu.Item>
  );
};

export default ChatLink;
