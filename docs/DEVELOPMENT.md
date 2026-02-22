# 📚 Development Guide - Photo Selection SaaS

전문 사진작가를 위한 사진 선택 플랫폼 개발 가이드입니다.

---

## 🚀 **빠른 시작**

### **개발 환경 설정**

```bash
# 1. 저장소 클론
git clone https://github.com/iamsonghee/photo-selection-saas.git
cd photo-selection-saas

# 2. 의존성 설치
npm install

# 3. 환경 변수 설정
cp .env.example .env.local

# 4. 개발 서버 실행
npm run dev

# 5. http://localhost:3001 접속
```

---

## 💻 **기술 스택**

### **Frontend**
- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

### **Backend**
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Deployment**: Railway

### **Database & Storage**
- **Database**: Supabase (PostgreSQL)
- **Primary Storage**: Google Cloud Storage (GCS) - 원본 사진
- **Thumbnail Storage**: Cloudflare R2 - 썸네일 캐시

### **Authentication**
- **작가**: JWT (7일 만료)
- **고객**: Access Token (만료 없음)

---

## 📁 **프로젝트 구조**

```
src/
├── app/
│   ├── (auth)/                      # 인증 (Google/Kakao 소셜 로그인)
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # 로그인
│   │   └── profile-setup/
│   │       └── page.tsx             # 프로필 설정 (첫 로그인)
│   │
│   ├── (photographer)/              # 작가 페이지
│   │   ├── layout.tsx               # 사이드바 + 헤더
│   │   ├── dashboard/
│   │   │   └── page.tsx             # 대시보드 (프로젝트 목록)
│   │   ├── projects/
│   │   │   ├── new/
│   │   │   │   ├── page.tsx         # Step 1: 프로젝트 기본정보
│   │   │   │   └── step2/
│   │   │   │       └── page.tsx     # Step 2: N값(셀렉 갯수) 입력
│   │   │   └── [id]/
│   │   │       ├── upload/          # 사진 업로드
│   │   │       ├── settings/        # 프로젝트 설정 (N 변경, 초대)
│   │   │       ├── progress/        # 고객 진행도 모니터링
│   │   │       ├── results/         # 선택 결과 검토
│   │   │       └── edit/            # 보정 작업 관리
│   │
│   ├── (customer)/                  # 고객 페이지
│   │   └── c/[token]/               # 초대 토큰 기반 접근
│   │       ├── page.tsx             # 초대 링크 확인
│   │       ├── gallery/             # 갤러리 뷰 (다중 선택)
│   │       ├── viewer/              # Photo Viewer (상세 뷰)
│   │       ├── locked/              # Lock 상태 (읽기 전용)
│   │       └── confirmed/           # 최종 확정 완료
│   │
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # 랜딩페이지
│   └── globals.css
│
├── components/
│   ├── common/                      # 공통 컴포넌트 (헤더, 푸터 등)
│   ├── landing/                     # 랜딩페이지 컴포넌트
│   ├── auth/                        # 인증 관련 컴포넌트
│   ├── photographer/                # 작가용 컴포넌트
│   └── customer/                    # 고객용 컴포넌트
│
├── hooks/                           # 커스텀 훅
├── lib/
│   ├── api.ts                       # API 클라이언트
│   └── utils.ts                     # 유틸리티 함수
│
├── types/
│   └── index.ts                     # TypeScript 타입 정의
│
└── styles/                          # 글로벌 스타일
```

---

## 🎨 **디자인 시스템**

### **색상 팔레트 (모던 프리미엄)**

```
Primary (메인): #1A1A1A (Deep Charcoal/거의 검은색)
  - primary-700: #1A1A1A
  - primary-900: #0A0A0A

배경:
  - neutral-50: #FAFAFA (메인 배경)
  - neutral-100: #F5F5F5
  - neutral-200: #EEEEEE
  - neutral-300: #E5E5E5

텍스트:
  - neutral-700: #333333 (본문 텍스트)
  - neutral-900: #1A1A1A (제목)

강조:
  - accent-gold: #D4AF37 (Gold 포인트)

상태:
  - Red (긴급): #8B0000 (Deep Red)
  - Gray (대기): #808080
  - Green (완료): #27AE60
```

### **타이포그래피**

```
H1: 28px, weight 700, #1A1A1A
H2: 24px, weight 600, #1A1A1A
H3: 18px, weight 600, #1A1A1A
Body: 14px, weight 400, #333333
Caption: 12px, weight 400, #666666
```

