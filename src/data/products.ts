import { images } from "@/data/images";
export const categories = [
  "차량차단기",
  "차량번호인식기",
  "출입통제·발권장비",
  "주차관리 소프트웨어",
  "CCTV/LED",
  "주변기기",
] as const;
export type Product = {
  id: string;
  slug: string;
  category: (typeof categories)[number];
  name: string;
  subtitle: string;
  description: string;
  features: string[];
  specifications: { label: string; value: string }[];
  images: { src: string; thumbnail?: string; alt: string }[];
  applicationEnvironments?: string[];
  status: "example" | "verified";
};
const profiles = [
  {
    slug: "barrier",
    subtitle: "차량 출입 제어",
    description:
      "진입 권한에 따라 차단봉을 열고 차량이 지나간 뒤 차로를 닫습니다.",
    features: ["차로 폭과 차단봉 길이", "차량 감지 위치와 닫힘 시점"],
    applicationEnvironments: ["아파트 정문", "업무시설 출구"],
  },
  {
    slug: "lpr",
    subtitle: "번호판 영상 인식",
    description:
      "차량이 접근할 때 번호판을 촬영해 등록 차량 목록과 대조하는 장비입니다.",
    features: ["카메라 각도와 촬영 거리", "역광과 야간 조명"],
    applicationEnvironments: ["지하주차장 램프", "방문 차량 진입로"],
  },
  {
    slug: "access",
    subtitle: "주차권 발급과 출입 인증",
    description:
      "운전자가 차 안에서 주차권을 받거나 출입 권한을 인증하는 단말기입니다.",
    features: ["운전석과 조작부 높이", "발권과 카드 인증 방식"],
    applicationEnvironments: ["상업시설 입구", "병원 주차장"],
  },
  {
    slug: "software",
    subtitle: "입출차 현황과 운영 이력",
    description:
      "차로별 출입 기록과 현장 영상을 함께 살펴보고 등록 차량을 관리하는 운영 도구입니다.",
    features: ["운영자별 조회 권한", "차량 정보 보관 기준"],
    applicationEnvironments: ["통합관제센터", "주차 관리실"],
  },
  {
    slug: "cctv-led",
    subtitle: "영상 확인과 주차 유도",
    description:
      "카메라로 차로 상황을 살피고 표시기로 운전자에게 진행 방향을 안내합니다.",
    features: ["사각지대와 카메라 위치", "분기점에서의 안내판 가시거리"],
    applicationEnvironments: ["지하주차장 분기점", "건물 외곽"],
  },
  {
    slug: "accessories",
    subtitle: "차량 감지와 현장 통화",
    description:
      "차량 감지 신호를 전달하거나 출입구에서 관리실로 통화를 연결하는 보조 장비입니다.",
    features: ["제어반 신호 규격", "통화 위치와 배선 경로"],
    applicationEnvironments: ["무인 출입구", "차로 제어반"],
  },
] as const;
export const products: Product[] = profiles.map((p, i) => ({
  ...p,
  id: p.slug,
  name: categories[i],
  category: categories[i],
  features: [...p.features],
  applicationEnvironments: [...p.applicationEnvironments],
  specifications: [],
  images: images.products[p.slug],
  status: "example",
}));
