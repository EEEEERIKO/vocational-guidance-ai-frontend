"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { GuidanceApp } from "@/components/guidance/GuidanceApp";
import { clearSession, getStoredSession, isAuthenticated, setSession } from "@/lib/auth/sessionAuth";
import { getCurrentUser } from "@/lib/auth/authApi";

export default function PlatformPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ slug?: string[] }>();
  const [authResolved, setAuthResolved] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const resolveAuth = async () => {
      const storedSession = getStoredSession();

      if (!storedSession?.accessToken || !isAuthenticated()) {
        clearSession();
        setAuthed(false);
        setAuthResolved(true);
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }

      const currentUser = await getCurrentUser(storedSession.accessToken);

      if (currentUser) {
        setSession({ ...storedSession, user: currentUser });
      }

      setAuthed(true);
      setAuthResolved(true);
    };

    resolveAuth();
  }, [pathname, router]);

  if (!authResolved || !authed) {
    return null;
  }

  return <GuidanceApp slug={params.slug} />;
}
