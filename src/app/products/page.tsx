import type { Metadata } from "next";
import ProductCatalog from "@/components/ProductCatalog";
import { PageIntro, Notice, CTA } from "@/components/ui";
export const metadata: Metadata = { title: "제품안내" };
export default function Products() {
  return (
    <>
      <PageIntro
        en="PRODUCTS"
        title="제품안내"
        description="설치 환경과 운영 목적에 따른 제품 분류를 확인하세요."
      />
      <div className="container section">
        <Notice>
          AI로 제작한 제품군별 예시입니다. 실제 공급 모델의 외관과 구성은 달라질
          수 있습니다.
        </Notice>
        <ProductCatalog />
      </div>
      <CTA />
    </>
  );
}
