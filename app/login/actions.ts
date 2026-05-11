"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn as authSignIn } from "@/auth";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  try {
    await authSignIn("credentials", {
      email,
      password,
      redirectTo: "/"
    });
  } catch (error) {
    if (error instanceof AuthError) {
      redirect("/login?error=credenciais");
    }

    throw error;
  }
}
