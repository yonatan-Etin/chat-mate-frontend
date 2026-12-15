import { useEffect, useState, type ReactNode } from "react";
import { Alert, Center, Loader, Stack, Text, Title } from "@mantine/core";
import { authModel } from "@/modules/auth/models/authModel";
import { SESSION_TAB_LOCK, TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";
import { SessionTabStatus } from "@/modules/auth/types/authTypes";

interface SessionTabGuardProps {
  children: ReactNode;
}

const SessionTabGuard = ({ children }: SessionTabGuardProps) => {
  const [status, setStatus] = useState(SessionTabStatus.checking);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === TOKEN_STORAGE_KEY) {
        if (event.newValue === null) {
          authModel.logout();
        } else {
          authModel.syncTokenFromStorage(event.newValue);
        }
      }
    };

    window.addEventListener("storage", handleStorage);

    if (!SESSION_TAB_LOCK.started) {
      SESSION_TAB_LOCK.started = true;

      if (!navigator.locks) {
        setStatus(SessionTabStatus.unsupported);
      } else {
        const holdLock = () => new Promise<void>(() => {});
        const activate = () => {
          setStatus(SessionTabStatus.active);
          return holdLock();
        };

        void navigator.locks
          .request(SESSION_TAB_LOCK.name, { mode: "exclusive", ifAvailable: true }, (lock) => {
            if (lock) {
              return activate();
            }

            setStatus(SessionTabStatus.blocked);
            return navigator.locks.request(SESSION_TAB_LOCK.name, { mode: "exclusive" }, activate);
          })
          .catch((error: unknown) => {
            console.error("Could not acquire the single-tab session lock", error);
            setStatus(SessionTabStatus.unsupported);
          });
      }
    }

    return () => {
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  if (status === SessionTabStatus.checking) {
    return (
      <Center mih="100vh">
        <Loader size="sm" />
      </Center>
    );
  }

  if (status === SessionTabStatus.blocked) {
    return (
      <Center mih="100vh" p="md">
        <Stack align="center" ta="center" maw={480}>
          <Title order={3} c="var(--color-ink)">
            החשבון פתוח בכרטיסייה אחרת
          </Title>
          <Text c="var(--color-muted)" role="status">
            סגרו את הכרטיסייה הפעילה כדי להמשיך כאן.
          </Text>
          <Loader size="sm" />
        </Stack>
      </Center>
    );
  }

  if (status === SessionTabStatus.unsupported) {
    return (
      <Center mih="100vh" p="md">
        <Alert color="red" title="לא ניתן לאמת הפעלה בכרטיסייה אחת">
          הדפדפן אינו תומך בתכונה הנדרשת. נסו דפדפן עדכני יותר.
        </Alert>
      </Center>
    );
  }

  return children;
};

export default SessionTabGuard;
