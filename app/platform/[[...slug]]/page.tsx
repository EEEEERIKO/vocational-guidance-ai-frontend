"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { GuidanceApp } from "@/components/guidance/GuidanceApp";
import { authService } from "@/lib/auth/authService";
import { getCurrentUser } from "@/lib/auth/authApi";
import { clearSession } from "@/lib/auth/sessionAuth";

export default function PlatformPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug?.join("/") ?? "";
  const [authResolved, setAuthResolved] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const validateSession = async () => {
      const token = authService.getToken();
      if (!token) {
        if (!cancelled) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }

      const user = await getCurrentUser(token);
      if (cancelled) return;
      if (user === null) {
        clearSession();
        router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        return;
      }

      setAuthed(true);
      setAuthResolved(true);
      if (!slug) router.replace("/platform/dashboard");
    };

    void validateSession();
    return () => { cancelled = true; };
  }, [pathname, router, slug]);

  if (!authResolved || !authed) {
    return null;
  }

  return <GuidanceApp slug={params.slug} />;
}
