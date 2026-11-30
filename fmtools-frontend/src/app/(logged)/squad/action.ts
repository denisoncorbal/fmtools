"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const squadApiPath =
  process.env.NEXT_PUBLIC_BACKEND_COMPLETE_BASE_URL! +
  process.env.NEXT_PUBLIC_BACKEND_API_SQUAD_PATH!;

export default async function createSquad(data: FormData) {
  const ck = await cookies();
  const res = await fetch(`${squadApiPath}`, {
    method: "POST",
    body: JSON.stringify({
      name: data.get("name")?.toString(),
      teamId: data.get("team")?.toString(),
    }),
    credentials: "include",
    headers: {
      Cookie: ck.toString(),
    },
  });

  if (res.status == 200) {
    redirect("/squad");
  }
}
