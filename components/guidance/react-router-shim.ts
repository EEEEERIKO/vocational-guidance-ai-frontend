"use client";

import { useRouter } from "next/navigation";

type NavigateTo = string | number;

export function useNavigate() {
  const router = useRouter();

  return (to: NavigateTo) => {
    if (typeof to === "number") {
      if (to < 0) {
        router.back();
      }
      return;
    }

    const isPublicRoute = to === "/login" || to.startsWith("/login?") || to.startsWith("/how-it-works") || to.startsWith("/testimonials");
    const normalized = isPublicRoute ? to : to === "/" ? "/platform" : `/platform${to}`;
    router.push(normalized);
  };
}
