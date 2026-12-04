// ffmpeg.wasm의 작은 실행 파일(워커 포함)을 public/ffmpeg 로 복사한다.
// 큰 엔진 파일(ffmpeg-core.wasm, 약 31MB)은 사이트에서 unpkg CDN으로 불러온다.
import { existsSync, mkdirSync, cpSync } from 'node:fs';
import { execSync } from 'node:child_process';

const src = 'node_modules/@ffmpeg/ffmpeg/dist/esm';
if (!existsSync(src)) execSync('npm install --no-audit --no-fund', { stdio: 'inherit' });
mkdirSync('public/ffmpeg', { recursive: true });
cpSync(src, 'public/ffmpeg', { recursive: true });
console.log('ffmpeg 파일 복사 완료 → public/ffmpeg');
