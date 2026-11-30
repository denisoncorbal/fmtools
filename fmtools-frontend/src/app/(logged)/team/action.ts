"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const teamApiPath =
  process.env.NEXT_PUBLIC_BACKEND_COMPLETE_BASE_URL! +
  process.env.NEXT_PUBLIC_BACKEND_API_TEAM_PATH!;

export default async function createTeam(prevState: unknown, data: FormData) {
  const ck = await cookies();
  const res = await fetch(`${teamApiPath}`, {
    method: "POST",
    body: JSON.stringify({ name: data.get("name")?.toString() }),
    headers: {
      "Content-Type": "application/json",
      Cookie: ck.toString(),
    },
    credentials: "include",
  });

  if (res.status == 500) {
    return { message: "Server is not working. Try again later" };
  }

  if (res.status == 200) {
    redirect("/team");
  }

  return { message: "Could not create the Team. Try again later" };
}
