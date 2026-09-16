"use client";

import { useState } from "react";
import { ContactForm } from "@/components/ui/ContactForm";
import { ContactSuccess } from "@/components/ui/ContactSuccess";

const contactLinkClass = "font-black text-accent-1000 underline";

export function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <section id="contact" className="bg-accent-50 py-12 lg:py-16">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-3xl lg:px-10">
        {isSuccess ? (
          <ContactSuccess />
        ) : (
          <div className="rounded-2xl bg-white px-5 py-8 shadow-case-study-card lg:px-12 lg:py-14">
            <div className="flex flex-col gap-5">
              <h2 className="text-[28px] font-bold text-gray-1000 lg:text-4xl">
                How can I help you?
              </h2>

              <div className="text-lg font-medium text-gray-500">
                <p className="hidden lg:block">
                  I&apos;m more than happy to chat. Message me on{" "}
                  <a
                    href="https://www.linkedin.com/in/aida-stan-2p0/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactLinkClass}
                  >
                    LinkedIn
                  </a>
                  , email me at{" "}
                  <a href="mailto:stan.aida97@gmail.com" className={contactLinkClass}>
                    stan.aida97@gmail.com
                  </a>{" "}
                  or contact me using the form below:
                </p>

                <div className="flex flex-col gap-2 lg:hidden">
                  <p>I&apos;m more than happy to chat</p>
                  <ul className="list-disc pl-6">
                    <li className="mb-2">
                      message me on{" "}
                      <a
                        href="https://www.linkedin.com/in/aida-stan-2p0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={contactLinkClass}
                      >
                        LinkedIn
                      </a>
                    </li>
                    <li className="mb-2">
                      email at{" "}
                      <a href="mailto:stan.aida97@gmail.com" className={contactLinkClass}>
                        stan.aida97@gmail.com
                      </a>
                    </li>
                    <li>or contact me using the form below:</li>
                  </ul>
                </div>
              </div>

              <ContactForm onSuccess={() => setIsSuccess(true)} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
