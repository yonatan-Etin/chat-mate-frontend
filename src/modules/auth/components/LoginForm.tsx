import { Button, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { observer } from "mobx-react-lite";
import { useNavigate } from "react-router-dom";
import { IconLock, IconUser } from "@tabler/icons-react";
import { authModel } from "@/modules/auth/models/authModel";
import { AppRoutes } from "@/modules/auth/utils/const";

const LoginForm = observer(() => {
  const navigate = useNavigate();

  const form = useForm({
    initialValues: { userName: "", password: "" },
    validate: {
      userName: (value) => (value.trim() ? null : "יש להזין שם משתמש."),
      password: (value) => (value ? null : "יש להזין סיסמה."),
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    const success = await authModel.login(values);

    if (success) {
      navigate(AppRoutes.Chat, { replace: true });
    }
  };

  return (
    <Stack className="loginFormPanel">
      <form onSubmit={form.onSubmit(handleSubmit)} className="loginForm">
        <Stack>
          <Stack gap={4} ta="center">
            <Title c="var(--color-ink)">התחברות</Title>

            <Text c="var(--color-muted)" fz="1rem" lh={1.7}>
              הכניסו את פרטי ההתחברות שלכם
            </Text>
          </Stack>

          <TextInput
            placeholder="שם משתמש"
            rightSection={<IconUser size={18} stroke={1.8} aria-hidden="true" />}
            {...form.getInputProps("userName")}
            radius="md"
            classNames={{ input: "loginTextInput", section: "loginFormIcon" }}
          />

          <PasswordInput
            className="loginPasswordInputControl"
            placeholder="סיסמה"
            leftSection={<IconLock size={18} stroke={1.8} aria-hidden="true" />}
            {...form.getInputProps("password")}
            radius="md"
            classNames={{
              input: "loginPasswordInput",
              innerInput: "loginPasswordInnerInput",
              section: "loginFormIcon",
            }}
          />

          {authModel.error && (
            <Text c="var(--color-danger)" role="alert">
              {authModel.error}
            </Text>
          )}

          <Button
            type="submit"
            size="md"
            fullWidth
            mt={8}
            radius="md"
            bg="var(--color-primary)"
            className="loginFormSubmit"
            loading={authModel.isLoading}
          >
            התחבר
          </Button>
        </Stack>
      </form>
    </Stack>
  );
});

export default LoginForm;
