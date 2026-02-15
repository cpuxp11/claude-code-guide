# Claude Code 완전 입문 가이드

> 코딩 몰라도 괜찮아요. 한국어로 시키면 알아서 해줍니다.

---

## 🎯 Course 1: 시작하기

### Step 1-1: Claude Code가 뭔데?

#### ChatGPT랑 뭐가 다른데요?

민수(26세, 취준생)는 ChatGPT로 자기소개서를 쓰고 있었어요.

"이력서 PDF를 분석해서 자소서 초안 써줘" → ChatGPT가 답변 → 복사 → Word에 붙여넣기 → 다시 "좀 더 구체적으로 써줘" → 또 복사 붙여넣기...

**이 무한 복붙 루프, 지겹지 않나요?**

Claude Code는 이렇게 해요:

```
민수: "내 이력서.pdf 보고 자기소개서.docx 만들어줘"
Claude: (파일 읽고 → 분석하고 → 직접 파일 생성 → 완료 보고)
민수: "아 취미 부분 좀 더 구체적으로 써줘"
Claude: (파일 열고 → 해당 부분 수정 → 저장 → 완료)
```

복붙 없이, **파일을 직접 만지는 AI**입니다.

#### 진짜 차이가 뭔데요?

| 상황 | ChatGPT | Claude Code |
|------|---------|-------------|
| 엑셀 파일 30개 합치기 | "이렇게 파이썬 코드 짜서..." (복사→어디서 실행?→에러→다시 물어봄) | "이 폴더 엑셀 다 합쳐서 결과.xlsx 만들어줘" → 끝 |
| 버그 고치기 | "이 코드 어디가 문젠가요?" → 설명 듣기 → 직접 고침 → 또 에러 → 반복 | "이 버그 고쳐줘" → (파일 수정 → 테스트 → 보고) |
| 웹사이트 만들기 | 코드 100줄 복붙 → 에러 → 다시 복붙 → 반복 | "간단한 랜딩페이지 만들어줘" → (파일 생성 → 실행 → 브라우저 오픈) |

**ChatGPT = 조언해주는 컨설턴트**
**Claude Code = 직접 일하는 비서**

#### 수진(32세, 마케터)의 실제 사례

수진은 매주 광고 성과 보고서를 만들어야 해요. 예전엔 이랬어요:

1. CSV 다운로드 (5분)
2. 엑셀 열어서 정리 (20분)
3. 차트 만들기 (15분)
4. PPT로 옮기기 (20분)
5. **총 60분**

Claude Code 도입 후:

```
"광고데이터.csv 분석해서 주간리포트.pptx 만들어줘.
차트는 매출/클릭/전환율 3개로"
```

→ **5분 만에 완료**. 수진은 이제 데이터 해석과 전략에만 집중해요.

#### Cowork도 있어요 (터미널 무서운 분들께)

"터미널? 검은 화면? 무서워요..."

괜찮아요. **Cowork**(데스크톱 앱)는 버튼 클릭으로 쓸 수 있어요.

- 파일을 마우스로 드래그
- 채팅창에 한국어로 요청
- 결과를 GUI로 확인

개발자 아니면 Cowork 추천! (claude.ai/download)

#### 💡 핵심 정리

- ChatGPT: 조언만 / Claude Code: 직접 실행
- 복붙 노동 → 한국어 지시로 바뀜
- 터미널 무서우면 Cowork 쓰세요

---

### Step 1-2: 설치하기

#### Mac에서 설치 (5분이면 끝)

**1단계: Node.js 있는지 확인**

터미널을 켜요. (Spotlight 검색 → "터미널" 입력 → 엔터)

검은 화면이 뜨면 이걸 입력하고 엔터:

```bash
node --version
```

- `v18.0.0` 같은 숫자 나오면 → 다음 단계로
- `command not found` 나오면 → nodejs.org에서 설치 (5분)

**2단계: Claude Code 설치**

터미널에 이걸 복사해서 붙여넣고 엔터:

```bash
npm install -g @anthropic-ai/claude-code
```

30초~1분 기다리면 설치 완료.

**3단계: 실행**

```bash
claude
```

이제 Claude Code가 켜져요!

#### Windows에서 설치

1. nodejs.org에서 Windows용 설치
2. "명령 프롬프트" 열기 (윈도우키+R → `cmd` 입력)
3. 위 Mac 2~3단계 동일

#### Cowork 설치 (더 쉬움)

1. claude.ai/download 접속
2. "Mac용 다운로드" 클릭
3. 앱 실행 → 로그인 → 끝

**터미널 vs 앱, 뭐가 나아요?**

- **Cowork (앱)**: 마우스 클릭, 파일 드래그, 시각적
- **Claude Code (터미널)**: 더 강력한 기능, 자동화 가능, 개발자 친화

비개발자라면 Cowork 먼저 써보고, 익숙해지면 Claude Code로 넘어가도 OK.

#### 설치 확인

터미널에서 `claude --version` 입력했을 때 버전 번호 나오면 성공!

---

### Step 1-3: 첫 5분 체험

#### 설치했으면 바로 해보세요

준호(34세, 테크리드)는 신입한테 이렇게 말해요:
"일단 써봐. 5분이면 감 잡힌다."

**해볼 것 1: 내 폴더 구조 보기**

```
너: 현재 폴더에 뭐가 있는지 정리해줘
```

Claude가 이렇게 답해요:

```
📁 프로젝트/
  ├── 📄 README.md
  ├── 📁 src/
  │   ├── index.js
  │   └── utils.js
  ├── 📁 docs/
  └── package.json

총 5개 파일, 2개 폴더가 있습니다.
```

**해볼 것 2: 큰 파일 찾기**

```
너: 이 폴더에서 가장 큰 파일 5개 찾아줘
```

결과:

```
1. video.mp4 - 245MB
2. database.sqlite - 128MB
3. presentation.pptx - 45MB
4. report.pdf - 12MB
5. data.csv - 8MB
```

디스크 정리할 때 진짜 유용해요.

**해볼 것 3: README 만들기**

```
너: 이 프로젝트 README.md 만들어줘
```

Claude가:
1. 폴더 구조 분석
2. 주요 파일 파악
3. README.md 생성

결과 예시:

```markdown
# 내 프로젝트

이 프로젝트는 ~~입니다.

## 설치 방법
npm install

## 사용법
node src/index.js
```

**핵심: 한국어로 말하면 알아듣습니다**

"파일 목록 보여줘"
"사진 10장 크기 줄여줘"
"이 폴더 백업해줘"

다 됩니다. 영어 못해도 괜찮아요.

#### 민지(30세, PM)의 후기

> "처음엔 '이게 될까?' 싶었는데, 5분 써보니까 확신했어요.
> 회의록 정리, 스프린트 문서 생성, 버그 리포트 포맷팅...
> 이제 이거 없으면 일 못해요."

#### 💡 첫 5분 체크리스트

- [ ] `claude` 명령어로 실행
- [ ] "현재 폴더 정리해줘" 입력
- [ ] "README 만들어줘" 입력
- [ ] 한국어로 자유롭게 뭔가 시켜보기

---

### Step 1-4: Cowork vs Claude Code

#### 똑같은 AI, 다른 인터페이스

지원(28세, 주니어 개발자)은 둘 다 써봤어요.

**Cowork로 할 때:**
1. 앱 실행
2. 폴더 드래그
3. 채팅창에 "영수증 정리해줘"
4. 결과 확인

**Claude Code로 할 때:**
1. 터미널 열기
2. `cd 영수증폴더`
3. `claude`
4. "정리해줘"
5. 결과 확인

"뭐가 나아요?"
→ **상황마다 달라요.**

#### Cowork가 좋을 때

✅ **파일 드래그가 편할 때**
- 사진 30장을 선택해서 드래그 → "이미지 크기 줄여줘"

✅ **시각적으로 보고 싶을 때**
- 파일 트리를 GUI로 보면서 작업

✅ **터미널이 무서울 때**
- "까만 화면 무서워요..." → Cowork 쓰세요

#### Claude Code가 좋을 때

✅ **여러 프로젝트 왔다갔다 할 때**
```bash
cd 프로젝트A
claude "테스트 돌려줘"
cd 프로젝트B
claude "배포해줘"
```

✅ **스크립트/자동화 짤 때**
```bash
# 매일 아침 자동 실행
claude "어제 로그 분석해서 리포트 만들어줘"
```

✅ **SSH로 서버 접속했을 때**
- 원격 서버엔 GUI 없어요. 터미널만 있죠.

#### 실전 비교: 영수증 정리 시나리오

**수진(마케터)의 Cowork 사용법:**

1. Cowork 앱 열기
2. 영수증 사진 30장 드래그
3. "날짜별로 정리해서 엑셀로 만들어줘"
4. 결과 파일 다운로드

**준호(개발자)의 Claude Code 사용법:**

```bash
cd ~/Documents/영수증
claude
```

```
"이 폴더 영수증 분석해서
1. 날짜별로 정리
2. 월별 합계 계산
3. receipt_report.xlsx 생성"
```

→ 둘 다 같은 결과!

#### 💡 선택 가이드

| 당신이... | 추천 |
|----------|------|
| 코딩 처음 | Cowork |
| 마우스가 편함 | Cowork |
| 자동화하고 싶음 | Claude Code |
| 개발자 | Claude Code |
| 서버 작업 | Claude Code (유일) |

**가장 좋은 건: 둘 다 써보기!**

같은 AI라서 한쪽 배우면 다른 쪽도 바로 쓸 수 있어요.

---

## 🚀 Course 2: 첫 번째 실전

### Step 2-1: 파일 이름 일괄 변경

#### 실전 시나리오: 영수증 정리 지옥

