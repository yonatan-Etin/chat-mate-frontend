import { Group, Image, Stack, Text, Title } from "@mantine/core";
import loginBackground from "@/assets/loginBackground.png";
import robotAvatar from "@/assets/Glossy Blue Robot Mascot Face.png";
import LoginForm from "@/modules/auth/components/LoginForm";
import "@/modules/auth/components/LoginPage.css";

const LoginPage = () => {
  return (
    <main className="loginPage">
      <Group
        dir="ltr"
        gap={0}
        align="stretch"
        wrap="nowrap"
        mih="100vh"
        c="var(--color-ink)"
        className="loginPageLayout"
        style={{ backgroundImage: `url("${loginBackground}")` }}
      >
        <Stack className="loginBrandPanel" align="center" justify="center" gap={0} ta="center">
          <Image
            src={robotAvatar}
            alt="ChatMate robot"
            w={{ base: 104, sm: 156 }}
            h={{ base: 104, sm: 156 }}
            mb={{ base: 12, sm: 22 }}
            fit="contain"
          />

          <Title order={1} c="var(--color-ink)" fz="clamp(2.5rem, 5vw, 4rem)" className="loginBrandTitle">
            ChatMate
          </Title>

          <Text c="var(--color-muted)" mt={12} fz="1.05rem">
            ברוכים הבאים למערכת הצ׳אט שלנו
          </Text>
        </Stack>

        <LoginForm />
      </Group>
    </main>
  );
};

export default LoginPage;
