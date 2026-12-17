import { Avatar, Button, Group, Modal, Stack, Text, Title } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import { useState } from "react";

interface DeleteChatDialogProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => Promise<boolean>;
}

const DeleteChatDialog = ({ opened, onClose, onConfirm }: DeleteChatDialogProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      const deleted = await onConfirm();

      if (deleted) {
        onClose();
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal opened={opened} onClose={onClose} centered zIndex={400}>
      <Stack align="center" gap="md">
        <Avatar size={72} radius="xl" color="red" variant="light">
          <IconTrash size={36} stroke={1.8} />
        </Avatar>

        <Title order={4} c="var(--color-ink)" ta="center">
          למחוק את השיחה?
        </Title>

        <Text ta="center">השיחה וכל ההודעות שבה יימחקו.</Text>
      </Stack>
      <Group grow mt="lg" w="100%">
        <Button variant="default" disabled={isDeleting} onClick={onClose}>
          ביטול
        </Button>

        <Button color="red" loading={isDeleting} onClick={handleConfirm}>
          מחק שיחה
        </Button>
      </Group>
    </Modal>
  );
};

export default DeleteChatDialog;
