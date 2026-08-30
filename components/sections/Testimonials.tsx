import { Testimonial } from "@/components/ui/Testimonial";

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-bold text-accent-600">{children}</span>;
}

const testimonials = [
  {
    name: "Nicole",
    title: "Operations Director",
    avatarSrc: "/images/testimonials/nicole.jpg",
    quote: (
      <p>
        &ldquo;Thank you again for all the hard work on this - it really shows. We&apos;re especially
        impressed with the assets you created. You clearly put a lot of thought into both the{" "}
        <Highlight>design and usability</Highlight>
        {" "}
        side of things, and we&apos;re excited to keep building together.&rdquo;
      </p>
    ),
  },
  {
    name: "Bianca",
    title: "Chief Creative Officer",
    avatarSrc: "/images/testimonials/bianca.jpg",
    quote: (
      <p>
        &ldquo;Aida brought a level of <Highlight>thoughtfulness</Highlight>
        {" "}
        to our product that we hadn&apos;t had before. She took the time to really{" "}
        <Highlight>understand</Highlight>
        {" "}
        what we were building and who we were building it for, and that showed in everything she
        delivered. Her recommendations were <Highlight>grounded in real user needs</Highlight>
        {" "}
        and made immediate sense to our team. She&apos;s the kind of designer who makes the work
        better without making the process harder.&rdquo;
      </p>
    ),
  },
  {
    name: "Claudia",
    title: "Brand Founder",
    avatarSrc: "/images/testimonials/claudia.jpg",
    quote: (
      <>
        <p className="mb-[18px]">
          &ldquo;Working with Aida brought <Highlight>structure</Highlight>
          {" "}
          and <Highlight>confidence</Highlight>
          {" "}
          to the process. She helped us make informed decisions, understood our business goals, and
          translated them into a clear and intuitive shopping journey.{" "}
        </p>
        <p>
          The collaboration felt truly supportive and <Highlight>collaborative</Highlight>, and the
          final result reflects a premium shopping experience aligned with SAKRA&apos;s vision. I would
          highly recommend Aida to any brand looking not just for design, but for clarity, strategic
          guidance, and a strong collaborative partner.&rdquo;
        </p>
      </>
    ),
  },
] as const;

export function Testimonials() {
  return (
    <section className="section-noise relative bg-gray-1000 py-12 lg:py-30">
      <div className="relative z-10 mx-auto w-full max-w-xl px-5 lg:max-w-3xl lg:px-10">
        <div className="flex flex-col gap-6 lg:gap-12">
          <h2 className="text-center text-4xl font-bold text-gray-50">Testimonials</h2>

          <div className="flex flex-col gap-14">
            {testimonials.map((testimonial) => (
              <Testimonial key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
