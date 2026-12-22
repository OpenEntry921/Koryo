# 주차관제 홈페이지 시각 개선

| 화면 | 변경 전 | 변경 후 |
|---|---|---|
| 데스크톱 | [기존 홈](previews/before-desktop.png) | [개선 홈](previews/home-desktop.png) |
| 모바일 | [기존 홈](previews/before-mobile.png) | [개선 홈](previews/home-mobile.png) |
| 제품 | 빈 이미지와 사양표 | [차량차단기 대표·상세·설치 환경](previews/products-desktop.webp) · [모바일](previews/products-mobile.webp) |
| 솔루션 | 설명과 흐름도 | [방문 차량 등록과 출입 장면](previews/solutions-desktop.webp) · [모바일](previews/solutions-mobile.webp) |
| 설치사례 | 등록 대기 템플릿 | [시설 유형별 예시](previews/references-desktop.webp) · [모바일](previews/references-mobile.webp) |
| 회사 | 텍스트 중심 사업 안내 | [회로와 제어반](previews/company-desktop.webp) · [모바일](previews/company-mobile.webp) |

기존 홈 캡처는 기본 브랜치 86af4a0에서 가져왔다. 개선 화면은 정적 출력물을 Chromium에서 촬영했다. 히어로의 왼쪽을 어둡게 처리하고 모바일에서는 사진 위쪽에 문구를 배치했다.

## 자산과 검증 범위

[파일별 출처 및 교체 목록](image-assets.md)에 AI 예시 41컷과 썸네일 24개를 기록했다. Unsplash 검색은 네트워크에서 차단되어 외부 사진을 사용하지 않았다. 기존 저장소의 제품 분류와 제안서 검토 요약, 시스템 구성도를 참고했다. 국내 현장의 실제 설계나 장비 호환성을 독립적으로 검증한 자료가 아니다. 화면과 구도 검토에서 뚜렷한 타사 상표는 발견하지 못했다. 운영 전 실제 모델, 고객 공개 동의, 사진 사용 권리, 회사 정보와 연락처를 검토해야 한다.

Node 24에서 npm ci, npm run lint, npm run build를 실행한다. npm start 후 별도 터미널에서 아래 명령으로 확인한다.

```sh
npm install --prefix work/test --no-package-lock playwright@1.66.1 @axe-core/playwright@4.14.1
node scripts/verify-browser.mjs
```

Chromium 경로는 CHROMIUM_PATH, 서버 주소는 TEST_BASE_URL로 지정할 수 있다. 이전 주소 /references/upcoming/도 검사한다. 전체 홈 캡처 전 지연 이미지를 디코딩한다. loadMs는 로컬 탐색 시작부터 load 이벤트 종료까지의 시간으로, 후속 지연 로딩과 실사용자 네트워크 시간은 반영하지 않는다.

## 최종 결과

- npm ci, 린트, TypeScript 및 정적 빌드 통과
- Chromium 27경로 × 1440·768·390·320px 총 108건 통과. 이미지 디코딩 오류, 가로 넘침, 런타임 오류 없음
- 데스크톱 axe 자동 검사 27경로 위반 없음. 실기기와 수동 접근성은 미검증
- 내부 링크 26개, 메뉴, 필터, FAQ, 제품별 갤러리, 연락처 노출 조건 통과
- 로컬 loadMs 중앙값 173.0ms. 홈 이미지 전체 약 727KB. WebP 65개 모두 사용 및 파일별 용량 기준 통과
- 차량차단기 대표 사진 요청을 차단해 오류 대체 표시를 확인하고 같은 경로의 응답을 다른 사진으로 바꿔 디코딩을 확인했다.
- 기존 serve 프로세스에서 반복 검사 중 열린 파일 한도 오류(EMFILE)가 발생했다. 새 프로세스에서 전체 검사를 통과했다. 장시간 부하 안정성은 추가 확인이 필요하다.
