import "server-only";

import { User } from "@/types/user";
import { cookies } from "next/headers";

const meApiPath =
  process.env.NEXT_PUBLIC_BACKEND_COMPLETE_BASE_URL! +
  process.env.NEXT_PUBLIC_BACKEND_API_AUTH_ME_PATH!;

export async function getLoggedUser(): Promise<User | null> {
  const ck = await cookies();
  const res = await fetch(`${meApiPath}`, {
    credentials: "include",
    headers: {
      Cookie: ck.toString(),
    },
  });

  if (res.status != 200) {
    return null;
  }

  const user = await res.json();

  if (!user) {
    return null;
  }

  return {
    name: user.name,
    email: user.email,
    roles: user.roles,
  };
}
