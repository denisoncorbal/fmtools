"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const apiSquadPath =
  process.env.NEXT_PUBLIC_BACKEND_COMPLETE_BASE_URL! +
  process.env.NEXT_PUBLIC_BACKEND_API_SQUAD_PATH!;

export default async function createFormation(data: FormData) {
  const ck = await cookies();
  const res = await fetch(`${apiSquadPath}`, {
    method: "POST",
    body: JSON.stringify({
      name: data.get("name")?.toString(),
      teamId: data.get("team")?.toString(),
    }),
    headers: {
      "Content-Type": "application/json",
      Cookie: ck.toString(),
    },
    credentials: "include",
  });

  if (res.status == 200) {
    redirect("/squad");
  }
}