---

## 📋 **핵심 비즈니스 로직**

### **1. 정확히 N장 선택 규칙**

```
- 고객은 반드시 정확히 N장을 선택해야 함
- Y < N: "X개 더 선택 필요" 메시지
- Y == N: 최종확정 버튼 활성화
- Y > N: 초과 선택 불가능 (진행도 바에서 경고)
```

### **2. M vs N 검증**

```
M = 업로드된 사진 수
N = 고객이 선택해야 할 사진 수

규칙:
- M < N: 고객 접속 불가 ❌
  └─ "업로드된 사진이 부족합니다"
- M >= N: 고객 접속 가능 ✅
  └─ 고객이 정확히 N장 선택하도록 강제
```

### **3. 태깅 시스템**

```
별점 (1-5): ⭐1 ⭐2 ⭐3 ⭐4 ⭐5
색상 (5가지): 🔴 🟡 🟢 🔵 🟣

각 사진마다 최대 1개의 별점 + 1개의 색상 선택 가능
```

### **4. 코멘트 (선택사항)**

```
- 최대 500자
- 자유 텍스트
- 작가가 필터링하여 볼 수 있음
```

### **5. Lock 메커니즘**

```
작가가 "보정 시작" 클릭 후:
- project.status = 'editing_started'
- 모든 고객의 status = 'locked'
- 고객 화면: 읽기 전용 모드
  ├─ 선택 수정 불가
  ├─ 확정 취소 불가
  └─ 재선택 불가

보정이 진행되는 동안 고객은 자신의 선택만 확인 가능
```

### **6. N 동적 변경**

```
작가가 N을 200 → 250으로 변경 시:
- 고객에게 배너 알림
- 고객의 FINALIZED 상태 → IN_PROGRESS로 변경
- 고객: "50개 더 선택 필요" 메시지

작가가 N을 200 → 150으로 감소 시:
- 고객에게 배너 알림
- 고객의 FINALIZED 상태 → IN_PROGRESS로 변경
- 고객: "50개를 빼야 합니다" 메시지
- 고객이 50개 제거 후 재확정 필수
```

---

## 🔐 **인증 흐름**

### **작가 (Photographer)**

```
1. 랜딩페이지 → [무료로 지금 시작하기]
2. 로그인 페이지 (/auth)
3. Google 또는 Kakao 소셜 로그인
4. 첫 로그인인가?
   ├─ YES: 프로필 설정 (/auth/profile-setup)
   │       → 작가명, 전화, 스튜디오명 입력
   │       → 대시보드로 이동
   └─ NO: 바로 대시보드로 이동
5. JWT 토큰 발급 (localStorage 저장, 7일 만료)
6. 모든 API 요청에 "Authorization: Bearer {token}" 헤더
```

### **고객 (Customer)**

```
1. 초대 링크 클릭 (/c/{accessToken})
2. accessToken으로 프로젝트 정보 조회
3. M >= N 확인
   ├─ YES: 갤러리 접속 가능
   └─ NO: 접속 불가 메시지 → 작가 문의
4. 모든 API 요청에 "Authorization: Bearer {accessToken}" 헤더
```

---

## 💾 **저장소 구조**

### **Google Cloud Storage (GCS)**

```
용도: 원본 사진 저장소
경로: gs://photo-selection-bucket/projects/{project_id}/photos/
특징:
- 공개 불가 (인증 필수)
- Signed URL로 1시간 유효한 임시 링크 생성
- 메타데이터 제거 (보안)
```

### **Cloudflare R2**

```
용도: 썸네일 캐시 (빠른 로딩)
경로: r2.example.com/projects/{project_id}/thumbs/
특징:
- 비용 저렴
- CDN 통합
- 정적 URL로 직접 접근 가능
- 썸네일: 400x300 크기
```

---

## 📡 **API 서버**

### **개발**

```
Frontend: http://localhost:3001
Backend:  http://localhost:8000
```

### **프로덕션**

```
Frontend: https://photo-selection-saas.vercel.app
Backend:  https://api.photo-selection.com (Railway)
```

### **API 통신**

```
- Frontend는 Backend의 {BASE_URL}/api/* 로 요청
- CORS 설정 (Frontend 도메인 허용)
- 모든 요청/응답은 JSON 형식
- 에러 응답: HTTP 상태 코드 + JSON 에러 메시지
```