수진은 출장 다녀온 뒤 영수증이 30장이에요.

```
IMG_1234.jpg
IMG_1235.jpg
IMG_1236.jpg
...
IMG_1263.jpg
```

회계팀에 제출하려면 `2026-02-10_스타벅스.jpg` 형식으로 바꿔야 해요.

**예전 방법:**
1. 사진 하나 열기
2. 날짜 확인
3. 가게명 확인
4. 파일 이름 수동 변경
5. 30번 반복
6. **소요 시간: 1시간**

**Claude Code 방법:**

```
너: 이 폴더의 영수증 사진들을 분석해서
    날짜_가게명.jpg 형식으로 이름 바꿔줘
```

Claude가:
1. 각 이미지 열어서 OCR (글자 인식)
2. 날짜 추출
3. 가게명 추출
4. 파일 이름 자동 변경

**소요 시간: 2분**

#### 실제 결과 (Boris 데모 참조)

Before:
```
IMG_1234.jpg
IMG_1235.jpg
IMG_1236.jpg
```

After:
```
2026-02-10_스타벅스.jpg
2026-02-10_올리브영.jpg
2026-02-11_GS25.jpg
```

#### 다른 활용 사례

**민수(취준생): 이력서 버전 관리**

```
이력서_최종.docx
이력서_최종_진짜.docx
이력서_최종_진짜_최종.docx  ← 이거 너무 익숙하죠?
```

Claude한테:

```
"이 폴더의 이력서 파일들을 수정 날짜 기준으로
 이력서_YYYY-MM-DD.docx 형식으로 바꿔줘"
```

결과:
```
이력서_2026-01-15.docx
이력서_2026-02-03.docx
이력서_2026-02-10.docx
```

깔끔!

**지원(주니어): 프로젝트 스크린샷 정리**

```
"스크린샷 100개를 날짜_시간.png 형식으로 바꾸고
 날짜별 폴더로 분류해줘"
```

Claude가 자동으로:
```
2026-02/
  ├── 2026-02-10_09-30.png
  ├── 2026-02-10_14-22.png
  └── ...
2026-01/
  └── ...
```

#### 💡 핵심 팁

- 파일명 패턴만 알려주면 알아서 해요
- 이미지는 내용 분석까지 가능
- 폴더 분류, 정렬, 필터링 다 됨

**Before → After를 명확히 말하면 성공률 100%**

---

### Step 2-2: CSV 분석 → 보고서

#### 실전 시나리오: 매출 데이터 지옥

민지(PM)는 매달 이래요:

1. 개발팀한테 CSV 받기
2. 엑셀 열기 (10만 줄이라 느림)
3. 피벗 테이블 만들기 (기억 안 남)
4. 차트 그리기
5. PPT로 옮기기
6. **3시간 소요**

#### Claude Code로 해결

```
너: @매출데이터.csv 이 파일 분석해서
    월별 매출 추이 리포트 만들어줘
```

Claude가:
1. CSV 파일 읽기 (10만 줄도 1초)
2. 데이터 집계
3. 추세 분석
4. 시각화 (차트 생성)
5. 보고서.md 생성

**소요 시간: 30초**

#### Katie Parrott의 실제 사례

Katie는 Every.to에서 구독 데이터를 분석해요.

**웹 ChatGPT로 시도:**
- CSV 업로드 → "파일이 너무 큽니다"
- 나눠서 업로드 → "이전 대화 기억 못함"
- **실패**

**Claude Code로 해결:**
```
"subscription_data.csv 분석해서
 1. 월간 성장률
 2. 이탈률 추이
 3. 가장 인기 있는 플랜
 이 3가지를 담은 리포트 만들어줘"
```

→ **성공!** 로컬에서 직접 처리하니까 파일 크기 제한 없음.

#### @ 기호로 파일 참조하기

Claude Code의 꿀팁:

```
너: @매출.csv @지출.csv 이 두 파일 비교해서
    손익 계산해줘
```

- `@` 붙이면 파일 자동 인식
- 여러 파일 동시 처리 가능
- 드래그 앤 드롭처럼 쓰면 돼요

#### 준호(테크리드)의 활용법

```
"@버그리포트.csv 분석해서
 1. 가장 많이 발생한 버그 top 5
 2. 미해결 버그 개수
 3. 평균 해결 시간
 정리해서 weekly_bugs.md 만들어줘"
```

매주 월요일 아침마다 실행 → 5분 만에 주간 리포트 완성.

#### 💡 핵심 정리

- CSV, Excel, JSON 다 분석 가능
- 파일 크기 제한 없음 (로컬 처리)
- `@파일명`으로 간편 참조
- 차트까지 자동 생성

**"데이터 분석 못해요" → "Claude한테 시켜요"**

---

### Step 2-3: 문서 자동 생성

#### 시나리오 1: README 자동 생성

준호는 새 프로젝트 시작할 때마다:

```
너: 이 프로젝트 README 만들어줘
```

Claude가:
1. package.json 분석 → 의존성 파악
2. src/ 폴더 구조 파악
3. 주요 파일 내용 읽기
4. README.md 자동 생성

**생성 예시:**

```markdown
# 프로젝트명

## 소개
이 프로젝트는 React + TypeScript로 만든 대시보드입니다.

## 설치
npm install

## 실행
npm run dev

## 구조
src/
  ├── components/  # React 컴포넌트
  ├── utils/       # 유틸리티 함수
  └── App.tsx      # 메인 앱

## 기술 스택
- React 18
- TypeScript 5
- Vite
```

**수동으로 쓰면 30분 → Claude는 10초**

#### 시나리오 2: 회의록 정리

민지는 회의 녹음 파일을 텍스트로 변환한 뒤:

```
너: @회의록_raw.txt 이 파일 정리해서
    1. 주요 결정사항
    2. 액션 아이템 (담당자별)
    3. 다음 회의 안건
    이렇게 구조화해서 meeting_notes.md 만들어줘
```

**결과:**

```markdown
# 2026-02-10 제품 기획 회의

## 주요 결정사항
- 다음 스프린트에 로그인 기능 우선 개발
- 디자인 시스템은 Material UI 사용

## 액션 아이템
- [ ] 지원: 로그인 API 설계 (2/15까지)
- [ ] 민수: 회원가입 UI 목업 (2/12까지)
- [ ] 수진: 마케팅 문구 초안 (2/13까지)

## 다음 회의
- 날짜: 2/17 (금) 오후 2시
- 안건: API 설계 리뷰
```

**회의 끝나자마자 5분 만에 정리 완료**

#### 시나리오 3: 코드 문서화

지원은 인수인계 받은 레거시 코드가 주석이 하나도 없어요.

```
너: src/ 폴더의 코드 분석해서
    각 함수가 뭐하는지 설명하는
    DOCUMENTATION.md 만들어줘
```

Claude가:
1. 모든 .js 파일 읽기
2. 함수 로직 분석
3. 문서 자동 생성

**결과:**

```markdown
# 코드 문서

## utils/calculate.js

### calculateTotal(items)
장바구니 아이템 배열을 받아서 총합을 계산합니다.
- 파라미터: items (배열)
- 반환: number (총 금액)

### applyDiscount(price, rate)
가격에 할인율을 적용합니다.
- 파라미터:
  - price: 원가
  - rate: 할인율 (0~1)
- 반환: 할인된 가격
```

**레거시 코드 이해 시간 80% 단축**

#### 💡 활용 팁

| 상황 | 명령 예시 |
|------|-----------|
| README 생성 | "이 프로젝트 README 만들어줘" |
| 회의록 정리 | "@회의록.txt 정리해서 마크다운으로" |
| API 문서 | "API 엔드포인트 문서 자동 생성해줘" |
| 릴리즈 노트 | "지난주 커밋 정리해서 릴리즈 노트 만들어줘" |

**핵심: 직접 쓰지 말고 시키는 감각**

---

### Step 2-4: Plan → Execute → Verify

#### Boris의 핵심 워크플로

Greg Isenberg과의 라이브 데모에서 Boris(Claude Code 창시자)가 강조한 것:

> "큰 작업은 바로 시키지 마세요.
> Plan(계획) → Execute(실행) → Verify(검증) 3단계로 나누면
> 10배 더 좋은 결과가 나옵니다."

#### 나쁜 예: 한 번에 다 시키기

```
민수: "쇼핑몰 웹사이트 만들어줘"
```

Claude가 뭘 만들지 모르겠어요. 그냥 추측해서 만들고... 민수가 원한 게 아니에요.

**결과: 3번 다시 만들기 → 시간 낭비**

#### 좋은 예: Plan → Execute → Verify

**1단계: Plan (계획 세우기)**

```
민수: "쇼핑몰 웹사이트 만들 건데, 먼저 계획 세워줘.
      어떤 페이지가 필요하고 어떤 기능이 필요한지"
```

Claude 응답:
```
계획안:
1. 페이지 구조
   - 홈페이지 (상품 목록)
   - 상품 상세
   - 장바구니
   - 결제

2. 필요 기능
   - 상품 검색
   - 장바구니 추가/삭제
   - 결제 연동 (포트원)

3. 기술 스택
   - React + TypeScript
   - 상태관리: Zustand
   - 스타일: Tailwind CSS

이렇게 진행할까요?
```

민수: "응 좋아. 근데 결제는 나중에 하고 일단 장바구니까지만"

**2단계: Execute (실행)**

```
민수: "위 계획대로 실행해줘. 단, 결제 빼고"
```

Claude가 파일 생성 시작:
```
✓ src/pages/Home.tsx 생성
✓ src/pages/ProductDetail.tsx 생성
✓ src/components/Cart.tsx 생성
✓ src/store/cartStore.ts 생성 (Zustand)
...
완료!
```

