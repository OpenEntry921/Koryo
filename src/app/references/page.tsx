import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/cards";
import { PageIntro, CTA } from "@/components/ui";
export const metadata: Metadata = { title: "설치사례" };
export default function References() {
  return (
    <>
      <PageIntro
        en="REFERENCES"
        title="설치사례"
        description="시설별 차량 동선과 관제 시스템 구성을 살펴보세요."
      />
      <div className="container section">
        <div className="grid three">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
      <CTA />
    </>
  );
}