자세한 API 명세는 [완전 명세서](./00_Photo_Selection_SaaS_완전_명세서.md)의 **API 완전 명세** 섹션 참고.

---

## 🗂️ **데이터베이스 스키마**

### **Supabase PostgreSQL**

```
테이블 (7개):
1. photographers: 작가 정보
2. projects: 프로젝트
3. project_customers: 고객 (프로젝트별)
4. photos: 업로드된 사진
5. selections: 고객의 선택 (사진별 태그)
6. comments: 고객의 코멘트
7. photographer_notes: 작가의 보정 메모
```

자세한 스키마는 [완전 명세서](./00_Photo_Selection_SaaS_완전_명세서.md)의 **데이터베이스 스키마** 섹션 참고.

---

## 🔄 **상태 머신**

### **프로젝트 상태**

```
CREATED (생성됨, 사진 대기)
  ↓ (사진 업로드 M >= N)
UPLOADED (업로드 완료, 고객 초대 가능)
  ↓ (고객 초대 링크 생성)
INVITED (고객이 선택 중)
  ↓ (고객 최종확정)
CONFIRMED (확정됨, 보정 대기)
  ↓ (작가가 보정 시작)
LOCKED (보정 중, 고객 Lock)
  ↓ (보정 완료)
COMPLETED (완료됨)
```

### **고객 선택 상태**

```
NOT_STARTED (초대 링크 받음)
  ↓
IN_PROGRESS (선택 중, Y < N 또는 변경)
  ↓
READY_CONFIRM (Y == N, 최종확정 가능)
  ↓
FINALIZED (확정됨)
  ↓ (N 변경 시)
IN_PROGRESS (다시 선택)
  ↓
LOCKED_VIEW (보정 시작, 읽기 전용)
```

---

## 📋 **코딩 규칙**

### **TypeScript**

- 모든 컴포넌트에 Props 타입 정의 필수
- `src/types/index.ts`에 모든 비즈니스 로직 타입 정의
- strict 모드 활용

### **컴포넌트**

- 함수형 컴포넌트만 사용
- `'use client'`는 최상위 컴포넌트에만 사용
- Props는 `interface Props { ... }` 형식으로 정의
- 파일명: PascalCase (예: `PhotoViewer.tsx`)

### **스타일링**

- Tailwind CSS 클래스만 사용 (CSS 파일 추가 금지)
- 색상은 `tailwind.config.ts`에 정의된 색상 사용
- 그림자: `shadow-subtle` (기본), `shadow-md` (호버)
- 전환: `transition-all duration-200` 또는 `transition-colors duration-200`
- 반응형: `sm:`, `md:`, `lg:` 프리픽스로 모바일 우선 설계

### **파일명**

- 페이지: `page.tsx`
- 레이아웃: `layout.tsx`
- 컴포넌트: `PascalCase.tsx`
- 커스텀 훅: `useXxx.ts`
- 유틸함수: `camelCase.ts`
- API 클라이언트: `api.ts`

### **주석**

- 복잡한 로직만 주석 작성
- 간단한 코드는 주석 없음
- 일관성 있게 한국어 또는 영어 사용

---

## 📚 **참고 문서**

- [완전 명세서](./00_Photo_Selection_SaaS_완전_명세서.md) - 전체 기능 정의, API 명세
- [화면별 상세 기능](./01_화면별_상세_기능_정의.md) - 각 화면의 상세한 설명 및 동작
- [Next.js 공식 문서](https://nextjs.org)
- [Tailwind CSS 문서](https://tailwindcss.com)
- [FastAPI 공식 문서](https://fastapi.tiangolo.com)
- [Supabase 문서](https://supabase.com/docs)

---

## 🐛 **문제 해결**

### **포트 3001이 이미 사용 중인 경우**

```bash
# macOS/Linux
lsof -i :3001
kill -9 <PID>

# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### **Tailwind 색상이 적용 안 될 때**

```bash
# tailwind.config.ts 다시 확인
npm run dev # 재시작
Ctrl+Shift+R # 브라우저 강력 새로고침
```

### **TypeScript 타입 에러**

```bash
npx tsc --noEmit
```

---

## 📞 **기여 가이드**

- **버그 리포팅**: GitHub Issues
- **기능 제안**: GitHub Discussions
- **Pull Request**: 커밋 메시지는 명확하게

---

**마지막 업데이트**: 2026-02-20
**버전**: 1.0.0
**라이선스**: MIT