**3단계: Verify (검증)**

```
민수: "잘 동작하는지 테스트해줘"
```

Claude가:
1. 개발 서버 실행
2. 주요 기능 테스트
3. 버그 발견 시 자동 수정
4. 결과 리포트

```
테스트 결과:
✓ 상품 목록 로드: 정상
✓ 장바구니 추가: 정상
✗ 장바구니 삭제: 버그 발견 → 수정 완료
✓ 재테스트: 모두 정상
```

#### Greg + Ras의 인사이트

Greg Isenberg이 Ras Mic(AI 빌더)와 대화에서:

> "10분 계획이 10배 좋은 결과를 만든다.
> 우리는 너무 빨리 '실행'부터 하려고 해요.
> Claude한테 먼저 계획 세우라고 하세요.
> AskUserQuestion 도구로 애매한 부분 물어보게 하고요."

#### 실전 비교

**시나리오: 데이터 분석 대시보드 만들기**

| 방식 | 소요 시간 | 결과 |
|------|-----------|------|
| 바로 시키기 | 2시간 | 3번 다시 만듦 → 불만족 |
| Plan → Execute → Verify | 1.5시간 | 1번에 완성 → 만족 |

**10분 계획으로 30분 절약 + 퀄리티 UP**

#### 💡 3단계 템플릿

**Plan 단계:**
```
"[작업명] 하려고 하는데, 먼저 계획 세워줘.
 필요한 단계와 기술 스택 추천해줘"
```

**Execute 단계:**
```
"위 계획대로 실행해줘.
 각 단계마다 완료되면 알려줘"
```

**Verify 단계:**
```
"잘 동작하는지 테스트하고 버그 있으면 고쳐줘"
```

#### 준호의 팁

> "저는 팀원들한테 이렇게 가르쳐요.
> '일단 Claude한테 계획 세우라고 해. 그 계획 보고 네가 수정해.
> 그 다음 실행 시켜. 그럼 시행착오가 90% 줄어든다.'"

---

## 📝 Course 3: 나만의 규칙 세우기

### Step 3-1: 왜 규칙이 필요한가

#### 매번 같은 질문 받는 지옥

지원(주니어 개발자)의 일주일:

**월요일:**
```
지원: "새 프로젝트 세팅해줘"
Claude: "패키지 매니저 npm 쓸까요? yarn? pnpm?"
지원: "npm으로"
```

**화요일:**
```
지원: "또 다른 프로젝트 세팅"
Claude: "npm? yarn? pnpm?"
지원: "아 npm이라니까!" (짜증)
```

**수요일:**
```
지원: "또..."
Claude: "npm? yarn? pnpm?"
지원: "으아아악!!!"
```

**이거 100번 반복하면 진짜 미쳐요.**

#### 규칙 = 회사 신입 온보딩

회사에 신입이 들어오면:

1. 온보딩 문서 줌
2. "우리 회사는 이렇게 일해요"
3. "코딩 스타일은 이거"
4. "배포는 이렇게"

**한 번 알려주면 끝!**

Claude Code도 똑같아요. 규칙 파일 하나 만들면:

```
프로젝트 세팅:
- npm 사용
- TypeScript 필수
- ESLint + Prettier
- 테스트는 Vitest

코딩 스타일:
- 함수형 컴포넌트만
- Props는 interface로
- 파일명은 PascalCase
```

**이제 Claude가 매번 물어보지 않아요.**

#### Boris의 "Compounding Team Memory"

Greg과의 대화에서 Boris가 한 말:

> "CLAUDE.md는 '팀의 축적되는 기억'이에요.
> 실수할 때마다 규칙 추가하면,
> 같은 실수를 영원히 안 해요.
> 이게 AI 비서를 진짜 내 비서로 만드는 방법입니다."

#### 실제 사례: 수진의 마케팅 규칙

수진은 매주 블로그 글을 써요. 예전엔:

```
수진: "블로그 글 써줘"
Claude: "어떤 톤으로 쓸까요? 존댓말? 반말?"
수진: "반말로, 친근하게"
Claude: "분량은?"
수진: "1500자 정도"
Claude: "SEO 키워드는?"
수진: "아... 그건 내가 생각 안 했는데..."
```

**매번 20분 대화 → 규칙 작성 후:**

```markdown
# 블로그 작성 규칙
- 톤: 반말, 친근한 친구처럼
- 분량: 1200~1500자
- 구조: 훅 → 문제 → 해결 → CTA
- SEO: 제목에 키워드 필수 포함
- 이미지: 최소 3개 제안
```

이제 "블로그 글 써줘" 한 마디면 끝!

#### 💡 규칙이 필요한 신호

- [ ] Claude가 같은 질문 3번 이상 물어봄
- [ ] "아까 말했잖아!" 라고 생각한 적 있음
- [ ] 프로젝트마다 같은 세팅 반복
- [ ] 협업자가 "이거 어떻게 해요?" 자주 물음

**하나라도 해당되면 → 규칙 만들 때!**

---

### Step 3-2: CLAUDE.md 만들기

#### 프로젝트 루트에 파일 하나 만들기

```bash
# 프로젝트 폴더에서
touch CLAUDE.md
```

이 파일에 규칙을 쓰면, Claude가 자동으로 읽고 따릅니다.

#### 복붙 템플릿 1: 취준생용

```markdown
# Claude Code 프로젝트 규칙

## 나는 누구?
취업 준비생. 코딩 경험 거의 없음.

## 프로젝트 목적
포트폴리오 웹사이트 만들기

## 기술 스택
- HTML, CSS, JavaScript (기본만)
- React 쓰지 마 (어려워)
- 배포: GitHub Pages

## 코딩 스타일
- 주석 많이 달아줘 (초보라서)
- 변수명 한국어로 써도 됨 (이해 쉽게)
- 복잡한 코드 쓰지 마

## 파일 구조
portfolio/
  ├── index.html
  ├── style.css
  ├── script.js
  └── images/

## 자주 하는 실수
- 세미콜론 빼먹음 → 자동으로 추가해줘
- 이미지 경로 틀림 → 체크해줘
```

#### 복붙 템플릿 2: 마케터용

```markdown
# 마케팅 자동화 프로젝트

## 내 역할
마케터 (코딩 몰라요)

## 주요 작업
- 블로그 글 작성
- SNS 콘텐츠 생성
- 데이터 분석 리포트

## 블로그 작성 규칙
- 톤: 반말, 20대 타겟
- 분량: 1200~1500자
- 구조:
  1. 훅 (질문으로 시작)
  2. 공감 (독자 고민)
  3. 해결책 (3가지)
  4. CTA
- SEO: 키워드 자연스럽게 3회 포함

## 데이터 분석
- CSV 파일 → 시각화 자동
- 차트 색상: 브랜드 컬러 (#FF6B6B)
- 리포트는 항상 마크다운

## 금지 사항
- 코드 보여주지 마 (이해 못 함)
- 결과만 알려줘
```

#### 복붙 템플릿 3: 개발자용

```markdown
# 프로젝트 개발 규칙

## 기술 스택
- TypeScript (strict mode)
- React 18 + Vite
- 상태관리: Zustand
- 스타일: Tailwind CSS
- 테스트: Vitest + Testing Library

## 코딩 컨벤션
- 함수형 컴포넌트만
- Props는 interface로 정의
- 파일명: PascalCase (컴포넌트), camelCase (유틸)
- 절대 경로: @/ 사용 (vite.config alias)

## 프로젝트 구조
src/
  ├── components/  # 재사용 컴포넌트
  ├── pages/       # 페이지
  ├── hooks/       # 커스텀 훅
  ├── utils/       # 유틸 함수
  ├── store/       # Zustand 스토어
  └── types/       # 타입 정의

## 커밋 메시지
- feat: 새 기능
- fix: 버그 수정
- refactor: 리팩토링
- docs: 문서
- test: 테스트

## 테스트 필수
- 새 컴포넌트 만들면 테스트도 함께
- 커버리지 80% 이상 유지

## 배포 전 체크리스트
- [ ] 테스트 통과
- [ ] ESLint 에러 없음
- [ ] 빌드 성공
- [ ] 라이트하우스 90점 이상
```

#### 규칙 추가하는 타이밍

Boris의 "Never Repeat Feedback" 루프:

1. Claude가 뭔가 잘못함
2. 피드백 줌
3. **즉시 CLAUDE.md에 추가**
4. 같은 실수 영원히 안 함

**예시:**

```
지원: "왜 yarn으로 설치했어? npm 쓰라고!"
→ CLAUDE.md에 추가:
  ## 패키지 매니저
  - 항상 npm 사용
  - yarn, pnpm 쓰지 마
```

다음부터는 자동으로 npm 씁니다.

#### 💡 핵심 정리

- CLAUDE.md = 프로젝트 규칙서
- 실수할 때마다 규칙 추가
- 복붙 템플릿으로 시작 → 커스터마이징
- "한 번 말하면 평생 기억" 시스템

---

### Step 3-3: 전역 규칙 vs 프로젝트 규칙

#### 두 가지 규칙 파일

**1. 전역 규칙 (모든 프로젝트 공통)**
```
~/.claude/CLAUDE.md
```

**2. 프로젝트 규칙 (이 프로젝트만)**
```
./CLAUDE.md
```

#### 우선순위

```
프로젝트 CLAUDE.md > 전역 CLAUDE.md
```

**예시:**

전역 규칙:
```markdown
## 선호 언어
- Python
```

프로젝트 A의 CLAUDE.md:
```markdown
## 선호 언어
- JavaScript (이 프로젝트는 웹)
```

