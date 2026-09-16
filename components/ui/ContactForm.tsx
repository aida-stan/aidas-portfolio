"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { AlertCircle } from "@/components/ui/icons/AlertCircle";
import { ArrowRight } from "@/components/ui/icons/ArrowRight";
import { cn } from "@/lib/utils";

const fieldClass = "w-full rounded-lg bg-gray-100 px-5 py-3 text-lg text-gray-1000 placeholder:text-gray-500";

const ERROR_SCROLL_BOTTOM_OFFSET = 50;

function scrollFormBottomIntoView(form: HTMLElement) {
  const overflow = form.getBoundingClientRect().bottom - (window.innerHeight - ERROR_SCROLL_BOTTOM_OFFSET);
  if (overflow <= 0) return;

  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  window.scrollBy({ top: overflow, behavior });
}

type SubmitState = "idle" | "loading" | "error";

type ContactFormProps = {
  onSuccess: () => void;
};

export function ContactForm({ onSuccess }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  useEffect(() => {
    if (submitState !== "error") return;
    const form = formRef.current;
    if (!form) return;

    const frame = requestAnimationFrame(() => {
      scrollFormBottomIntoView(form);
    });

    return () => cancelAnimationFrame(frame);
  }, [submitState]);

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
        onSuccess();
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
      ref={formRef}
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

      <div className="relative flex flex-col gap-5">
        <Button
          type="submit"
          variant="primary"
          disabled={isLoading}
          icon={<ArrowRight className="size-4 shrink-0" />}>
          {isLoading ? "Sending…" : "Send message"}
        </Button>

        {submitState === "error" && (
          <div
            className="flex items-center gap-4 overflow-hidden rounded-lg border border-error-80 bg-error-90 px-7 py-5"
            role="alert">
            <AlertCircle className="size-10 shrink-0" />
            <p className="text-base text-error-10">Something weird happened. Please try again.</p>
          </div>
        )}

        <div
          className="pointer-events-none absolute top-[-44px] left-[calc(100%-35px)] hidden w-[183px] lg:block"
          aria-hidden>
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
    </form>
  );
}
