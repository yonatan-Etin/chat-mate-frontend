import { Stack, Text, Title } from "@mantine/core";
import { IconMessages } from "@tabler/icons-react";

const ConversationArea = () => {
  return (
    <Stack flex={1} align="center" justify="center" ta="center" gap="sm" p="xl">
      <IconMessages size={96} stroke={1.2} color="var(--color-primary)" aria-hidden="true" />
      <Title order={3} c="var(--color-ink)">
        אין שיחה נבחרת
      </Title>
      <Text c="var(--color-muted)" maw={320}>
        בחרו שיחה מהרשימה או לחצו על ״שיחה חדשה״ כדי להתחיל.
      </Text>
    </Stack>
  );
};

export default ConversationArea;
