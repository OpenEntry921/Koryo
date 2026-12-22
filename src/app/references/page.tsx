import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/cards";
import { PageIntro, Notice, CTA } from "@/components/ui";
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
        <Notice>
          ‘적용 환경 예시’는 AI로 제작한 이미지이며 실제 납품·시공 실적이
          아닙니다.
        </Notice>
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
