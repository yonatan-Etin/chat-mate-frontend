import { useEffect, useState, type ReactNode } from "react";
import { Alert, Center, Loader, Stack, Text, Title } from "@mantine/core";
import { observer } from "mobx-react-lite";
import { authModel } from "@/modules/auth/models/authModel";
import { AUTH_UNAUTHORIZED_EVENT, SESSION_TAB_LOCK, TOKEN_STORAGE_KEY } from "@/modules/auth/utils/const";
import { SessionTabStatus } from "@/modules/auth/types/authTypes";

interface AuthSessionGuardProps {
  children: ReactNode;
}

const AuthSessionGuard = observer(({ children }: AuthSessionGuardProps) => {
  const isAuthenticated = Boolean(authModel.token);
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
    
    const handleUnauthorized = () => {
      authModel.logout();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    if (!navigator.locks) {
      setStatus(SessionTabStatus.unsupported);
      return;
    }

    setStatus(SessionTabStatus.checking);

    const controller = new AbortController();
    const state = { cancelled: false, release: () => {} };
    const activate = () => {
      if (state.cancelled) {
        return;
      }

      setStatus(SessionTabStatus.active);
      return new Promise<void>((resolve) => {
        state.release = () => {
          resolve();
        };
      });
    };

    void navigator.locks
      .request(SESSION_TAB_LOCK.name, { ifAvailable: true }, (lock) => {
        if (lock) {
          return activate();
        }

        if (state.cancelled) {
          return;
        }

        setStatus(SessionTabStatus.blocked);
        return navigator.locks.request(SESSION_TAB_LOCK.name, { signal: controller.signal }, activate);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        console.error("Could not acquire the single-tab session lock", error);
        setStatus(SessionTabStatus.unsupported);
      });

    return () => {
      state.cancelled = true;
      controller.abort();
      state.release();
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <>{children}</>;
  }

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
});

export default AuthSessionGuard;