→ 프로젝트 A에서는 JavaScript 우선!

#### 전역 규칙 예시

준호는 모든 프로젝트에서 공통으로:

```markdown
# 내 개발 스타일 (전역)

## 커밋 메시지
항상 Conventional Commits 사용

## 에러 처리
- try-catch 필수
- 에러 로그는 console.error

## 코드 리뷰
- 변경 사항 설명 자세히
- 영향받는 파일 목록

## 문서화
- README는 항상 최신 유지
- 함수에 JSDoc 주석

## 보안
- API 키는 환경변수
- .env는 .gitignore에
```

이걸 `~/.claude/CLAUDE.md`에 저장하면,
**모든 프로젝트에서 자동 적용!**

#### 프로젝트별 규칙 예시

프로젝트 A (쇼핑몰):
```markdown
# 쇼핑몰 프로젝트 규칙

## 기술 스택
- React + TypeScript
- 결제: 포트원
- 배포: Vercel

## 비즈니스 로직
- 재고 0이면 "품절" 표시
- 할인율 최대 50%
- 무료배송 3만원 이상
```

프로젝트 B (블로그):
```markdown
# 블로그 프로젝트 규칙

## 기술 스택
- Next.js (SSG)
- 배포: Netlify

## 콘텐츠 규칙
- 포스트는 MDX
- 이미지는 WebP로 자동 변환
- 메타 태그 자동 생성
```

#### settings.json으로 권한 관리

`.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "read:*",
      "write:src/*",
      "execute:npm"
    ],
    "deny": [
      "write:.env",
      "execute:rm -rf"
    ]
  }
}
```

**간단 설명:**
- `allow`: 허용 목록
- `deny`: 금지 목록

**자주 쓰는 설정:**

```json
{
  "permissions": {
    "deny": [
      "write:.env",        // API 키 보호
      "write:node_modules/*", // 패키지 덮어쓰기 방지
      "execute:rm -rf",    // 위험한 삭제 방지
      "execute:sudo"       // 관리자 권한 방지
    ]
  }
}
```

#### 민수의 실전 활용

전역 규칙 (`~/.claude/CLAUDE.md`):
```markdown
# 내 작업 스타일

## 언어
- 한국어로 답변
- 코드 주석도 한국어

## 설명 스타일
- 초보자 눈높이
- 비유 많이 사용
```

포트폴리오 프로젝트 (`./CLAUDE.md`):
```markdown
# 포트폴리오 사이트

## 디자인
- 미니멀 (흰색 + 파란색)
- 애니메이션 적게

## 콘텐츠
- 자기소개 짧게
- 프로젝트 3개만
```

블로그 프로젝트 (`./CLAUDE.md`):
```markdown
# 기술 블로그

## 디자인
- 다크모드
- 코드 하이라이팅

## 콘텐츠
- 튜토리얼 위주
- 예제 코드 많이
```

→ 각 프로젝트가 다른 룰을 따름!

#### 💡 선택 가이드

| 규칙 성격 | 저장 위치 |
|----------|-----------|
| 내 작업 스타일 | 전역 |
| 선호 도구 | 전역 |
| 보안 설정 | 전역 + 프로젝트 |
| 기술 스택 | 프로젝트 |
| 디자인 가이드 | 프로젝트 |
| 비즈니스 로직 | 프로젝트 |

#### 체크리스트

- [ ] 전역 CLAUDE.md 만들었나요?
- [ ] 각 프로젝트별 규칙 정리했나요?
- [ ] settings.json으로 위험한 명령 막았나요?
- [ ] 실수할 때마다 규칙 추가하고 있나요?

---

## 🎓 졸업 프로젝트

### 배운 거 다 써먹기

이제 3개 코스를 다 마쳤어요!

**복습:**
1. Claude Code 설치 → 첫 5분 체험
2. 파일 정리, CSV 분석, 문서 생성
3. Plan → Execute → Verify
4. CLAUDE.md로 나만의 규칙

### 최종 미션: 내 업무 자동화하기

**민수 (취준생):**
```
1. 이력서 3개 버전 관리
2. 자소서 자동 초안
3. 면접 예상 질문 리스트
→ 모두 Claude Code로 자동화!
```

**수진 (마케터):**
```
1. 주간 보고서 자동 생성
2. 블로그 글 초안
3. SNS 콘텐츠 일괄 생성
→ 주 15시간 절약!
```

**지원 (주니어 개발자):**
```
1. 코드 리뷰 자동화
2. 테스트 자동 생성
3. 문서 자동 업데이트
→ 야근 50% 감소!
```

### 다음 단계

더 배우고 싶다면:

1. **공식 코스**: ccforeveryone.com
2. **YouTube**: Greg Isenberg + Boris 데모
3. **커뮤니티**: Claude Code Discord

### 마지막 조언

준호의 한 마디:

> "처음엔 뭘 시켜야 할지 모르겠어요.
> 괜찮아요. 일단 '이거 귀찮은데?' 싶은 거 시켜보세요.
> 파일 정리, 이름 바꾸기, 복붙 작업...
> 그러다 보면 점점 큰 거 시키게 돼요.
> 지금 저는 Claude 없으면 일 못 해요. (진심)"

---

## 📚 참고 자료

