"use client";

import React from "react"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Check } from "lucide-react";

export function NotifyForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-3 rounded-full border border-primary/20 bg-primary/5 px-6 py-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
          <Check className="h-4 w-4 text-primary-foreground" />
        </div>
        <p className="text-sm font-medium text-primary">
          {"You're on the list! We'll notify you at launch."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-0">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="h-12 rounded-l-full rounded-r-none border-r-0 bg-card px-5 text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:border-primary"
      />
      <Button
        type="submit"
        className="h-12 rounded-l-none rounded-r-full px-6 gap-2"
      >
        Notify Me
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
