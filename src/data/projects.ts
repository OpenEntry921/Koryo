import { images } from "@/data/images";
export type Project = {
  id: string;
  slug: string;
  name: string;
  location: string;
  solutions: string[];
  images: { src: string; thumbnail?: string; alt: string }[];
  description: string;
  status: "example" | "approved";
};
const environments = [
  {
    slug: "apartment",
    name: "대단지 아파트",
    description:
      "입주 차량과 방문 차량의 등록 절차를 나누고 정문에서 출입 권한을 확인합니다.",
    solutions: ["차량번호 인식", "방문차량 예약"],
  },
  {
    slug: "office",
    name: "오피스 빌딩",
    description:
      "출근 시간대의 대기 행렬을 고려해 입차와 출차 동선을 분리합니다.",
    solutions: ["차량차단기", "주차관리"],
  },
  {
    slug: "shopping-mall",
    name: "복합쇼핑몰",
    description:
      "지하층 진입 전과 차로 분기점에서 주차 가능한 방향을 안내합니다.",
    solutions: ["LED 안내", "영상관제"],
  },
  {
    slug: "hospital",
    name: "병원·의료시설",
    description:
      "승하차 구역과 일반 주차 동선을 구분하고 혼잡 구간을 살핍니다.",
    solutions: ["영상관제", "차량 유도"],
  },
  {
    slug: "public-facility",
    name: "공영주차장",
    description:
      "야외 출입구의 조도 변화와 방문 차량의 주차권 발급 절차를 검토합니다.",
    solutions: ["번호인식", "발권장비"],
  },
  {
    slug: "logistics",
    name: "물류센터",
    description:
      "대형 차량의 회전 반경과 하역장 대기 공간을 고려해 출입 지점을 정합니다.",
    solutions: ["출입통제", "CCTV"],
  },
  {
    slug: "hotel",
    name: "호텔·상업시설",
    description:
      "현관 회차 차량과 장기 주차 차량이 갈라지는 지점에 안내판을 배치합니다.",
    solutions: ["방문차량 등록", "LED 안내"],
  },
  {
    slug: "control-center",
    name: "통합관제실",
    description:
      "차로별 영상과 장비 상태를 함께 살펴 예외 상황이 발생한 위치를 찾습니다.",
    solutions: ["통합관리 소프트웨어", "영상관제"],
  },
] as const;
export const projects: Project[] = environments.map((p) => ({
  ...p,
  id: p.slug,
  solutions: [...p.solutions],
  location: "",
  images: images.projects[p.slug],
  status: "example",
}));
