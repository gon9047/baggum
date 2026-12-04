# 바꿈 — 사진 · PDF · 음악 · 영상 변환기

브라우저 안에서 파일을 바로 변환하는 웹사이트예요. 파일은 서버로 보내지지 않아요.

## 할 수 있는 것
- **사진**: JPG · PNG · WEBP 변환, HEIC(아이폰) 열기, 크기 줄이기, 2배 · 4배 확대, 비율 자르기
- **PDF**: PDF → 사진(JPG · PNG), PDF → PPT, 사진 → PDF, PDF 합치기 · 쪽 돌리기 · 지우기 · 순서 바꾸기
- **음악**: MP3 변환, 영상에서 소리만 뽑기, 구간 자르기, 페이드, 모노
- **영상**: MP4 · WEBM 변환, GIF 만들기, 해상도 · 용량 줄이기, 구간 자르기, 무음 영상

## 구조
- `public/index.html` 한 파일이 사이트 전체예요.
- `wrangler.jsonc`는 Cloudflare Workers 설정이에요. `public` 폴더를 그대로 띄워요.
- 필요한 도구(pdf.js, jsPDF, pdf-lib, PptxGenJS, heic2any, lamejs, JSZip, gifenc)는 쓸 때 CDN에서 불러와요.

## 배포
Cloudflare Workers(GitHub 연결)가 이 저장소의 `main` 브랜치를 바라보고 있어요. 고친 내용을 `main`에 올리면 1~2분 뒤 사이트에 자동 반영돼요.
빌드 명령은 없고, 배포 명령은 `npx wrangler deploy`예요.
