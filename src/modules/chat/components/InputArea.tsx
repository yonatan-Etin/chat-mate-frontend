import { ActionIcon, Group, TextInput } from "@mantine/core";
import { IconSend } from "@tabler/icons-react";

const InputArea = () => {
  return (
    <Group dir="ltr" wrap="nowrap" p="lg" className="chatInputArea">
      <TextInput
        flex={1}
        radius="md"
        aria-label="הודעה חדשה"
        placeholder="הקלידו הודעה..."
        classNames={{ input: "chatInput" }}
      />
      <ActionIcon
        size="lg"
        radius="md"
        bg="var(--color-primary)"
        aria-label="שלח הודעה"
        className="chatPrimaryButton"
      >
        <IconSend size={18} />
      </ActionIcon>
    </Group>
  );
};

export default InputArea;
