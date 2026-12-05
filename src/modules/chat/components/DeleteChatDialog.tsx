import { Button, Group, Modal, Text } from "@mantine/core";

interface DeleteChatDialogProps {
  opened: boolean;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}

const DeleteChatDialog = ({ opened, isDeleting, onClose, onConfirm }: DeleteChatDialogProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="למחוק את השיחה?"
      centered
      closeOnClickOutside={!isDeleting}
      closeOnEscape={!isDeleting}
    >
      <Text>השיחה וכל ההודעות שבה יימחקו.</Text>
      <Group justify="flex-end" mt="lg">
        <Button variant="default" disabled={isDeleting} onClick={onClose}>
          ביטול
        </Button>
        <Button color="red" loading={isDeleting} onClick={onConfirm}>
          מחק שיחה
        </Button>
      </Group>
    </Modal>
  );
};

export default DeleteChatDialog;
