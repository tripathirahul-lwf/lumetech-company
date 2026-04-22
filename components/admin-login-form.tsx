"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdminLoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const result = await signIn("credentials", {
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || ""),
      redirect: false
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid admin credentials or missing admin environment variables.");
      return;
    }

    window.location.reload();
  }

  return (
    <form onSubmit={onSubmit} className="glass mx-auto grid max-w-md gap-4 rounded-lg p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Admin login</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Use the credentials from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
        </p>
      </div>
      <Input name="email" type="email" placeholder="admin@lumetech.info" required />
      <Input name="password" type="password" placeholder="Password" required />
      <Button type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </Button>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}
