"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { GuidanceApp } from "@/components/guidance/GuidanceApp";
import { isAuthenticated } from "@/lib/auth/fakeAuth";

export default function PlatformPage() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ slug?: string[] }>();
  const [authResolved, setAuthResolved] = useState(false);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    const loggedIn = isAuthenticated();
    setAuthed(loggedIn);
    setAuthResolved(true);

    if (!loggedIn) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [pathname, router]);

  if (!authResolved || !authed) {
    return null;
  }

  return <GuidanceApp slug={params.slug} />;
}
