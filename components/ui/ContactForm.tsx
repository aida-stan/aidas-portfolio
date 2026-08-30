"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { cn } from "@/lib/utils";

const fieldClass = "w-full rounded-lg bg-gray-100 px-5 py-3 text-lg text-gray-1000 placeholder:text-gray-500";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitState("loading");

    const formData = new FormData(form);
    formData.append("access_key", "ac5a9e2b-a7b0-4840-8a91-6aab327e47c9");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        form.reset();
        setSubmitState("success");
      } else {
        setSubmitState("error");
      }
    } catch {
      setSubmitState("error");
    }
  };

  const isLoading = submitState === "loading";

  return (
    <form
      className="flex w-full flex-col gap-4"
      onSubmit={onSubmit}>
      <div className="flex flex-col gap-[18px] lg:flex-row lg:gap-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          disabled={isLoading}
          className={fieldClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          disabled={isLoading}
          className={fieldClass}
        />
      </div>

      <textarea
        name="message"
        placeholder="Message"
        required
        rows={6}
        disabled={isLoading}
        className={cn(fieldClass, "min-h-40 resize-y")}
      />

      <div className="relative">
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          icon={<ArrowRight className="size-4 shrink-0" />}
          className="shadow-[0_4px_2px_rgba(0,0,0,0.25)]"
        >
          {isLoading ? "Sending…" : "Send message"}
        </Button>

        <div
          className="pointer-events-none absolute top-[-44px] left-[calc(100%-35px)] hidden w-[183px] lg:block"
          aria-hidden
        >
          <Image
            src="/images/contact/paper-plane.png"
            alt=""
            width={616}
            height={334}
            sizes="183px"
            quality={100}
            className="h-auto w-[183px]"
          />
        </div>
      </div>

      {submitState === "success" && (
        <p
          className="text-center text-lg text-gray-600"
          role="status">
          Thanks — your message was sent successfully.
        </p>
      )}
      {submitState === "error" && (
        <p
          className="text-center text-lg text-gray-600"
          role="alert">
          Something went wrong. Please try again or email me directly.
        </p>
      )}
    </form>
  );
}
