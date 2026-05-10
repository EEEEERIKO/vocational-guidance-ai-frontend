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

    const normalized = to === "/" ? "/platform" : `/platform${to}`;
    router.push(normalized);
  };
}
