# 온라인 부업 적성 검사 앱

AI 기반 다국어 온라인 부업 적성 진단 웹앱입니다. 사용자의 성향을 바탕으로 잘 맞는 온라인 부업 유형과 시작할 때 관리해야 할 장벽을 함께 보여줍니다.

## 지원 언어
🇰🇷 한국어 · 🇺🇸 English · 🇯🇵 日本語 · 🇨🇳 中文 · 🇪🇸 Español · 🇸🇦 العربية

---

## 배포 방법 (Vercel)

### 1단계 — 준비물
- [GitHub 계정](https://github.com)
- [Vercel 계정](https://vercel.com) (무료)
- [Google AI Studio API 키](https://aistudio.google.com/app/apikey) (Gemini API 무료 티어)

---

### 2단계 — GitHub에 올리기

```bash
# 터미널에서 이 폴더로 이동 후
git init
git add .
git commit -m "첫 배포"

# GitHub에서 새 repository 만들고 주소 복사 후:
git remote add origin https://github.com/내아이디/strength-app.git
git push -u origin main
```

---

### 3단계 — Vercel에 배포

1. [vercel.com](https://vercel.com) 접속 → **Add New Project**
2. GitHub repository 선택
3. **Environment Variables** 섹션에서:
   - Name: `GEMINI_API_KEY`
   - Value: Google AI Studio에서 발급받은 실제 API 키
   - Name: `GEMINI_MODEL`
   - Value: `gemini-3.1-flash-lite`
4. **Deploy** 클릭

배포 완료 후 `https://your-app.vercel.app` 주소가 생성됩니다! 🎉

---

### 로컬에서 테스트하려면

```bash
# 패키지 설치
npm install

# .env 파일 만들기
cp .env.example .env
# .env 파일 열어서 실제 API 키 입력

# 개발 서버 실행
npm run dev
# → http://localhost:5173 에서 확인
```

---

## 파일 구조

```
strength-app/
├── api/
│   └── analyze.js      ← 백엔드 (API 키 안전하게 보관)
├── src/
│   ├── App.jsx         ← 메인 앱
│   └── main.jsx        ← 진입점
├── index.html
├── vercel.json
├── vite.config.js
└── package.json
```

## 보안 구조

```
사용자 브라우저
      ↓  /api/analyze 호출
Vercel Serverless Function  ← API 키는 여기에만 존재
      ↓
Gemini API
```

API 키가 브라우저에 절대 노출되지 않습니다.

---

## 악의적 사용 방지 (Rate Limiting) 설정

한 사람이 API를 무한 호출해서 비용이 폭증하는 것을 막기 위해, IP당 요청 횟수를 제한하는 기능이 포함되어 있습니다 (1분에 3회, 하루 20회 — `api/analyze.js` 상단에서 숫자 조정 가능).

이 기능을 **실제로 작동시키려면** 무료 Redis 서비스인 Upstash 연동이 필요합니다. (연동하지 않아도 앱은 정상 작동하지만, 사용량 제한은 걸리지 않습니다.)

### 설정 방법 (5분, 무료)

1. [upstash.com](https://upstash.com) 가입 (GitHub 계정으로 바로 가능)
2. **Create Database** → 이름 입력 → 가까운 지역(Region) 선택 → 생성
3. 생성된 데이터베이스 클릭 → **REST API** 탭에서 다음 두 값 복사:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. Vercel 프로젝트 → **Settings → Environment Variables**에 추가:
   - `UPSTASH_REDIS_REST_URL` = 복사한 URL
   - `UPSTASH_REDIS_REST_TOKEN` = 복사한 토큰
5. Vercel에서 **Redeploy** (재배포)

Upstash 무료 티어는 하루 10,000건 요청까지 무료라서, 일반적인 사용 규모에서는 비용이 들지 않습니다.

---

## 추가 안전장치 — Gemini 무료 티어와 사용량 제한

Gemini API는 무료 티어에서 시작할 수 있고, 이 앱은 기본 모델을 `gemini-3.1-flash-lite`로 설정했습니다. 다만 무료 티어는 요청량 제한이 있고, 무료 사용자의 입력/출력은 Google 제품 개선에 사용될 수 있으니 민감한 개인정보를 입력하지 않도록 안내하는 것이 좋습니다. 공개 배포 전에는 위의 Upstash Rate Limiting도 함께 켜두는 것을 권장합니다.
