import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";
import { cn } from "@/lib/utils";

const problemImages = {
  problem1: {
    src: "/images/catalina-geru/problem/problem-1.png",
    fullSrc: "/images/catalina-geru/problem/full/problem-1.png",
    alt: "Catalina Geru old website product grid showing inconsistent branding",
    width: 749,
    height: 654,
    fullWidth: 1497,
    fullHeight: 1308,
  },
  problem2: {
    src: "/images/catalina-geru/problem/problem-2.png",
    fullSrc: "/images/catalina-geru/problem/full/problem-2.png",
    alt: "Catalina Geru old website homepage with unclear user journey",
    width: 749,
    height: 654,
    fullWidth: 1497,
    fullHeight: 1308,
  },
  problem3: {
    src: "/images/catalina-geru/problem/problem-3.png",
    fullSrc: "/images/catalina-geru/problem/full/problem-3.png",
    alt: "Catalina Geru old website about page lacking trust markers",
    width: 749,
    height: 654,
    fullWidth: 1497,
    fullHeight: 1308,
  },
} as const;

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const textColumnClassName = "flex flex-col gap-5 lg:min-w-0 lg:flex-[581]";

const lightboxLinkClassName =
  "mx-auto block w-full max-w-[350px] shrink-0 overflow-hidden rounded-lg transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000 lg:mx-0 lg:max-w-none lg:min-w-0 lg:flex-[491]";

type ProblemImageProps = {
  image: (typeof problemImages)[keyof typeof problemImages];
};

function ProblemImage({ image }: ProblemImageProps) {
  return (
    <a
      href={image.fullSrc}
      data-pswp-width={image.fullWidth}
      data-pswp-height={image.fullHeight}
      aria-label={`View ${image.alt}`}
      className={lightboxLinkClassName}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 1023px) 350px, 44vw"
        className="h-auto w-full"
      />
    </a>
  );
}

type ProblemBlockProps = {
  label: string;
  title: string;
  reverseOnDesktop?: boolean;
  image: (typeof problemImages)[keyof typeof problemImages];
  children: React.ReactNode;
};

function ProblemBlock({ label, title, reverseOnDesktop = false, image, children }: ProblemBlockProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-12",
        reverseOnDesktop && "lg:flex-row-reverse",
      )}>
      <div className={textColumnClassName}>
        <div className="flex flex-col gap-2">
          <p className="text-base font-medium text-accent-900">{label}</p>
          <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        </div>
        <div className="flex flex-col gap-3 text-lg text-gray-700">{children}</div>
      </div>

      <ProblemImage image={image} />
    </div>
  );
}

export function CatalinaGeruProblem() {
  return (
    <section className="overflow-visible bg-white pb-16 lg:pb-20">
      <div className="overflow-visible bg-accent-50 py-6 lg:py-10">
        <div className={cn("relative overflow-visible", containerClassName)}>
          <h2 className="text-4xl font-bold text-gray-1000">Problem</h2>
          <Image
            src="/images/catalina-geru/problem/problem-arrow.png"
            alt=""
            width={271}
            height={169}
            className="pointer-events-none absolute top-4 left-48 hidden w-[178px] max-w-none lg:block"
            aria-hidden
          />
        </div>
      </div>

      <div className={cn("flex flex-col gap-16 pt-8 lg:gap-16 lg:pt-12", containerClassName)}>
        <div className="mx-auto flex max-w-xl flex-col gap-3 text-lg text-gray-700">
          <p>
            At jewelry fairs, the brand stood out immediately. Their booth felt like a Lord of the Rings-approved setup:
            rich in detail, intentional, and visually distinct from everything around it. The quality of the work and
            the interaction with Catalina, the brand owner, created instant trust and emotional engagement with
            customers.
          </p>
          <p>
            However, <span className="font-bold">that experience didn&apos;t translate online</span>.
          </p>
          <p>
            After scanning their QR code, I landed on a{" "}
            <span className="font-bold">website that felt disconnected</span> from the brand —{" "}
            <span className="font-bold">generic</span>, <span className="font-bold">outdated</span>, and{" "}
            <span className="font-bold">lacking craftsmanship &amp; credibility</span>. The gap between the offline
            &amp; online experience created friction and doubt, which became the starting point for our collaboration.
          </p>
        </div>

        <ImageLightboxGallery galleryId="catalina-geru-problem">
          <div className="flex flex-col gap-14">
            <ProblemBlock
              label="PROBLEM 1"
              title="Brand inconsistency & unclear USP"
              reverseOnDesktop
              image={problemImages.problem1}>
              <p>The website failed to communicate a clear value proposition.</p>
              <p>
                The visual design and copywriting were inconsistent and disconnected from the brand&apos;s identity,
                creating a generic experience that didn&apos;t reflect the craftsmanship or uniqueness of the products.
              </p>
              <p>The rich, immersive offline experience simply didn&apos;t translate online.</p>
            </ProblemBlock>

            <ProblemBlock
              label="PROBLEM 2"
              title="No defined journey & no relevancy"
              image={problemImages.problem2}>
              <p>
                The user journey itself was unclear and unfocused. There was no structured path for high-intent users,
                particularly those interested in wedding rings. Also, product discovery felt random rather than guided.
              </p>
              <p>
                Combined with friction in the cart and checkout flow, plus search &amp; filter features that did not
                work, this led to confusion, frustration, and ultimately low conversion rates.
              </p>
            </ProblemBlock>

            <ProblemBlock
              label="PROBLEM 3"
              title="Lack of trust markers & social proof"
              reverseOnDesktop
              image={problemImages.problem3}>
              <p>
                The website lacked fundamental trust and credibility signals. For first-time visitors (especially those
                coming from ads) there was no social proof, no reassurance, and no clear indication that the brand was
                legitimate.
              </p>
              <p>
                Without the in-person experience of a handmade fair, users had no reason to trust the business, leading
                to hesitation and early drop-off.
              </p>
            </ProblemBlock>
          </div>
        </ImageLightboxGallery>

        <div className="flex flex-col gap-5">
          <h3 className="text-[28px] font-bold text-gray-1000">Defining the problem</h3>
          <div className="flex gap-1 rounded-2xl bg-accent-800 px-5 py-9 lg:px-9">
            <span
              className="shrink-0 self-start font-bold text-[64px] leading-none text-accent-200 relative -top-3"
              aria-hidden>
              &ldquo;
            </span>
            <p className="text-xl font-medium text-white lg:text-[28px]">
              How might we translate the brand&apos;s in-person experience into a trustworthy and seamless online
              journey that drives <span className="font-bold text-accent-200">confident purchases</span>?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
