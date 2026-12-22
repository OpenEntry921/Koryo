# 홈페이지 사진 관리

41컷 모두 OpenAI ImageGen으로 이 작업에서 생성한 설명용 이미지다. 외부 스톡 사진과 실제 회사 자료는 사용하지 않았다. 각 행의 출처와 사용 조건은 [OpenAI 이용약관](https://openai.com/policies/terms-of-use/)의 출력물 조항 및 계정 계약에 따른다. 별도 스톡 라이선스 없음. 독점성 또는 제3자 권리 비침해를 보증하지 않는다. 공개 전 상표와 실제 공급 범위를 검수한다.

히어로 원본 1672×941, 이외 1448×1086 원본의 독립 장면 4분할(약 724×543). 경계 정리와 확대 후 WebP로 인코딩했다. 표의 크기는 출력 기준이다. 카드는 아래 파생 이미지를 우선 사용한다.

동일 경로 교체 또는 src/data/images.ts의 src와 alt를 수정한다. 실제 제품은 products.ts에서 verified 및 검증 사양을 입력한다. 현장은 projects.ts에 approved, 공개 장소, 승인된 설명과 사진을 함께 등록한다. 부분 교체 시 예시 표기와 아래 행의 출처·권리·교체 여부도 함께 갱신한다. 기존 공유 카드 company/og.png 및 원본 og.svg는 변경하지 않았다.

|경로 (public 기준)|페이지|내용|출처 / AI|실물|교체|출력 px / KB|
|---|---|---|---|---|---|---|
|/images/hero/parking-hero.webp|홈|빌딩 앞 차량차단기와 번호인식 장비를 통과하는 승용차|ImageGen / 예|아니요|예|1920×1080 / 467|
|/images/products/barrier/barrier-main.webp|제품 상세|차단봉과 구동부가 연결된 차량차단기|ImageGen / 예|아니요|예|1200×900 / 24|
|/images/products/lpr/lpr-main.webp|제품 상세|지주형 차량번호인식 카메라|ImageGen / 예|아니요|예|1200×900 / 22|
|/images/products/access/access-main.webp|제품 상세|화면과 발권구가 있는 출입 단말기|ImageGen / 예|아니요|예|1200×900 / 26|
|/images/products/software/software-main.webp|제품 상세|입차 영상과 주차 통계를 표시하는 모니터|ImageGen / 예|아니요|예|1200×900 / 71|
|/images/products/cctv-led/cctv-led-main.webp|제품 상세|옥외 카메라와 LED 방향 표시기|ImageGen / 예|아니요|예|1200×900 / 48|
|/images/products/accessories/accessories-main.webp|제품 상세|인터폰과 레일형 제어 모듈|ImageGen / 예|아니요|예|1200×900 / 56|
|/images/products/barrier/barrier-detail.webp|제품 상세|차단봉 회전축과 본체 접합부|ImageGen / 예|아니요|예|1200×900 / 81|
|/images/products/lpr/lpr-detail.webp|제품 상세|번호인식 렌즈와 보조 조명|ImageGen / 예|아니요|예|1200×900 / 88|
|/images/products/access/access-detail.webp|제품 상세|발권 버튼과 비접촉식 카드 인식부|ImageGen / 예|아니요|예|1200×900 / 106|
|/images/products/software/software-detail.webp|제품 상세|진입로와 지하 차로를 함께 보여주는 운영 화면|ImageGen / 예|아니요|예|1200×900 / 111|
|/images/products/cctv-led/cctv-led-detail.webp|제품 상세|지하주차장 천장에 설치한 돔 카메라|ImageGen / 예|아니요|예|1200×900 / 110|
|/images/products/accessories/accessories-detail.webp|제품 상세|인터폰 호출 버튼과 스피커|ImageGen / 예|아니요|예|1200×900 / 133|
|/images/products/barrier/barrier-installed.webp|제품 상세|공동주택 진입로 차단기|ImageGen / 예|아니요|예|1200×900 / 195|
|/images/products/lpr/lpr-installed.webp|제품 상세|진입 차량을 향한 번호인식 카메라|ImageGen / 예|아니요|예|1200×900 / 97|
|/images/products/access/access-installed.webp|제품 상세|운전석에서 주차권을 받는 모습|ImageGen / 예|아니요|예|1200×900 / 93|
|/images/products/software/software-installed.webp|제품 상세|출입 관리실의 듀얼 모니터|ImageGen / 예|아니요|예|1200×900 / 134|
|/images/products/cctv-led/cctv-led-installed.webp|제품 상세|지하 주차 차로 상단의 LED 화살표|ImageGen / 예|아니요|예|1200×900 / 108|
|/images/products/accessories/accessories-installed.webp|제품 상세|출입문 옆에 배선한 인터폰|ImageGen / 예|아니요|예|1200×900 / 152|
|/images/solutions/parking/parking-main.webp|솔루션 상세|오피스 지하주차장 진입로와 출차로|ImageGen / 예|아니요|예|1600×1000 / 201|
|/images/solutions/parking/parking-context.webp|솔루션 상세|출입 관리실 양쪽의 차단봉|ImageGen / 예|아니요|예|1600×1000 / 164|
|/images/solutions/lpr/lpr-main.webp|솔루션 상세|차로 옆 차량번호 인식 장비|ImageGen / 예|아니요|예|1600×1000 / 157|
|/images/solutions/lpr/lpr-context.webp|솔루션 상세|진입 차량 위치를 표시한 관제 화면|ImageGen / 예|아니요|예|1600×1000 / 169|
|/images/solutions/visitor/visitor-main.webp|솔루션 상세|방문 차량 등록을 확인하는 스마트폰|ImageGen / 예|아니요|예|1600×1000 / 112|
|/images/solutions/visitor/visitor-context.webp|솔루션 상세|공동주택 경비실 앞 방문 차량|ImageGen / 예|아니요|예|1600×1000 / 232|
|/images/solutions/software/software-main.webp|솔루션 상세|주차장 출입 영상을 확인하는 관제실|ImageGen / 예|아니요|예|1600×1000 / 188|
|/images/solutions/software/software-context.webp|솔루션 상세|구역별 주차 현황을 나타낸 대시보드|ImageGen / 예|아니요|예|1600×1000 / 72|
|/images/solutions/cctv/cctv-main.webp|솔루션 상세|건물 외벽의 옥외 CCTV|ImageGen / 예|아니요|예|1600×1000 / 144|
|/images/solutions/cctv/cctv-context.webp|솔루션 상세|여러 구역의 영상을 모은 관제 화면|ImageGen / 예|아니요|예|1600×1000 / 155|
|/images/solutions/led/led-main.webp|솔루션 상세|갈림길 위 LED 방향 안내판|ImageGen / 예|아니요|예|1600×1000 / 131|
|/images/solutions/led/led-context.webp|솔루션 상세|주차면 위 적색과 녹색 표시등|ImageGen / 예|아니요|예|1600×1000 / 140|
|/images/company/circuit-board.webp|회사소개|산업용 제어 회로 기판|ImageGen / 예|아니요|예|1200×900 / 135|
|/images/company/control-panel.webp|회사소개|제어반 내부 릴레이와 배선|ImageGen / 예|아니요|예|1200×900 / 151|
|/images/projects/apartment/apartment-parking.webp|설치사례 상세|아파트 단지 정문과 차량차단기|ImageGen / 예|아니요|예|1200×900 / 225|
|/images/projects/office/office-parking.webp|설치사례 상세|업무시설 지하주차장 진입로|ImageGen / 예|아니요|예|1200×900 / 133|
|/images/projects/shopping-mall/shopping-mall-parking.webp|설치사례 상세|복합쇼핑몰 지하 주차 구역|ImageGen / 예|아니요|예|1200×900 / 104|
|/images/projects/hospital/hospital-parking.webp|설치사례 상세|의료시설 승하차 구역과 진입 차로|ImageGen / 예|아니요|예|1200×900 / 176|
|/images/projects/public-facility/public-facility-parking.webp|설치사례 상세|옥외 공영주차장 입구|ImageGen / 예|아니요|예|1200×900 / 214|
|/images/projects/logistics/logistics-parking.webp|설치사례 상세|물류창고 하역장과 출입 게이트|ImageGen / 예|아니요|예|1200×900 / 117|
|/images/projects/hotel/hotel-parking.webp|설치사례 상세|호텔 현관 앞 차량 회차 공간|ImageGen / 예|아니요|예|1200×900 / 155|
|/images/projects/control-center/control-center-parking.webp|설치사례 상세|주차장 영상을 모니터링하는 통합관제실|ImageGen / 예|아니요|예|1200×900 / 159|

## 카드용 파생 이미지

원본과 같은 사용 조건이다. 원본 교체 시 thumbnail도 교체하거나 해당 키를 삭제한다.

|경로 (public 기준)|페이지|내용|출처 / AI|실물|교체|출력 px / KB|
|---|---|---|---|---|---|---|
|/images/products/barrier/barrier-main-thumb.webp|제품 목록·연관 카드 · 홈|차단봉과 구동부가 연결된 차량차단기|ImageGen / 예|아니요|예|600×450 / 7|
|/images/products/lpr/lpr-main-thumb.webp|제품 목록·연관 카드 · 홈|지주형 차량번호인식 카메라|ImageGen / 예|아니요|예|600×450 / 6|
|/images/products/access/access-main-thumb.webp|제품 목록·연관 카드 · 홈|화면과 발권구가 있는 출입 단말기|ImageGen / 예|아니요|예|600×450 / 7|
|/images/products/software/software-main-thumb.webp|제품 목록·연관 카드|입차 영상과 주차 통계를 표시하는 모니터|ImageGen / 예|아니요|예|600×450 / 22|
|/images/products/cctv-led/cctv-led-main-thumb.webp|제품 목록·연관 카드|옥외 카메라와 LED 방향 표시기|ImageGen / 예|아니요|예|600×450 / 15|
|/images/products/accessories/accessories-main-thumb.webp|제품 목록·연관 카드|인터폰과 레일형 제어 모듈|ImageGen / 예|아니요|예|600×450 / 15|
|/images/solutions/parking/parking-main-thumb.webp|솔루션 목록|오피스 지하주차장 진입로와 출차로|ImageGen / 예|아니요|예|600×375 / 36|
|/images/solutions/parking/parking-context-thumb.webp|홈|출입 관리실 양쪽의 차단봉|ImageGen / 예|아니요|예|600×375 / 34|
|/images/solutions/lpr/lpr-main-thumb.webp|솔루션 목록|차로 옆 차량번호 인식 장비|ImageGen / 예|아니요|예|600×375 / 35|
|/images/solutions/visitor/visitor-main-thumb.webp|솔루션 목록|방문 차량 등록을 확인하는 스마트폰|ImageGen / 예|아니요|예|600×375 / 25|
|/images/solutions/software/software-main-thumb.webp|솔루션 목록|주차장 출입 영상을 확인하는 관제실|ImageGen / 예|아니요|예|600×375 / 42|
|/images/solutions/software/software-context-thumb.webp|홈|구역별 주차 현황을 나타낸 대시보드|ImageGen / 예|아니요|예|600×375 / 16|
|/images/solutions/cctv/cctv-main-thumb.webp|솔루션 목록|건물 외벽의 옥외 CCTV|ImageGen / 예|아니요|예|600×375 / 30|
|/images/solutions/cctv/cctv-context-thumb.webp|홈|여러 구역의 영상을 모은 관제 화면|ImageGen / 예|아니요|예|600×375 / 34|
|/images/solutions/led/led-main-thumb.webp|솔루션 목록|갈림길 위 LED 방향 안내판|ImageGen / 예|아니요|예|600×375 / 25|
|/images/solutions/led/led-context-thumb.webp|홈|주차면 위 적색과 녹색 표시등|ImageGen / 예|아니요|예|600×375 / 30|
|/images/projects/apartment/apartment-parking-thumb.webp|설치사례 목록 · 홈|아파트 단지 정문과 차량차단기|ImageGen / 예|아니요|예|600×450 / 64|
|/images/projects/office/office-parking-thumb.webp|설치사례 목록 · 홈|업무시설 지하주차장 진입로|ImageGen / 예|아니요|예|600×450 / 38|
|/images/projects/shopping-mall/shopping-mall-parking-thumb.webp|설치사례 목록 · 홈|복합쇼핑몰 지하 주차 구역|ImageGen / 예|아니요|예|600×450 / 29|
|/images/projects/hospital/hospital-parking-thumb.webp|설치사례 목록|의료시설 승하차 구역과 진입 차로|ImageGen / 예|아니요|예|600×450 / 50|
|/images/projects/public-facility/public-facility-parking-thumb.webp|설치사례 목록|옥외 공영주차장 입구|ImageGen / 예|아니요|예|600×450 / 60|
|/images/projects/logistics/logistics-parking-thumb.webp|설치사례 목록|물류창고 하역장과 출입 게이트|ImageGen / 예|아니요|예|600×450 / 32|
|/images/projects/hotel/hotel-parking-thumb.webp|설치사례 목록|호텔 현관 앞 차량 회차 공간|ImageGen / 예|아니요|예|600×450 / 44|
|/images/projects/control-center/control-center-parking-thumb.webp|설치사례 목록|주차장 영상을 모니터링하는 통합관제실|ImageGen / 예|아니요|예|600×450 / 45|
