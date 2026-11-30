"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const tactialStyleApiPath =
  process.env.NEXT_PUBLIC_BACKEND_COMPLETE_BASE_URL! +
  process.env.NEXT_PUBLIC_BACKEND_API_TACTICAL_STYLE_PATH!;

export default async function createTacticalStyle(data: FormData) {
  const ck = await cookies();
  const res = await fetch(`${tactialStyleApiPath}`, {
    method: "POST",
    body: JSON.stringify({
      name: data.get("name")?.toString(),
      tacticId: data.get("tactic"),
    }),
    headers: {
      "Content-Type": "application/json",
      Cookie: ck.toString(),
    },
    credentials: "include",
  });

  if (res.status == 200) {
    redirect("/tacticalStyle");
  }
}
