import { Avatar, Button, Group, Modal, Stack, Text } from "@mantine/core";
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
    <Modal
      opened={opened}
      onClose={onClose}
      title="למחוק את השיחה?"
      centered
    >
      <Stack align="center" gap="md">
        <Avatar size={72} radius="xl" color="red" variant="light">
          <IconTrash size={36} stroke={1.8} />
        </Avatar>
        
        <Text ta="center">השיחה וכל ההודעות שבה יימחקו.</Text>
      </Stack>
      <Group justify="flex-end" mt="lg">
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
