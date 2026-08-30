import { Button } from "@/components/ui/Button";

type CatalinaGeruQuickJumpProps = {
  designHref?: string;
  liveSiteHref: string;
};

export function CatalinaGeruQuickJump({
  designHref = "#design",
  liveSiteHref,
}: CatalinaGeruQuickJumpProps) {
  return (
    <section className="bg-white py-12 lg:py-7">
      <div className="mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <div className="mx-auto flex max-w-md flex-col items-center gap-7 lg:max-w-sm lg:gap-7">
          <p className="text-center text-xl font-medium text-gray-700">
            If you want to skip the lengthy process and go straight to the juicy part, then...
          </p>

          <div className="flex w-full flex-col items-center gap-1">
            <Button variant="primary" href={designHref} className="w-full">
              Jump to Design
            </Button>

            <p className="py-1 text-center text-xs font-light text-gray-500">OR</p>

            <Button
              variant="secondary"
              href={liveSiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white">
              Check out the live website 🎉
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