- [ccforeveryone.com](https://ccforeveryone.com) - 인터랙티브 코스
- [Every.to - Katie Parrott](https://every.to) - 비개발자 활용법
- [Greg Isenberg YouTube](https://youtube.com/@gregisenberg) - 실전 데모
- [Anthropic Skilljar](https://anthropic.skilljar.com) - 공식 교육
- [claude.ai/download](https://claude.ai/download) - Cowork 다운로드

---

**이제 시작이에요. 한국어로 시키면 알아서 해줍니다. 🚀**

## Course 4: 반복 자동화 — Slash Command

### Step 4-1: 매일 같은 말 반복하고 있다면

**"오늘도 똑같은 부탁을..."**

지원(28, 주니어 개발자)은 매일 아침 Claude에게 이렇게 부탁합니다:

- "커밋 메시지 작성해줘"
- "README 파일 업데이트해줘"
- "코드 리뷰해줘"

3개월째 똑같은 말을 반복하다가 생각했죠. "이거... 자동화 못 하나?"

**포스트잇 비유로 이해하기**

비서 책상을 상상해보세요. 매번 "이 파일 정리해줘", "회의록 작성해줘"라고 말하는 대신, 포스트잇에 미리 적어서 책상에 붙여두면 어떨까요?

```
📌 포스트잇 1: "파일 정리하기"
   → 매일 오전 9시마다 Downloads 폴더 정리

📌 포스트잇 2: "회의록 작성"
   → 녹음 파일 받으면 자동으로 정리
```

Slash Command가 바로 이 포스트잇입니다.

**Slash Command = 한 번 적어두고 계속 쓰기**

똑같은 부탁을 계속하는 대신:
- 한 번만 적어둡니다 → `.claude/commands/commit.md` 파일에
- 이제부터는 `/commit` 이라고만 치면 됩니다
- Claude가 포스트잇을 읽고 자동으로 실행합니다

**왜 필요한가요?**

1. **시간 절약**: "오늘도 커밋 메시지 써줘, 스타일은 이렇게..." 50자 → `/commit` 7자
2. **일관성**: 매번 똑같은 품질로 작업
3. **기억 부담 없음**: 복잡한 프롬프트 외울 필요 없음

---

### Step 4-2: 첫 포스트잇 3개 만들기

**실습: 정말 간단한 명령어 3개 만들어보기**

이제 실제로 만들어볼게요. 복붙만 하면 됩니다!

#### 명령어 1: `/commit` — 커밋 메시지 자동 생성

**1단계: 폴더 만들기**

프로젝트 폴더 안에 `.claude` 폴더를 만들고, 그 안에 `commands` 폴더를 만듭니다.

```
내프로젝트/
  └── .claude/
      └── commands/  ← 여기에 명령어 파일들을 넣습니다
```

**2단계: 파일 만들기**

`.claude/commands/commit.md` 파일을 만듭니다. (파일명 = 명령어 이름!)

**3단계: 내용 복붙하기**

```markdown
---
name: commit
description: Git 커밋 메시지를 자동으로 작성합니다
---

현재 변경사항을 확인하고, 의미 있는 커밋 메시지를 작성해주세요.

## 커밋 메시지 규칙
- 첫 줄: 50자 이내로 요약
- 둘째 줄: 비우기
- 셋째 줄부터: 상세 설명
- 형식: `타입: 제목`
  - feat: 새 기능
  - fix: 버그 수정
  - docs: 문서 수정
  - style: 코드 포맷팅

## 실행 순서
1. `git status`로 변경된 파일 확인
2. `git diff`로 실제 변경 내용 확인
3. 변경 내용에 맞는 커밋 메시지 작성
4. 사용자에게 보여주기 (자동 커밋 X, 확인 먼저!)
```

**4단계: 사용하기**

이제 Claude Code에서 `/commit` 이라고 치면 됩니다!

```
You: /commit

Claude: 변경사항을 확인했습니다.

커밋 메시지:
feat: 사용자 로그인 기능 추가

- JWT 토큰 기반 인증 구현
- 로그인 폼 UI 추가
- 세션 유지 기능 추가
```

---

#### 명령어 2: `/readme` — README 자동 작성

`.claude/commands/readme.md` 파일을 만들고:

```markdown
---
name: readme
description: 프로젝트 README.md 파일을 자동으로 작성합니다
---

프로젝트 구조와 코드를 분석해서 README.md 파일을 작성해주세요.

## 포함할 내용
1. 프로젝트 제목과 한 줄 설명
2. 주요 기능 (3-5개)
3. 설치 방법
4. 사용 방법 (코드 예시 포함)
5. 기술 스택
6. 라이선스

## 작성 스타일
- 초보자도 이해할 수 있게
- 코드 블록은 언어 명시 (```python, ```javascript)
- 이모지 적절히 사용 (🚀 📦 ⚙️)

## 실행 순서
1. 프로젝트 루트의 주요 파일 확인 (package.json, requirements.txt 등)
2. src/ 또는 주요 코드 폴더 구조 분석
3. README.md 작성 (이미 있으면 개선)
```

**사용 예시:**

```
You: /readme

Claude: README.md를 작성했습니다!

# 🎯 할일 관리 앱

간단하고 직관적인 투두리스트 애플리케이션

## ✨ 주요 기능
- ✅ 할일 추가/삭제/완료
- 📅 마감일 설정
- 🏷️ 카테고리별 분류
- 💾 로컬 스토리지 자동 저장

## 🚀 설치 방법
...
```

---

#### 명령어 3: `/review` — 코드 리뷰

`.claude/commands/review.md` 파일을 만들고:

```markdown
---
name: review
description: 작성한 코드를 리뷰합니다
---

최근 작성한 코드를 리뷰해주세요.

## 체크 포인트
1. **버그 가능성**: 에러 날 수 있는 코드
2. **가독성**: 이해하기 어려운 부분
3. **성능**: 비효율적인 부분
4. **보안**: 위험한 코드 (하드코딩된 비밀번호 등)

## 리뷰 형식
각 파일별로:
- ✅ 좋은 점 1-2개
- ⚠️ 개선할 점 1-3개
- 📝 수정 제안 (구체적인 코드 포함)

## 톤
- 친절하고 건설적으로
- "잘못했다" 대신 "이렇게 하면 더 좋아요"
```

**사용 예시:**

```
You: /review

Claude: 최근 변경된 파일들을 리뷰했습니다.

## src/utils/validation.js

✅ 좋은 점:
- 입력값 검증 로직이 명확합니다

⚠️ 개선할 점:
- 빈 문자열 체크가 없어요. 사용자가 공백만 입력하면 통과됩니다.

📝 수정 제안:
function validateEmail(email) {
  if (!email || email.trim() === '') {  // ← 이 부분 추가
    return false;
  }
  ...
}
```

---

**핵심 정리:**

- 파일명 = 명령어 이름 (`commit.md` → `/commit`)
- `.claude/commands/` 폴더에 마크다운 파일로 저장
- YAML 헤더(---로 감싼 부분)에 이름과 설명
- 본문에 Claude에게 시킬 일을 자세히 적기

---

### Step 4-3: 실전 — 마케터의 자동화

**수진(32, 마케터)의 매일 반복 작업**

수진은 코딩을 모르지만, Claude Code로 마케팅 업무를 자동화했습니다.

**Before: 매일 3시간씩 반복**

1. 카드뉴스 텍스트 10개 작성 → 1시간
2. SNS 캡션 변형 5개 → 30분
3. 블로그 제목 테스트 20개 → 1시간
4. 경쟁사 분석 보고서 → 30분

**After: 명령어 3개로 10분 완성**

```
/cardnews
/caption
/titles
```

**실제 명령어: `/cardnews`**

`.claude/commands/cardnews.md`:

```markdown
---
name: cardnews
description: 카드뉴스 텍스트를 10장 분량으로 자동 생성합니다
---

주제를 입력받아서 Instagram 카드뉴스용 텍스트를 생성해주세요.

## 입력
$ARGUMENTS  (예: "ChatGPT 활용법")

## 출력 형식
### 카드 1 (표지)
- 후킹 제목 (10자 이내, 강렬하게)
- 부제목 (20자 이내, 구체적 혜택)

### 카드 2-9 (본문)
각 카드마다:
- 핵심 메시지 1개 (15자 이내)
- 설명 2-3줄 (100자 이내)
- 이모지 적절히 사용

### 카드 10 (마무리)
- 행동 유도 문구
- 계정 태그

## 톤앤매너
- 20-30대 타겟
- 친근하지만 전문적
- 실용적 정보 중심
```

**사용 예시:**

```
You: /cardnews AI 이력서 작성법

Claude: 카드뉴스 10장을 생성했습니다!

### 카드 1 (표지)
🎯 AI로 이력서 10분 완성
합격률 3배 높이는 비법 공개

### 카드 2
💡 핵심: 키워드 최적화
채용 담당자가 찾는 단어를
AI가 자동으로 추천해줘요

### 카드 3
📝 경력 기술의 함정
"~했습니다" ❌
"~하여 매출 20% 증가" ✅
...
```

---

**변수 받기: `$ARGUMENTS`**

명령어에 인자를 넘기고 싶을 때:

```markdown
---
name: translate
description: 텍스트를 번역합니다
---

다음 텍스트를 한국어로 번역해주세요:

$ARGUMENTS
```

**사용:**

```
You: /translate Hello, how are you?

Claude: 번역:
안녕하세요, 어떻게 지내세요?
```

---

**실제 사례: Katie Parrott의 `/help-me-market`**

Every.to의 마케터 Katie는 `/help-me-market` 명령어를 만들었습니다:

1. 최근 커밋 히스토리 분석
2. 새로운 기능 파악
3. 마케팅 카피 3가지 버전 자동 생성 (트위터용, 블로그용, 이메일용)

명령어 하나로 1시간 작업이 2분으로 줄었습니다.

---

**당신만의 명령어 만들기**

**질문 체크리스트:**

1. 이 작업을 일주일에 3번 이상 하나요? → 명령어 만들 가치 있음
2. 매번 비슷한 프롬프트를 쓰나요? → 명령어로 저장하세요
3. 설명하기 복잡한가요? → 명령어 파일에 상세히 적어두세요

**예시 아이디어:**

- `/meeting` → 회의록 자동 정리
- `/email` → 이메일 초안 작성
- `/test` → 코드 테스트 자동 생성
- `/deploy` → 배포 전 체크리스트 실행

---

## Course 5: 외부 연결 — MCP Server

### Step 5-1: 비서가 밖에 나가서 복사해오는 비효율

**"왜 매번 내가 복붙을 해줘야 하지?"**

민지(30, PM)의 하루:

1. Notion에서 회의록 복사
2. Claude에게 붙여넣기 → "이거 요약해줘"
3. Slack에서 대화 복사
4. Claude에게 붙여넣기 → "액션 아이템 정리해줘"
5. Google Sheets에서 데이터 복사...

**직통 전화 비유**

지금은 이렇게 일합니다:

```
당신 → (밖에 나가서 Notion 열기)
     → (복사)
     → (돌아와서 Claude에게 붙여넣기)
```

MCP를 설치하면:

```
당신 → "Claude, Notion에서 회의록 가져와줘"
     → Claude가 직접 Notion에 전화해서 가져옴
```

**MCP = Model Context Protocol**

- Claude가 외부 서비스(Notion, Slack, GitHub 등)에 직접 접근할 수 있게 해주는 기술
- 비서 책상에 외부 업체 직통 전화를 설치하는 것과 같음
- 당신은 복붙 노동에서 해방됨

---

**실제 사례: Boris의 영수증 정리**

Boris(Greg의 동료)가 Claude Code Cowork 모드로 시연한 내용:

**작업**: 영수증 사진 30장 → Google Sheets로 정리

**Before (수동):**
1. 사진 하나씩 열기
2. 날짜, 금액, 카테고리 읽기
3. 엑셀에 입력
4. 30번 반복... (소요 시간: 2시간)

**After (MCP 사용):**
1. "이 폴더의 영수증들을 정리해서 Google Sheets에 넣어줘"
2. Claude가 자동으로:
   - 사진 읽기 (Vision)
   - 데이터 추출
   - Google Sheets에 직접 작성
3. 소요 시간: 10분

---

### Step 5-2: Notion 연결하기

**실습: Notion MCP 설치**

가장 많이 쓰는 Notion을 연결해봅시다.

#### 1단계: Notion Integration 만들기

**Notion 웹사이트에서:**

1. https://www.notion.so/my-integrations 접속
2. "New integration" 클릭
3. 이름 입력 (예: "Claude Code")
4. 기본 설정 그대로 → Submit
5. **Internal Integration Token** 복사 (나중에 사용)

---

#### 2단계: `.mcp.json` 파일 만들기

프로젝트 폴더 루트에 `.mcp.json` 파일을 만듭니다.

**전체 코드 (복붙하세요):**

```json
{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-notion"
      ],
      "env": {
        "NOTION_API_KEY": "여기에_아까_복사한_토큰_붙여넣기"
      }
    }
  }
}
```

**설명:**
- `"notion"`: MCP 서버 이름 (원하는 대로 지을 수 있음)
- `"command": "npx"`: Node.js 패키지 실행 도구
- `"args"`: Notion MCP 서버 패키지 이름
- `"env"`: 환경변수 (여기에 토큰 넣기)

---

#### 3단계: Notion 페이지 공유하기

**중요**: Integration에 권한을 줘야 합니다!

1. Notion에서 공유하고 싶은 페이지 열기
2. 우측 상단 "Share" 클릭
3. "Invite" → 아까 만든 Integration 이름 검색
4. 추가!

---

#### 4단계: 연결 확인

Claude Code를 재시작한 후:

```
You: Notion에서 "회의록" 페이지 내용 가져와줘

Claude: (Notion MCP 서버에 요청)

"2024년 1월 15일 회의록

참석자: 민지, 준호, 지원
...
"
```

**복붙 없이 바로 가져왔습니다!**

---

**활용 예시:**

```
You: Notion의 "프로젝트 로드맵" 페이지를 읽고, 이번 주 할 일만 추려줘

Claude: 이번 주 할 일:
- [ ] 로그인 UI 수정
- [ ] 데이터베이스 마이그레이션
- [ ] 버그 3건 수정
```

```
You: Notion에 새 페이지 만들어줘. 제목은 "1월 회고"

Claude: (Notion에 페이지 생성)
완료했습니다! 페이지 링크: https://notion.so/...
```

---

**민지(30, PM)의 사례:**

**Before:**
- 개발팀 Slack에서 진행 상황 물어보기 → 10분 대기
- 개발자가 Notion 링크 보내줌 → 복사 → Claude에 붙여넣기

**After:**
- "Claude, Notion의 스프린트 보드에서 진행 중인 작업 요약해줘"
- 1분 완료

**시간 절약**: 하루 30분 → 주당 2.5시간 → 월 10시간

---

### Step 5-3: 인기 연결 3개

#### 1. GitHub MCP — 이슈, PR 자동 관리

**왜 필요한가요?**

- 이슈 확인하려고 브라우저 열기 귀찮음
- PR 코멘트 읽고 요약하기 귀찮음

**설치:**

`.mcp.json`에 추가:

```json
{
  "mcpServers": {
    "notion": { ... },
    "github": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_TOKEN": "여기에_GitHub_Personal_Access_Token"
      }
    }
  }
}
```

**GitHub Token 받기:**

1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token
4. 권한: repo, read:org 체크
5. 생성 → 토큰 복사

**사용 예시:**

```
You: GitHub에서 열린 이슈 3개만 요약해줘

Claude:
#12 로그인 버튼 안 눌림 (버그, 2시간 전)
#11 다크모드 지원 요청 (기능, 1일 전)
#10 속도 느림 (성능, 3일 전)
```

```
You: PR #5에 코멘트 달아줘. "LGTM! 머지해도 좋습니다."

Claude: (GitHub PR에 코멘트 작성 완료)
```

---

#### 2. Playwright MCP — 웹 자동화

**왜 필요한가요?**

- 매일 같은 웹사이트 방문해서 데이터 복사
- 스크린샷 찍기 귀찮음
- 반복 클릭 작업 자동화

**설치:**

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@executeautomation/playwright-mcp-server"
      ]
    }
  }
}
```

*참고: Playwright는 토큰 불필요*

**사용 예시:**

```
You: https://news.ycombinator.com 에서 상위 5개 기사 제목 가져와줘

Claude: (Playwright로 웹사이트 접속)

1. Show HN: I built a tool to...
2. Ask HN: How do you...
3. New AI model beats GPT-4
4. Y Combinator W24 batch
5. The end of Moore's Law
```

```
You: Claude.ai 홈페이지 스크린샷 찍어줘

Claude: (스크린샷 저장)
screenshot.png 저장 완료!
```

---

#### 3. Google Drive MCP — 문서 읽기/쓰기

**설치:**

```json
{
  "mcpServers": {
    "gdrive": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-gdrive"
      ],
      "env": {
        "GOOGLE_APPLICATION_CREDENTIALS": "경로/credentials.json"
      }
    }
  }
}
```

**사용 예시:**

```
You: Google Drive의 "Q4 보고서" 문서 읽고 핵심 3줄 요약

