import { Button } from "@/components/ui/Button";
import { Cottage } from "@/components/ui/icons/Cottage";
import { OpenInNew } from "@/components/ui/icons/OpenInNew";

const LINKEDIN_URL = "https://www.linkedin.com/in/aida-stan-2p0";
const EMAIL_URL = "mailto:stan.aida97@gmail.com";

export function NotFound() {
  return (
    <section className="relative flex flex-1 flex-col justify-center bg-gray-50 pb-8 pt-30 lg:pt-50">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="flex flex-col items-center gap-24 lg:gap-16">
          <div className="relative flex w-full flex-col items-center gap-7 lg:gap-5">
            <div className="relative">
              <p
                aria-hidden
                className="pointer-events-none bg-gradient-to-t from-gray-50/80 to-gray-250/80 bg-clip-text text-9xl leading-none font-black text-transparent select-none lg:bg-none lg:bg-clip-border lg:text-[20rem] lg:text-gray-100">
                404
              </p>
              <h1 className="absolute inset-x-0 bottom-0 z-10 text-center text-2xl font-bold text-gray-1000">
                Looks like you&apos;re lost...
              </h1>
            </div>
            <p className="relative z-10 text-center text-lg text-gray-600">
              We couldn&apos;t find the page you are looking for. Let us bring you home.
            </p>
            <div className="relative z-10 flex w-full flex-col items-center gap-2 lg:w-auto lg:flex-row lg:gap-5">
              <Button
                href="/"
                icon={<Cottage className="size-5" />}
                className="lg:w-auto lg:flex-none">
                Home Page
              </Button>
              <Button
                variant="secondary"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                icon={<OpenInNew className="size-5" />}
                className="lg:w-auto lg:flex-none">
                View LinkedIn
              </Button>
            </div>
          </div>

          <p className="relative z-10 text-center text-base font-light text-gray-800">
            If this is a broken link, you can let me know via{" "}
            <a
              href={EMAIL_URL}
              className="font-bold text-accent-1000 underline">
              email
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
