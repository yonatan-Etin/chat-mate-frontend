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
  const [status, setStatus] = useState(SessionTabStatus.Checking);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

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

    window.addEventListener("storage", handleStorage, { signal });
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized, { signal });

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    if (!navigator.locks) {
      setStatus(SessionTabStatus.Unsupported);
      return;
    }

    setStatus(SessionTabStatus.Checking);

    const controller = new AbortController();
    const { signal } = controller;

    const state = { cancelled: false, release: () => {} };
    const activate = () => {
      if (state.cancelled) {
        return;
      }

      setStatus(SessionTabStatus.Active);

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

        setStatus(SessionTabStatus.Blocked);
        
        return navigator.locks.request(SESSION_TAB_LOCK.name, { signal }, activate);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        console.error("Could not acquire the single-tab session lock", error);
        setStatus(SessionTabStatus.Unsupported);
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

  if (status === SessionTabStatus.Checking) {
    return (
      <Center mih="100vh">
        <Loader size="sm" />
      </Center>
    );
  }

  if (status === SessionTabStatus.Blocked) {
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

  if (status === SessionTabStatus.Unsupported) {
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