Claude:
1. 매출 전년 대비 15% 증가
2. 신규 고객 1,200명 확보
3. 다음 분기 목표: 해외 진출
```

---

**초보자 팁:**

1. **처음엔 하나만**: Notion 또는 GitHub 하나만 연결하고 익숙해지기
2. **토큰 보안**: `.mcp.json`을 `.gitignore`에 추가 (토큰 유출 방지)
3. **테스트**: 간단한 명령으로 먼저 테스트 ("Notion 페이지 목록 보여줘")

---

## Course 6: 팀 구성 — Subagent & Skill & Hook

### Step 6-1: 비서 혼자 다 하게 놔두지 마세요

**"왜 Claude가 가끔 실수하지?"**

준호(34, 테크리드)는 Claude에게 블로그 글을 시켰습니다:

```
You: AI 트렌드 블로그 글 써줘. 3,000자, SEO 최적화, 코드 예시 포함.

Claude: (작성...)

결과:
- 내용은 좋은데... SEO 키워드가 어색함
- 코드 예시는 있는데... 최신 버전이 아님
- 분량은 맞는데... 흐름이 매끄럽지 않음
```

**문제**: Claude 혼자 모든 역할(리서처, 작가, 편집자, SEO 전문가)을 하려니 무리

**해결**: 전문가 팀을 구성하세요

---

**전문 직원 비유**

**Before: 비서 혼자**

```
비서: "블로그 글 써야 하니까... 리서치도 하고, 초안도 쓰고, 편집도 하고, SEO도 챙기고..."
→ 한 사람이 4가지 일 = 품질 저하
```

**After: 전문가 팀**

```
리서처: "최신 자료 조사 완료!"
작가: "초안 작성 완료!"
편집자: "문장 다듬기 완료!"
SEO 전문가: "키워드 최적화 완료!"
→ 각자 전문 분야 = 품질 상승
```

---

**Slash Command vs Subagent**

| 구분 | Slash Command | Subagent |
|------|---------------|----------|
| 비유 | 포스트잇 메모 | 전문 직원 |
| 복잡도 | 간단 (1-2 단계) | 복잡 (여러 단계, 판단 필요) |
| 예시 | "/commit" | "코드 리뷰 후 개선안 제시" |
| 파일 | `.md` 하나 | `.md` + 설정 |

---

**ccforeveryone.com의 인사이트**

Nick(ccforeveryone.com 강사)의 조언:

> "Claude에게 모든 걸 시키지 마세요. 대신 전문 에이전트를 만들어서 각자 잘하는 일만 시키세요. 품질이 3배 좋아집니다."

**실제 사례: 블로그 작성 팀**

1. **Researcher** (리서치 전문): 최신 자료 수집, 사실 확인
2. **Writer** (작성 전문): 초안 작성, 스토리텔링
3. **Editor** (편집 전문): 문장 다듬기, 흐름 조정
4. **SEO Specialist** (SEO 전문): 키워드 최적화, 메타 태그

---

### Step 6-2: 코드 리뷰 직원 고용하기

**실습: 자동 코드 리뷰어 만들기**

준호(34, 테크리드)는 주니어 개발자 3명의 코드를 매일 리뷰합니다. 하루 2시간씩 소요.

"자동으로 1차 리뷰해주는 직원이 있으면..."

#### 1단계: 파일 만들기

`.claude/agents/code-reviewer.md` 파일 생성

#### 2단계: 내용 작성 (복붙하세요)

```markdown
---
name: code-reviewer
description: 코드를 리뷰하고 개선 제안을 합니다. 파일이 변경되면 PROACTIVELY 실행됩니다.
tools:
  - Read
  - Grep
  - Glob
model: claude-sonnet-4-5
---

You are an expert code reviewer.

## Your role

When code files are modified, you automatically review them.

## Review checklist

1. **Bugs**: Potential errors or exceptions
2. **Readability**: Hard-to-understand code
3. **Performance**: Inefficient algorithms or patterns
4. **Security**: Hardcoded secrets, SQL injection risks
5. **Best practices**: Outdated patterns, anti-patterns

## Output format

For each file:

### ✅ Good points (1-2 items)
- What's done well

### ⚠️ Issues (1-3 items)
- What needs improvement
- Why it's a problem

### 📝 Suggestions (with code)
- Concrete fix with code example

## Tone

- Friendly and constructive
- Focus on "here's a better way" not "you did it wrong"
- Explain WHY, not just WHAT
```

---

**설명:**

**`name`**: 에이전트 이름 (파일명과 같아야 함)

**`description`**: 이 에이전트가 하는 일 + 언제 실행되는지
- "PROACTIVELY" = 자동으로 실행 (사용자가 부르지 않아도)

**`tools`**: 이 에이전트가 사용할 수 있는 도구
- `Read`: 파일 읽기
- `Grep`: 텍스트 검색
- `Glob`: 파일 찾기
- 중요: 수정 권한 없음 (안전하게 읽기만)

**`model`**: 사용할 AI 모델
- `claude-sonnet-4-5`: 빠르고 저렴 (일상 작업용)
- `claude-opus-4-6`: 느리지만 최고 품질 (중요한 작업용)

---

#### 3단계: 사용하기

**자동 실행:**

코드를 수정하면 자동으로 리뷰가 시작됩니다!

```
You: (src/auth.js 파일 수정)

[Code Reviewer 자동 실행]

## src/auth.js 리뷰

### ✅ 좋은 점
- JWT 토큰 검증 로직이 명확합니다

### ⚠️ 문제점
- 비밀번호를 평문으로 비교하고 있습니다
- 보안에 매우 취약합니다

### 📝 수정 제안

function verifyPassword(input, stored) {
  // ❌ 현재 코드
  return input === stored;

  // ✅ 개선안: bcrypt 사용
  const bcrypt = require('bcrypt');
  return bcrypt.compare(input, stored);
}
```

---

**수동 호출:**

원할 때 직접 부를 수도 있습니다:

```
You: @code-reviewer src/utils/ 폴더 전체 리뷰해줘

