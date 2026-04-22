"use client";

import { Loader2, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactForm({ service }: { service?: string }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
      service: service || String(formData.get("service") || "General inquiry")
    };

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      setState("error");
      setMessage(data.error || "Something went wrong. Please try again.");
      return;
    }

    setState("success");
    setMessage("Thanks. Your project brief has been received and we will reply soon.");
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={onSubmit} className="glass grid gap-4 rounded-lg p-5 sm:p-6">
      <div className="grid gap-2">
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <Input id="name" name="name" placeholder="Your name" autoComplete="name" required />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <Input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
      </div>
      {!service ? (
        <div className="grid gap-2">
          <label htmlFor="service" className="text-sm font-medium">
            Project type
          </label>
          <Input id="service" name="service" placeholder="SaaS, mobile app, website, UI/UX" />
        </div>
      ) : null}
      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us what you are building, your timeline, and the outcome you need."
          required
        />
      </div>
      <Button type="submit" size="lg" disabled={state === "loading"}>
        {state === "loading" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        Send Project Brief
      </Button>
      {message ? (
        <p className={state === "success" ? "text-sm text-green-600" : "text-sm text-red-600"}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
