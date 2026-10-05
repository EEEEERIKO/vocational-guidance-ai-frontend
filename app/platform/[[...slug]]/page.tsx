"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { GuidanceApp } from "@/components/guidance/GuidanceApp";
import { authService } from "@/lib/auth/authService";

export default function PlatformPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ slug?: string[] }>();
  const slug = params.slug?.join("/") ?? "";
  const [authResolved, setAuthResolved] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const loggedIn = authService.isAuthenticated();
    setAuthed(loggedIn);
    setAuthResolved(true);

    if (!loggedIn) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!slug) {
      router.replace("/platform/dashboard");
    }
  }, [pathname, router, slug]);

  if (!authResolved || !authed) {
    return null;
  }

  return <GuidanceApp slug={params.slug} />;
}
