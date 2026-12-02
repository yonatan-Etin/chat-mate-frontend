import { Button, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconLock, IconUser } from "@tabler/icons-react";

const LoginForm = () => {
  const form = useForm({
    initialValues: {
      username: "",
      password: "",
    },
    validate: {
      username: (value) => (/^\S+\s+\S+(?:\s+.*)?$/.test(value.trim()) ? null : "יש להזין שם מלא."),
      password: (value) =>
        value.length >= 8 && /[A-Za-z]/.test(value) && /[0-9]/.test(value)
          ? null
          : "הסיסמה חייבת להכיל לפחות 8 תווים, כולל אותיות ומספרים.",
    },
  });

  return (
    <section className="loginFormPanel" dir="rtl">
      <form onSubmit={form.onSubmit(() => {})} className="loginForm">
        <Stack gap="md">
          <Stack gap={4} ta="center" className="loginFormHeading">
            <Title order={1} c="var(--color-ink)">
              התחברות
            </Title>
            <Text c="var(--color-muted)" fz="1rem" lh={1.7}>
              הכניסו את פרטי ההתחברות שלכם
            </Text>
          </Stack>

          <TextInput
            dir="ltr"
            placeholder="שם משתמש"
            leftSection={<IconUser size={18} stroke={1.8} aria-hidden="true" />}
            leftSectionPointerEvents="none"
            {...form.getInputProps("username")}
            radius="md"
            classNames={{ input: "loginTextInput", section: "loginFormIcon" }}
          />
          <PasswordInput
            dir="ltr"
            placeholder="סיסמה"
            leftSection={<IconLock size={18} stroke={1.8} aria-hidden="true" />}
            leftSectionPointerEvents="none"
            {...form.getInputProps("password")}
            radius="md"
            classNames={{ input: "loginPasswordInput", innerInput: "loginPasswordInnerInput", section: "loginFormIcon" }}
          />
          <Button
            type="submit"
            size="md"
            fullWidth
            mt={8}
            radius="md"
            bg="var(--color-primary)"
            className="loginFormSubmit"
          >
            התחבר
          </Button>
        </Stack>
      </form>
    </section>
  );
};

export default LoginForm;
