import { useState, type FormEvent } from "react";
import {
  ActionIcon,
  Avatar,
  Button,
  Divider,
  Group,
  Modal,
  ScrollArea,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import robotAvatar from "@/assets/Glossy Blue Robot Mascot Face.png";
import { authModel } from "@/modules/auth/models/authModel";
import { AuthRoutes } from "@/modules/auth/utils/const";
import "@/modules/chat/components/ChatPage.css";

interface ChatMessage {
  id: number;
  text: string;
  from: "user" | "assistant";
}

const initialMessages: ChatMessage[] = [
  { id: 1, from: "user", text: "תוכל לתת לי רעיונות לפרויקט סיום?" },
  {
    id: 2,
    from: "assistant",
    text: "כמובן! הנה כמה רעיונות לפרויקט סיום:\n\n• מערכת צ׳אט מבוססת AI\n• כלי לניהול משימות\n• אתר להצגת פרויקטים אישיים",
  },
];

const ChatPage = () => {
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 760px)");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const sendMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setMessages((current) => [...current, { id: Date.now(), text, from: "user" }]);
    setDraft("");
  };

  const logout = () => {
    authModel.logout();
    navigate(AuthRoutes.Login, { replace: true });
  };

  return (
    <main className="chatPage">
      <Group gap={0} wrap="nowrap" align="stretch" className="chatPageLayout">
        {!isMobile && (
          <aside className="chatSidebar">
            <Stack gap="md" p="md" className="chatSidebarContent">
              <Group gap="xs" wrap="nowrap">
                <Avatar src={robotAvatar} size={36} radius="md" />
                <Title order={4} c="var(--color-surface)">
                  ChatMate
                </Title>
              </Group>
              <Button
                fullWidth
                leftSection={<span aria-hidden="true">＋</span>}
                onClick={() => setMessages([])}
                color="var(--color-primary)"
              >
                שיחה חדשה
              </Button>
              <Text size="sm" c="var(--color-sidebar-muted)" mt="sm">
                השיחות שלי
              </Text>
              <Stack gap={6}>
                {["רעיונות לפרויקט", "טיפים ללימודים", "שיחה כללית"].map((title, index) => (
                  <Group
                    key={title}
                    gap="xs"
                    wrap="nowrap"
                    className={`chatHistoryItem${index === 0 ? " chatHistoryItemActive" : ""}`}
                    onClick={() => setMessages(initialMessages)}
                  >
                    <Text aria-hidden="true">◉</Text>
                    <Text size="sm" c="var(--color-surface)" className="chatHistoryTitle">
                      {title}
                    </Text>
                    <Text size="xs" c="var(--color-sidebar-muted)">
                      {index === 0 ? "14:32" : "אתמול"}
                    </Text>
                  </Group>
                ))}
              </Stack>
              <Button
                mt="auto"
                variant="subtle"
                color="var(--color-surface)"
                justify="flex-start"
                leftSection={<span aria-hidden="true">⇥</span>}
                onClick={logout}
              >
                התנתקות
              </Button>
            </Stack>
          </aside>
        )}

        <Stack gap={0} className="chatWorkspace">
          <Group justify="space-between" px={isMobile ? "md" : "lg"} h={66} className="chatHeader">
            <Title order={4}>רעיונות לפרויקט</Title>
            <ActionIcon
              variant="subtle"
              color="var(--color-muted)"
              aria-label="מחק שיחה"
              onClick={() => setConfirmDelete(true)}
            >
              ▤
            </ActionIcon>
          </Group>

          <ScrollArea className="chatMessages">
            <Stack maw={760} mx="auto" p={isMobile ? "md" : "xl"} gap="lg">
              {messages.length === 0 ? (
                <Stack align="center" justify="center" ta="center" mih="60vh" gap="sm">
                  <img src={robotAvatar} alt="" width={200} height={150} className="chatEmptyImage" />
                  <Title order={3}>אין שיחה נבחרת</Title>
                  <Text c="var(--color-muted)" maw={320}>
                    בחרו שיחה מהרשימה או לחצו על ״שיחה חדשה״ כדי להתחיל.
                  </Text>
                </Stack>
              ) : (
                messages.map((message) => (
                  <Group
                    key={message.id}
                    justify={message.from === "user" ? "flex-start" : "flex-end"}
                    align="flex-start"
                    wrap="nowrap"
                    dir="rtl"
                  >
                    {message.from === "assistant" && <Avatar src={robotAvatar} size={38} radius="md" />}
                    <Text className={`chatMessageBubble chatMessage${message.from === "user" ? "User" : "Assistant"}`}>
                      {message.text}
                    </Text>
                    {message.from === "user" && (
                      <Avatar color="var(--color-primary)" radius="xl">
                        י
                      </Avatar>
                    )}
                  </Group>
                ))
              )}
            </Stack>
          </ScrollArea>

          <form onSubmit={sendMessage}>
            <Group maw={760} mx="auto" p={isMobile ? "md" : "lg"} wrap="nowrap">
              <TextInput
                aria-label="הודעה חדשה"
                placeholder="הקלידו הודעה..."
                value={draft}
                onChange={(event) => setDraft(event.currentTarget.value)}
                className="chatComposerInput"
                radius="md"
              />
              <Button type="submit" size="md" aria-label="שלח הודעה" px="sm">
                ➤
              </Button>
            </Group>
          </form>
        </Stack>

        <Modal
          opened={confirmDelete}
          onClose={() => setConfirmDelete(false)}
          centered
          title="למחוק את השיחה?"
          dir="rtl"
        >
          <Text c="var(--color-muted)" mb="lg">
            לא ניתן לשחזר שיחה זו לאחר המחיקה.
          </Text>
          <Divider mb="md" />
          <Group grow>
            <Button variant="default" onClick={() => setConfirmDelete(false)}>
              ביטול
            </Button>
            <Button
              color="var(--color-danger)"
              onClick={() => {
                setMessages([]);
                setConfirmDelete(false);
              }}
            >
              מחק
            </Button>
          </Group>
        </Modal>
      </Group>
    </main>
  );
};

export default ChatPage;
