import Image from "next/image";
import { ImageLightboxGallery } from "@/components/ui/ImageLightboxGallery";

const containerClassName = "mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10";

const decisions = [
  {
    title: "Nav Menu",
    notes: [
      "Clear grouping",
      "Intuitive icons",
      "Quick search functionality",
      "Collapsible left menu for optimizing screen space",
    ],
    image: {
      src: "/images/horison/design-decisions-up-close/screenshot_nav-menu.png",
      fullSrc:
        "/images/horison/design-decisions-up-close/full/screenshot_nav-menu.png",
      alt: "Horison workspace nav menu with a collapsible icon rail, search, and Command Center links",
      width: 846,
      height: 776,
      fullWidth: 1692,
      fullHeight: 1552,
      sizes: "(max-width: 1023px) calc(100vw - 2.5rem), 466px",
    },
  },
  {
    title: "Tasks",
    notes: [
      "Color coded cards for clear overview of tasks",
      "Highlighted task ID and linked it to the external product page",
      "Designed tasks with real workflow in mind, allowing for pausing mid-task",
      "Clear CTA",
    ],
    image: {
      src: "/images/horison/design-decisions-up-close/screenshot_tasks.png",
      fullSrc:
        "/images/horison/design-decisions-up-close/full/screenshot_tasks.png",
      alt: "Horison task cards for resuming drafts, with color coding, task IDs, and Resume CTAs",
      width: 1028,
      height: 776,
      fullWidth: 2056,
      fullHeight: 1552,
      sizes: "(max-width: 1023px) calc(100vw - 2.5rem), 566px",
    },
  },
  {
    title: "Client Details",
    notes: [
      "Easy to maintain as details change",
      "Same easy to scan structure for every client",
      "Changes no longer need to be repeated across duplicated sheets",
      "Highlighted external links",
      "Extra detail stays out of the way",
    ],
    image: {
      src: "/images/horison/design-decisions-up-close/screenshot_client-details.png",
      fullSrc:
        "/images/horison/design-decisions-up-close/full/screenshot_client-details.png",
      alt: "Horison client details panel with scannable fields, external link buttons, and collapsible extra detail",
      width: 696,
      height: 1040,
      fullWidth: 1392,
      fullHeight: 2080,
      sizes: "(max-width: 1023px) calc(100vw - 2.5rem), 371px",
    },
  },
  {
    title: "Sub Menus",
    notes: [
      "Everyone managed in one place",
      "Quick lookup (search field) to avoid scrolling through a growing directory",
      "Separate views for employees and clients",
      "Customizable columns for complex data",
      "Role and ownership at a glance",
    ],
    image: {
      src: "/images/horison/design-decisions-up-close/screenshot_sub-menus.png",
      fullSrc:
        "/images/horison/design-decisions-up-close/full/screenshot_sub-menus.png",
      alt: "Horison users directory with tabs, search, role badges, and row actions",
      width: 1240,
      height: 1040,
      fullWidth: 2480,
      fullHeight: 2080,
      sizes: "(max-width: 1023px) calc(100vw - 2.5rem), 661px",
    },
  },
] as const;

const [navMenu, tasks, clientDetails, subMenus] = decisions;

const rows = [
  {
    items: [navMenu, tasks],
    className:
      "grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,846fr)_minmax(0,1028fr)] lg:items-start lg:gap-10",
  },
  {
    items: [clientDetails, subMenus],
    className:
      "grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,696fr)_minmax(0,1240fr)] lg:items-start lg:gap-10",
  },
] as const;

type Decision = (typeof decisions)[number];

function DecisionCard({ decision }: { decision: Decision }) {
  return (
    <article className="flex min-w-0 flex-col gap-3">
      <h3 className="text-2xl font-bold text-accent-1000 lg:text-gray-800">
        {decision.title}
      </h3>
      <div className="flex flex-col gap-5">
        <a
          href={decision.image.fullSrc}
          data-pswp-width={decision.image.fullWidth}
          data-pswp-height={decision.image.fullHeight}
          aria-label={`View ${decision.image.alt}`}
          className="block overflow-hidden rounded-2xl shadow-[0_1px_4px_rgba(12,12,13,0.1),0_1px_4px_rgba(12,12,13,0.05)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-1000"
        >
          <Image
            src={decision.image.src}
            alt={decision.image.alt}
            width={decision.image.width}
            height={decision.image.height}
            sizes={decision.image.sizes}
            className="h-auto w-full"
          />
        </a>
        <ul className="flex flex-col gap-3">
          {decision.notes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2 text-lg text-gray-800"
            >
              <span
                className="flex h-[1lh] shrink-0 items-center"
                aria-hidden
              >
                <span className="size-2 rounded-full bg-accent-800" />
              </span>
              {note}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function HorisonMarketingDesignDecisionsUpClose() {
  return (
    <section className="overflow-visible bg-white">
      <div className="flex w-full items-center gap-3 rounded-r-2xl bg-accent-50 px-5 py-5 lg:w-fit lg:py-6 lg:pr-12 lg:pl-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/horison/ui-libraries-and-frameworks/2-row-title-detail_icon.svg"
          alt=""
          width={36}
          height={74}
          aria-hidden
          className="block h-18 w-9 shrink-0 lg:hidden"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/horison/ui-libraries-and-frameworks/title-detail_icon.svg"
          alt=""
          width={36}
          height={67}
          aria-hidden
          className="hidden h-16.25 w-9 shrink-0 lg:block"
        />
        <h2 className="text-3xl font-bold text-gray-1000 lg:text-4xl">
          Design decisions up close
        </h2>
      </div>

      <div className={`${containerClassName} overflow-visible pt-8 lg:pt-12`}>
        <ImageLightboxGallery galleryId="horison-marketing-design-decisions-up-close">
          <div className="flex flex-col gap-16">
            {rows.map((row) => (
              <div key={row.items[0].title} className={row.className}>
                {row.items.map((decision) => (
                  <DecisionCard key={decision.title} decision={decision} />
                ))}
              </div>
            ))}
          </div>
        </ImageLightboxGallery>
      </div>
    </section>
  );
}
