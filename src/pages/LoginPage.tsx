import { Group, Image, Stack, Text, Title } from "@mantine/core";
import { observer } from "mobx-react-lite";
import { Navigate } from "react-router-dom";
import robotAvatar from "@/assets/regularBot.png";
import loginBackground from "@/assets/loginBackground.png";
import { authModel } from "@/modules/auth/models/authModel";
import LoginForm from "@/modules/auth/components/LoginForm";
import { AppRoutes } from "@/modules/auth/utils/const";
import "@/modules/auth/components/LoginPage.css";

const LoginPage = observer(() => {
  if (authModel.token) {
    return <Navigate to={AppRoutes.Chat} replace />;
  }

  return (
    <main className="loginPage">
      <Group
        gap={0}
        align="stretch"
        wrap="nowrap"
        mih="100vh"
        c="var(--color-ink)"
        bg={`url(${loginBackground})`}
        className="loginPageLayout"
      >
        <LoginForm />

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
      </Group>
    </main>
  );
});

export default LoginPage;
