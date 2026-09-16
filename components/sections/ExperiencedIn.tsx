import { Tag } from "@/components/ui/Tag";
import { TiltChip } from "@/components/ui/TiltChip";

const skills = [
  "Interaction Design",
  "Conversion Optimisation",
  "User Testing",
  "AI-Assisted Design",
  "Information Architecture",
  "Product Thinking",
  "Responsive Design",
  "Design Systems",
  "UX Strategy",
  "User Research",
  "Market Research",
  "Customer Psychology",
  "Stakeholder management",
  "Cross-Functional Collaboration",
  "Developer Handoff",
  "UX/UI Design",
  "Data-Informed Design",
];

export function ExperiencedIn() {
  return (
    <section className="bg-gray-50 py-10 lg:pt-12 lg:pb-25">
      <div className="mx-auto w-full max-w-xl px-4 lg:max-w-3xl lg:px-10">
        <div className="flex flex-col items-center gap-8">
          <h2 className="text-center text-4xl font-bold text-gray-1000">I&apos;m experienced in</h2>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {skills.map((skill) => (
              <TiltChip key={skill}>
                <Tag className="inline-flex bg-white">{skill}</Tag>
              </TiltChip>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