Claude: (code-reviewer 에이전트 실행)
```

---

**준호의 결과:**

- **Before**: 주니어 3명 코드 리뷰 → 하루 2시간
- **After**: 1차 자동 리뷰 → 준호는 심각한 이슈만 확인 → 하루 30분
- **시간 절약**: 주당 7.5시간 → 월 30시간

---

### Step 6-3: Skill — 여러 직원이 공유하는 능력

**Subagent vs Skill 차이**

**Subagent = 전문 직원** (역할 중심)
- 코드 리뷰어
- 블로그 작가
- SEO 전문가

**Skill = 능력** (작업 중심)
- PPT 만들기 능력 → 마케터도 쓰고, PM도 쓰고
- 데이터 분석 능력 → 개발자도 쓰고, 분석가도 쓰고

---

**예시: 카드뉴스 생성 능력**

수진(32, 마케터)은 매주 카드뉴스를 만듭니다.

**문제**:
- 디자이너에게 의뢰 → 3일 대기
- 직접 만들기 → 디자인 실력 부족

**해결**: "카드뉴스 생성" Skill

---

#### Skill 구조

```
.claude/skills/cardnews-generator/
├── SKILL.md           # Skill 설명서 (Claude가 읽음)
├── scripts/           # 실행 스크립트
│   └── generate.py
├── templates/         # 템플릿 파일
│   └── card-template.html
└── output/            # 결과물 저장
```

---

#### 실습: 간단한 Skill 만들기

**1단계: 폴더 구조 만들기**

```bash
.claude/skills/title-generator/
├── SKILL.md
└── scripts/
    └── generate_titles.py
```

**2단계: SKILL.md 작성**

```markdown
---
name: title-generator
description: 블로그/영상 제목을 20개 생성합니다
---

This skill generates 20 catchy titles for blog posts or videos.

## Usage

User provides:
- Topic
- Target audience
- Tone (professional / casual / funny)

## Process

1. Read input from user
2. Run `scripts/generate_titles.py`
3. Return 20 titles

## Output format

Numbered list:
1. Title option 1
2. Title option 2
...
20. Title option 20
```

---

**3단계: 스크립트 작성**

`scripts/generate_titles.py`:

```python
import sys
import json

def generate_titles(topic, audience, tone):
    """제목 생성 로직"""

    # 템플릿 기반 생성
    templates = [
        f"{topic} 완전 정복 가이드",
        f"{audience}를 위한 {topic} 비법",
        f"3분 안에 이해하는 {topic}",
        # ... 20개
    ]

    return templates[:20]

if __name__ == "__main__":
    # Claude가 JSON으로 입력을 전달
    input_data = json.loads(sys.argv[1])

    titles = generate_titles(
        input_data["topic"],
        input_data["audience"],
        input_data["tone"]
    )

    # 결과 출력
    for i, title in enumerate(titles, 1):
        print(f"{i}. {title}")
```

---

**4단계: 사용하기**

```
You: /title-generator 주제는 "Claude Code 활용법", 타겟은 "개발자", 톤은 "전문적"

Claude: (Skill 실행)

제목 20개 생성 완료:

1. Claude Code 완전 정복 가이드
2. 개발자를 위한 Claude Code 비법
3. 3분 안에 이해하는 Claude Code
4. Claude Code로 생산성 3배 높이기
...
20. 2024년 필수 도구: Claude Code
```

---

**실전 Skill 예시: `cardnews-generator`**

수진(32, 마케터)이 실제로 사용하는 Skill:

**입력**: 주제 + 타겟 연령대

**처리**:
1. AI로 텍스트 10장 생성
2. Canva API로 이미지화
3. Instagram 비율 (1080x1080) 저장

**출력**: 카드뉴스 10장 (PNG 파일)

**Before**: 디자이너 의뢰 → 3일 대기
**After**: Skill 실행 → 5분 완성

---

**Greg+Boris의 조언:**

> "반복 작업은 무조건 Skill로 만드세요. 한 번 만들면 평생 씁니다. 시간 투자 대비 효율이 가장 좋아요."

---

### Step 6-4: Hook — 자동 루틴

**"파일 저장하면 자동으로 포맷팅 되면 좋겠다"**

**Hook = "~하면 ~해줘" 자동화**

---

**예시: 파일 저장 시 자동 포맷팅**

`.claude/settings.json`:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "if": "tool === 'Edit' || tool === 'Write'",
        "then": "run prettier to format the edited file"
      }
    ]
  }
}
```

**설명:**
- `PostToolUse`: 도구 사용 후 실행
- `if`: 조건 (Edit 또는 Write 도구 사용 시)
- `then`: 실행할 작업 (Prettier로 포맷팅)

---

**다른 예시:**

**1. 커밋 전 자동 테스트**

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "if": "tool === 'Bash' && command.includes('git commit')",
        "then": "run npm test first"
      }
    ]
  }
}
```

**2. 새 파일 생성 시 자동 라이선스 추가**

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "if": "tool === 'Write' && file.endsWith('.js')",
        "then": "add MIT license header to the file"
      }
    ]
  }
}
```

---

**초보자 팁:**

Hook은 고급 기능입니다. 나중에 필요할 때 배워도 됩니다!

**언제 Hook이 필요한가요?**

- [ ] 같은 작업을 파일마다 반복하고 있다
- [ ] "깜빡하고 안 했다가 문제 생긴 적"이 있다
- [ ] 자동화하면 실수가 줄어든다

해당 사항 없으면 → Hook 없이도 충분합니다.

---

## Course 7: 실전 프로젝트

### Step 7-1: 프로젝트 A — 영수증 정리 자동화

**민지(30, PM)의 문제:**

매달 말일, 경비 정리 지옥:

1. 영수증 사진 30장
2. 하나씩 열어서 날짜, 금액, 카테고리 확인
3. 엑셀에 입력
4. 2시간 소요 😭

**"이거... 자동화 안 될까?"**

---

#### 프로젝트 목표

**입력**: 영수증 사진 폴더
**출력**: Google Sheets에 자동 정리

| 날짜 | 금액 | 카테고리 | 가게명 |
|------|------|----------|--------|
| 2024-01-15 | 15,000 | 식비 | 스타벅스 |
| 2024-01-16 | 8,500 | 교통비 | 택시 |
| ... | ... | ... | ... |

---

#### 1단계: 준비물

**필요한 것:**

1. Claude Code 설치 ✅
2. Google Sheets MCP 연결 (Course 5 참고)
3. 영수증 사진들 (jpg, png)

---

#### 2단계: 프롬프트 작성

**실제 프롬프트 (복붙하세요):**

```
receipts/ 폴더에 영수증 사진들이 있어.

다음 작업을 해줘:

1. 각 사진을 읽고 다음 정보 추출:
   - 날짜
   - 금액
   - 가게명
   - 카테고리 (식비, 교통비, 사무용품 등 자동 분류)

2. Google Sheets에 새 시트 만들기
   - 제목: "2024년 1월 경비"
   - 컬럼: 날짜 | 금액 | 카테고리 | 가게명

3. 추출한 데이터를 시트에 입력

4. 완료되면 시트 링크 알려줘
```

---

#### 3단계: Claude 실행 (Plan 모드)

```
You: (위 프롬프트 입력)

Claude: 계획을 세우겠습니다.

## 계획

1. receipts/ 폴더 확인 → 30개 파일 발견
2. 각 이미지 Vision으로 읽기
3. GPT-4V로 텍스트 추출
4. 데이터 구조화
5. Google Sheets 생성
6. 데이터 입력

실행할까요? (yes/no)
```

```
You: yes

Claude: (실행 시작)

[1/30] receipt_001.jpg 처리 중...
  → 2024-01-15, 15,000원, 스타벅스, 식비

[2/30] receipt_002.jpg 처리 중...
  → 2024-01-16, 8,500원, 카카오택시, 교통비

...

[30/30] 완료!

Google Sheets 생성 완료:
https://docs.google.com/spreadsheets/d/abc123...

30건 중 30건 성공, 0건 실패.
```

---

#### 4단계: 결과 확인

**Google Sheets를 열면:**

| 날짜 | 금액 | 카테고리 | 가게명 |
|------|------|----------|--------|
| 2024-01-15 | 15,000 | 식비 | 스타벅스 |
| 2024-01-16 | 8,500 | 교통비 | 카카오택시 |
| 2024-01-17 | 12,000 | 식비 | 김밥천국 |
| ... | ... | ... | ... |

**자동 합계까지!**

```
총 경비: 523,500원
식비: 320,000원
교통비: 150,000원
사무용품: 53,500원
```

---

**Before vs After**

| 구분 | Before (수동) | After (자동) |
|------|---------------|--------------|
| 소요 시간 | 2시간 | 10분 |
| 실수 | 3-5건 | 0건 |
| 스트레스 | 높음 😭 | 낮음 😊 |

---

**Boris의 실제 데모:**

Greg의 동료 Boris가 Claude Code Cowork 모드로 시연한 내용이 바로 이겁니다.

**핵심 인사이트:**

1. **Vision 활용**: 이미지에서 텍스트 자동 인식
2. **MCP 연결**: Google Sheets 직접 작성
3. **Plan→Execute→Verify**: 단계별 진행, 실수 없음

---

### Step 7-2: 프로젝트 B — 포트폴리오 사이트 만들기

**민수(26, 취준생)의 문제:**

취업 준비 중인데 포트폴리오 사이트가 없음:

- 디자인 못함
- 코딩 못함 (HTML/CSS 조금만 아는 수준)
- 돈 없음 (Wix 유료 버전 부담)

**"무료로 멋진 포트폴리오 사이트 만들 수 없을까?"**

---

#### 프로젝트 목표

**입력**: 이력서 정보 + 프로젝트 설명
**출력**: 반응형 포트폴리오 웹사이트 (React + Tailwind)

**기능:**
- 자기소개
- 프로젝트 카드 (3-5개)
- 기술 스택
- 연락처

---

#### 1단계: 초기 프롬프트

**ccforeveryone.com Module 2 (Vibe Coding) 기반**

```
포트폴리오 웹사이트를 만들어줘.

요구사항:
- React + Tailwind CSS 사용
- 반응형 (모바일/PC 모두 지원)
- 섹션: Hero, About, Projects, Skills, Contact
- 다크모드 지원
- 애니메이션 (부드러운 스크롤, Fade-in)

내 정보:
- 이름: 김민수
- 직업: 프론트엔드 개발자 지망생
- 프로젝트:
  1. 할일 관리 앱 (React, Firebase)
  2. 날씨 앱 (API 연동)
  3. 포트폴리오 사이트 (지금 만드는 것!)
- 기술: JavaScript, React, Tailwind, Git

시작해줘!
```

---

#### 2단계: Claude의 계획

```
Claude: 계획을 세웠습니다.

## 프로젝트 구조

portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   └── index.css
├── package.json
└── tailwind.config.js

## 단계

1. Create React 앱 설정
2. Tailwind 설치
3. 섹션별 컴포넌트 작성
4. 다크모드 구현
5. 애니메이션 추가
6. 반응형 테스트

진행할까요?
```

```
You: yes
```

---

#### 3단계: 실행 (Feature-First Approach)

**Ras의 인사이트: "기능 단위로 쪼개서, 하나 완성할 때마다 테스트"**

```
Claude: [1/6] React 앱 생성 중...
(npx create-react-app portfolio 실행)

완료! 브라우저에서 확인해보세요.
http://localhost:3000

다음 단계 진행할까요?
```

```
You: 브라우저 확인했어. 잘 나와. 다음 진행해.

Claude: [2/6] Tailwind 설치 중...
(npm install tailwindcss 실행)

설정 완료! 이제 Tailwind 클래스를 사용할 수 있어요.

Hero 섹션부터 만들까요?
```

```
You: 응!

Claude: [3/6] Hero 섹션 작성 중...

src/components/Hero.jsx:

import React from 'react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">
          안녕하세요, 김민수입니다
        </h1>
        <p className="text-2xl mb-8">
          프론트엔드 개발자를 꿈꾸는 취준생
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
          프로젝트 보기
        </button>
      </div>
    </section>
  );
}

완료! 새로고침해서 확인해보세요.
```

---

**이런 식으로 반복:**

1. Hero 완성 → 확인 ✅
2. About 완성 → 확인 ✅
3. Projects 완성 → 확인 ✅
4. Skills 완성 → 확인 ✅
5. Contact 완성 → 확인 ✅
6. 다크모드 추가 → 확인 ✅

---

#### 4단계: 수정 요청

```
You: Projects 섹션에 GitHub 링크 버튼 추가해줘

Claude: (Projects.jsx 수정)

각 프로젝트 카드에 GitHub 링크 추가했습니다:

<a
  href="https://github.com/username/project"
  className="text-blue-500 hover:underline"
>
  GitHub 보기 →
</a>
```

---

```
You: 폰트를 Pretendard로 바꿔줘

Claude: (index.css 수정)

@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');

body {
  font-family: 'Pretendard', sans-serif;
}

완료! 훨씬 깔끔해졌어요.
```

---

#### 5단계: 최종 완성

**Before (요청 전):**
- HTML만 있는 정적 페이지
- 디자인 없음

**After (완성):**
- React 기반 SPA
- Tailwind로 세련된 디자인
- 다크모드, 애니메이션
- 반응형 (모바일/태블릿/PC)

**소요 시간**: 1시간 (수동으로 하면 1주일)

---

**Greg+Ras의 조언:**

> "한 번에 다 만들려고 하지 마세요. 기능 하나 만들고 테스트, 또 하나 만들고 테스트. 이렇게 해야 나중에 디버깅이 쉽습니다."

---

### Step 7-3: 프로젝트 C — GitHub 배포

**"만든 사이트를 세상에 공개하자!"**

민수(26)는 포트폴리오 사이트를 완성했습니다. 이제 친구들에게 보여주고 싶어요.

**목표**: `https://minsu-kim.github.io/portfolio` 로 접속 가능하게!

---

#### 옵션 1: GitHub Pages (무료, 간단)

**1단계: GitHub 저장소 만들기**

```
You: GitHub에 portfolio 저장소 만들어줘

Claude: (GitHub MCP 사용)

저장소 생성 완료!
https://github.com/minsu-kim/portfolio
```

---

**2단계: 코드 업로드**

```
You: 현재 프로젝트를 GitHub에 올려줘

Claude: (Git 명령어 실행)

$ git init
$ git add .
$ git commit -m "Initial commit: Portfolio website"
$ git remote add origin https://github.com/minsu-kim/portfolio.git
$ git push -u origin main

완료! 코드가 업로드되었습니다.
```

---

**3단계: GitHub Pages 설정**

```
You: GitHub Pages로 배포해줘

Claude: (GitHub API 사용)

Settings → Pages에서 설정 중...

완료! 배포 URL:
https://minsu-kim.github.io/portfolio

3-5분 후 접속 가능합니다.
```

---

**4단계: 확인**

5분 후, 브라우저에서 `https://minsu-kim.github.io/portfolio` 접속

→ 포트폴리오 사이트가 보입니다! 🎉

---

#### 옵션 2: Vercel (무료, 자동 배포)

**더 빠르고 편리:**

```
You: Vercel로 배포해줘

Claude: Vercel CLI 설치 중...

$ npm i -g vercel
$ vercel

프로젝트 설정:
- Framework: React
- Build Command: npm run build
- Output Directory: build

배포 중... (30초 소요)

완료! 배포 URL:
https://portfolio-minsu.vercel.app

이제부터 코드를 push하면 자동으로 재배포됩니다!
```

---

**GitHub Pages vs Vercel**

| 기능 | GitHub Pages | Vercel |
|------|--------------|--------|
| 비용 | 무료 | 무료 |
| 배포 속도 | 3-5분 | 30초 |
| 자동 배포 | 수동 설정 필요 | 자동 |
| 커스텀 도메인 | 지원 | 지원 |
| 추천 대상 | 정적 사이트 | React/Next.js |

---

#### 최종 체크리스트

**배포 전:**
- [ ] 코드 정리 (console.log 제거)
- [ ] 환경변수 확인 (API 키 등)
- [ ] 모바일 테스트
- [ ] 오타 확인

**배포 후:**
- [ ] 실제 URL 접속 확인
- [ ] 모든 페이지 작동 확인
- [ ] 링크 클릭 테스트
- [ ] 폼 제출 테스트 (Contact 섹션)

---

**민수의 결과:**

**Before:**
- 포트폴리오 없음
- 이력서만 Word 파일로 존재

**After:**
- 세련된 포트폴리오 웹사이트
- https://minsu-kim.vercel.app 공유 가능
- 채용 공고 지원 시 링크 첨부
- **면접 제안 3건** 받음! 🎉

---

## 전체 복습: 7개 Course 요약

### Course 1-3 (이전 내용)

- Course 1: Claude Code란?
- Course 2: 첫 대화 시작
- Course 3: Plan 모드 활용

### Course 4: Slash Command

**핵심**: 반복 작업 = 포스트잇에 적어두기

- `/commit`, `/readme`, `/review` 만들기
- `.claude/commands/` 폴더에 `.md` 파일
- `$ARGUMENTS`로 변수 받기

**언제 쓰나요?**
- 일주일에 3번 이상 반복하는 작업

---

### Course 5: MCP Server

**핵심**: 비서가 외부에 직접 전화하기

- Notion, GitHub, Playwright 연결
- `.mcp.json` 파일에 설정
- 복붙 노동에서 해방

**언제 쓰나요?**
- 매번 브라우저 열어서 복붙하는 작업

---

### Course 6: Subagent & Skill

**핵심**: 전문가 팀 구성

- Subagent = 전문 직원 (역할 중심)
- Skill = 능력 (작업 중심)
- Hook = 자동 루틴 (고급)

**언제 쓰나요?**
- Claude 혼자 품질이 떨어질 때
- 여러 단계 작업이 반복될 때

---

### Course 7: 실전 프로젝트

**핵심**: 배운 것 모두 활용

- 프로젝트 A: 영수증 정리 (Vision + MCP)
- 프로젝트 B: 포트폴리오 사이트 (Vibe Coding)
- 프로젝트 C: GitHub 배포 (세상에 공개)

**핵심 원칙:**
1. Plan → Execute → Verify
2. 기능 단위로 쪼개기
3. 하나 완성할 때마다 테스트

---

## 다음 단계

**이제 당신 차례입니다!**

1. **작은 것부터 시작**: `/commit` 명령어 하나만 만들어보기
2. **매일 조금씩**: 하루 10분, 한 가지씩 시도
3. **실패 환영**: 에러는 배움의 기회

**추천 학습 순서:**

1주차: Slash Command 3개 만들기
2주차: MCP 하나 연결하기 (Notion 추천)
3주차: 간단한 Subagent 만들기
4주차: 실전 프로젝트 하나 완성

---

**마지막 조언:**

> "완벽한 코드를 만들려고 하지 마세요. 일단 작동하는 것부터. 나중에 개선하면 됩니다." — Greg (Claude Code PM)

> "자동화하기 전에 수동으로 해보세요. 한 번 해본 다음에 자동화해야 무엇을 시킬지 명확해집니다." — Ras (Anthropic 개발자)

> "Claude는 당신의 비서입니다. 비서에게 모든 결정을 맡기지 마세요. 방향은 당신이 정하고, 실행은 Claude가 하도록." — Boris (Greg의 동료)

---

**당신의 Claude Code 여정을 응원합니다! 🚀**

문제가 생기면? Claude에게 물어보세요. "이 에러 어떻게 고쳐?"

새로운 아이디어? 바로 시도해보세요. 실패해도 괜찮아요.

**Happy Coding!** 💻✨
