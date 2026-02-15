import type { Course } from '../types'

export const courses: Course[] = [
  // ─── Course 1: 시작하기 ──────────────────────────────────────
  {
    id: 'intro',
    title: '시작하기',
    description: 'Claude Code가 뭔지, 설치부터 첫 대화까지 · 약 10분',
    icon: 'Rocket',
    steps: [
      {
        id: 'intro-what',
        title: 'Claude Code가 뭔데?',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: Claude Code 개념 이해 → 설치하기 → 첫 대화 나눠보기 → 실제 업무에 시켜보기' },
          { type: 'text', content: 'ChatGPT 써봤어? 아마 이런 경험 있을 거야.' },
          { type: 'text', content: '"엑셀로 매출 데이터 정리하는 방법 알려줘" 하면 → 설명만 주르륵 써줌 → 너는 그걸 보고 직접 복붙해서 작업 → 에러 나면 다시 물어보고 복붙 무한루프.' },
          { type: 'text', content: 'ChatGPT = **조언만 하는 컨설턴트**\nClaude Code는 다르다. 얘는 **직접 일하는 직원**이야.' },
          { type: 'text', content: '"엑셀로 매출 데이터 정리해줘" 하면 → 파일 열어서 → 데이터 분석하고 → 정리하고 → 저장까지 다 해줌. 너는 커피 한 잔 마시고 오면 끝.' },
          { type: 'heading', content: '핵심 차이: 내 컴퓨터에서 직접 실행한다', level: 3 },
          { type: 'comparison', before: '"이렇게 하세요~" (설명만)', after: '"제가 할게요!" (직접 실행)', beforeLabel: 'ChatGPT', afterLabel: 'Claude Code' },
          { type: 'heading', content: 'Before → After 예시', level: 3 },
          { type: 'list', items: [
            '민수(26, 취준생): 자소서 50개 수동 정리 1시간 → "회사별로 정리해줘" 30초',
            '지원(28, 주니어): 회의록 타이핑 40분 → "핵심만 3줄로 요약해줘" 1분',
          ] },
        ]
      },
      {
        id: 'intro-install',
        title: '설치하기',
        blocks: [
          { type: 'heading', content: 'Mac 설치', level: 3 },
          { type: 'text', content: '**1. 터미널 열기**\nSpotlight 검색 (Cmd + Space) → "터미널" 입력 → 엔터' },
          { type: 'text', content: '**2. Node.js 설치 확인**\n터미널에 입력:' },
          { type: 'code', language: 'bash', code: 'node --version' },
          { type: 'text', content: '버전 번호(v18.0.0 같은 거) 나오면 OK!\n안 나오면 Node.js 설치 필요:' },
          { type: 'code', language: 'bash', code: '# 방법 A — Homebrew 있는 경우\nbrew install node\n\n# 방법 B — 없으면 nodejs.org에서 LTS 다운로드', filename: 'Node.js 설치' },
          { type: 'text', content: '**3. Claude Code 설치**' },
          { type: 'code', language: 'bash', code: 'npm install -g @anthropic-ai/claude-code\n\n# 권한 에러 나면:\nsudo npm install -g @anthropic-ai/claude-code', filename: 'Claude Code 설치' },
          { type: 'text', content: '**4. 실행**' },
          { type: 'code', language: 'bash', code: 'claude', filename: '실행' },
          { type: 'text', content: '처음 실행하면 로그인 화면 나옴 → Anthropic 계정으로 로그인하면 끝!' },
          { type: 'heading', content: '매번 실행하는 법', level: 3 },
          { type: 'list', items: [
            '터미널 열기 (Mac: Cmd+Space → "터미널")',
            '작업할 폴더로 이동: `cd ~/Desktop/내프로젝트`',
            '`claude` 입력',
            '`>` 표시가 뜨면 성공! 한국어로 말 걸면 됨',
          ], ordered: true },
          { type: 'code', language: 'text', code: '╭──────────────────────────────╮\n│ Claude Code                   │\n│                               │\n│ /help for available commands  │\n╰──────────────────────────────╯\n\n>', filename: '이런 화면이 뜨면 성공' },
          { type: 'tip', tipType: 'tip', content: '종료하려면 `/exit` 또는 Ctrl + C 두 번 누르면 꺼짐.' },
          { type: 'heading', content: 'Windows 설치', level: 3 },
          { type: 'list', items: [
            'nodejs.org 접속 → LTS 다운로드 → 설치',
            '윈도우키 + R → "cmd" 입력 → 엔터',
            'npm install -g @anthropic-ai/claude-code',
            'claude',
          ], ordered: true },
          { type: 'heading', content: '자주 나는 에러들', level: 3 },
          { type: 'list', items: [
            '**"command not found: node"** → Node.js 설치 안 된 것. nodejs.org에서 다운로드',
            '**"permission denied"** → Mac에서 `sudo` 붙이기',
            '**버전이 안 맞을 때** → Node.js 18 이상이어야 함. 최신 버전 다운로드',
          ] },
          { type: 'tip', tipType: 'warning', content: 'Claude Pro ($20/월) 또는 Max 요금제가 필요해요. 무료 플랜으로는 Claude Code를 쓸 수 없습니다.' },
        ]
      },
      {
        id: 'intro-first-try',
        title: '첫 5분 체험',
        blocks: [
          { type: 'text', content: '설치 끝났으면 바로 시켜보자. 코딩 몰라도 됨!' },
          { type: 'heading', content: '1. 큰 파일 찾기', level: 3 },
          { type: 'code', language: 'text', code: '내 다운로드 폴더에서 용량 큰 파일 10개 알려줘', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 폴더 읽고 용량순으로 정렬해서 보여줌' },
          { type: 'heading', content: '2. 사진 정리', level: 3 },
          { type: 'code', language: 'text', code: '이 폴더에 있는 사진 파일들 날짜별로 정리해줘', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ 직접 파일을 이동시켜줌. 2024-01 폴더, 2024-02 폴더 이런 식으로.' },
          { type: 'heading', content: '3. 바탕화면 정리', level: 3 },
          { type: 'code', language: 'text', code: '바탕화면 정리해줘. 문서는 문서폴더로, 이미지는 이미지폴더로', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ 자동 분류. 너는 구경만 하면 됨.' },
          { type: 'tip', tipType: 'tip', content: '한국어로 말해도 알아듣고, 직접 실행까지 해준다! 처음엔 신기해서 계속 시켜보게 될 거야. 그게 정상.' },
          { type: 'tip', tipType: 'warning', content: 'Claude가 파일을 수정하려고 할 때 "허용할까요?" 물어보는 경우가 있어. 처음엔 하나하나 확인하면서 Y(yes) 눌러줘.' },
        ]
      },
      {
        id: 'intro-more',
        title: '이런 것도 시킬 수 있어요',
        blocks: [
          { type: 'heading', content: '영수증 정리', level: 3 },
          { type: 'code', language: 'text', code: '이 영수증 사진 30장에서 날짜랑 금액 뽑아서 표로 만들어줘', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ 이미지 읽고 → 데이터 추출 → CSV/엑셀 생성' },
          { type: 'heading', content: '데이터 분석', level: 3 },
          { type: 'code', language: 'text', code: '이 CSV 파일 분석해서 월별 추이 알려줘', filename: 'Claude에게 말하기' },
          { type: 'heading', content: '문서 요약', level: 3 },
          { type: 'code', language: 'text', code: '이 긴 PDF 요약해줘', filename: 'Claude에게 말하기' },
          { type: 'heading', content: 'Before → After 실제 사례', level: 3 },
          { type: 'list', items: [
            '수진(32, 마케터): 영수증 30장 수동 정리 2시간 → Claude에게 5분',
            '준호(34, 테크리드): 로그 파일 1000줄 에러 찾기 30분 → "에러만 뽑아줘" 1분',
            '민지(30, PM): 회의록 녹음 듣고 타이핑 40분 → "핵심만 요약" 2분',
          ] },
          { type: 'tip', tipType: 'tip', content: '처음엔 간단한 것부터 시켜봐. "이 폴더에 파일 몇 개야?" 같은 거. 익숙해지면 복잡한 것도 자연스럽게 시키게 돼.' },
          { type: 'heading', content: '핵심 정리', level: 3 },
          { type: 'list', items: [
            'Claude Code = 내 컴퓨터에서 직접 실행되는 AI 비서',
            '설치: `npm install -g @anthropic-ai/claude-code` → `claude`',
            '한국어로 시키면 파일 정리, 데이터 분석, 문서 요약까지 알아서 해줌',
          ] },
        ]
      },
    ]
  },

  // ─── Course 2: 반복 자동화 ──────────────────────────────────
  {
    id: 'automation',
    title: '반복 자동화',
    description: 'Slash Command + Skill로 반복 작업 자동화하기 · 약 10분',
    icon: 'Terminal',
    steps: [
      {
        id: 'auto-why',
        title: '매일 같은 말 반복하고 있다면',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: Slash Command 만들고 사용하기 → Skill 개념 이해하기 → 나만의 명령어 세트 구성하기' },
          { type: 'text', content: '매번 이렇게 말하고 있지 않나요?' },
          { type: 'list', items: [
            '"이 내용으로 이메일 초안 써줘. 존댓말로, 간결하게."',
            '"이 회의 녹음 요약해줘. 핵심만 3줄로."',
            '"SNS 캡션 써줘. 인스타용으로 해시태그 5개 포함."',
          ] },
          { type: 'text', content: '**일주일에 10번씩 같은 말 하고 있다면?**\n\n그게 바로 Slash Command 만들 타이밍이야.' },
          { type: 'text', content: '한 번 적어두면 `/email` 한 단어로 끝.' },
          { type: 'tip', tipType: 'note', content: 'Slash Command는 비서 책상에 붙여놓는 포스트잇이야. 자주 쓰는 지시를 한 번 적어두면 다음부터는 명령어 하나로 실행돼.' },
        ]
      },
      {
        id: 'auto-create',
        title: '첫 명령어 만들기',
        blocks: [
          { type: 'text', content: 'Claude에게 이렇게 말하면 됨:' },
          { type: 'code', language: 'text', code: 'Slash Command 만들어줘.\n이름: email\n기능: 이메일 초안 작성. 존댓말, 핵심만 간결하게, 제목+본문 형식으로', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 `.claude/commands/email.md` 파일을 알아서 만들어줌!' },
          { type: 'heading', content: '사용법', level: 3 },
          { type: 'code', language: 'text', code: '/email 다음 주 화요일 팀 회의 일정 변경 안내', filename: '이렇게 사용' },
          { type: 'text', content: '→ 바로 이메일 초안 나옴. 제목까지.' },
          { type: 'heading', content: '직접 만들고 싶다면', level: 3 },
          { type: 'code', language: 'markdown', code: '---\ndescription: 회의 내용 정리\n---\n\n회의 내용을 정리해주세요.\n\n형식:\n- 참석자\n- 주요 논의 사항 (3줄 이내)\n- 결정 사항\n- 다음 액션 아이템', filename: '.claude/commands/meeting.md' },
          { type: 'tip', tipType: 'tip', content: '파일 이름이 곧 명령어 이름이야. `meeting.md` → `/meeting`, `email.md` → `/email`' },
        ]
      },
      {
        id: 'auto-examples',
        title: '나만의 명령어 만들기',
        blocks: [
          { type: 'heading', content: '이런 게 필요한지 체크', level: 3 },
          { type: 'list', items: [
            '이 작업을 일주일에 **3번 이상** 하나요? → 명령어 만들 가치 있음',
            '매번 **비슷한 프롬프트**를 쓰나요? → 명령어로 저장하세요',
            '설명하기 복잡한가요? → 명령어 파일에 상세히 적어두세요',
          ] },
          { type: 'heading', content: '추천 명령어 아이디어', level: 3 },
          { type: 'list', items: [
            '`/meeting` → 회의록 자동 정리',
            '`/email` → 이메일 초안 작성',
            '`/summary` → 문서 3줄 요약',
            '`/sns` → SNS 캡션 작성',
            '`/report` → 주간 보고서 양식',
          ] },
          { type: 'heading', content: '실제 사례 — 수진(마케터)', level: 3 },
          { type: 'text', content: '매주 신제품 나올 때마다 SNS 캡션 3개 써야 함 (인스타, 트위터, 블로그)' },
          { type: 'comparison', before: '"인스타 캡션 써줘. 반말로, 해시태그 5개..."\n"트위터 캡션 써줘. 280자 이내..."\n"블로그 소개글 써줘. 300자..."\n\n매번 3번 반복', after: '/sns 이번 주 신제품 출시 소식\n\n→ 인스타/트위터/블로그 캡션 3개가 한 번에!', beforeLabel: 'Before', afterLabel: 'After' },
        ]
      },
      {
        id: 'auto-skill',
        title: 'Skill — 더 강력한 능력 장착',
        blocks: [
          { type: 'text', content: 'Slash Command는 포스트잇 메모.\nSkill은 **매뉴얼 + 도구 + 참고자료 세트**.' },
          { type: 'heading', content: '차이점', level: 3 },
          { type: 'comparison', before: '/email = "이메일 써줘" 메모 1장', after: 'email-skill = 이메일 톤 가이드 + 과거 이메일 예시 + 서명 템플릿까지 한 묶음', beforeLabel: 'Slash Command', afterLabel: 'Skill' },
          { type: 'heading', content: 'Skill의 특별한 점', level: 3 },
          { type: 'text', content: '**이름 안 불러도 됨.**\n\nSlash Command: `/email` 직접 입력해야 함\nSkill: "카드뉴스 만들어줘" 하면 카드뉴스 Skill이 **자동으로 매칭**됨\n\nClaude가 알아서 "아 이거 카드뉴스 작업이구나" 판단.' },
          { type: 'heading', content: '만드는 법', level: 3 },
          { type: 'code', language: 'text', code: '카드뉴스 생성 Skill 만들어줘.\n텍스트 입력하면 10장짜리 카드뉴스 PNG로 변환.\n디자인: 인스타 정사각형, 깔끔한 배경, 큰 글씨', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 `.claude/skills/cardnews-generator/` 폴더 만들고 SKILL.md 파일 생성' },
          { type: 'heading', content: '언제 Skill을 만들까?', level: 3 },
          { type: 'list', items: [
            '**Slash Command로 충분** — 간단한 텍스트 작업, 한 번에 끝나는 작업',
            '**Skill이 필요** — 여러 단계 필요, 외부 도구 필요, 참고 자료 많음',
          ] },
          { type: 'heading', content: '핵심 정리', level: 3 },
          { type: 'list', items: [
            'Slash Command = `/명령어`로 반복 지시를 한 단어로 실행',
            'Skill = 복잡한 작업을 위한 매뉴얼 + 도구 + 참고자료 세트',
            '둘 다 Claude에게 "만들어줘"라고 하면 알아서 생성해줌',
          ] },
          { type: 'tip', tipType: 'tip', content: '처음엔 Slash Command만 써도 충분해. Skill은 반복 작업이 복잡해질 때 만들면 돼.' },
        ]
      },
    ]
  },

  // ─── Course 3: 전문가 고용 ──────────────────────────────────
  {
    id: 'subagents',
    title: '전문가 고용',
    description: 'Subagent로 전문 분야 위임 + Hook으로 자동 루틴 · 약 8분',
    icon: 'Bot',
    steps: [
      {
        id: 'sub-why',
        title: '혼자 다 하게 놔두지 마세요',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: Subagent 개념 이해하기 → 나만의 전문가 만들기 → Hook 개념 맛보기' },
          { type: 'text', content: '회사에서 일이 커지면 전문가를 고용하잖아요?' },
          { type: 'text', content: 'Claude 혼자 블로그 글을 쓴다고 생각해보세요:\n자료 조사 + 글 쓰기 + 교정을 **다 혼자** 함 → 결과물: 그럭저럭 괜찮음' },
          { type: 'text', content: '전문가 팀을 만들면:\n**리서처**(자료 조사) + **작가**(본문 작성) + **편집자**(교정) → 결과물: 훨씬 전문적이고 완성도 높음' },
          { type: 'text', content: '**Subagent = 각 분야 전문가를 고용하는 것**' },
          { type: 'list', items: [
            '`sns-writer` — 인스타/트위터 글 전문가',
            '`email-writer` — 비즈니스 이메일 전문가',
            '`translator` — 한영 번역 전문가',
            '`meeting-organizer` — 회의록 정리 전문가',
          ] },
        ]
      },
      {
        id: 'sub-create',
        title: '전문가 고용하기',
        blocks: [
          { type: 'text', content: '**제일 쉬운 방법 — Claude에게 시키기:**' },
          { type: 'code', language: 'text', code: '"서브에이전트 만들어줘.\n\n이름: sns-writer\n역할: SNS 콘텐츠 전문 작가\n\n규칙:\n- 인스타 캡션은 3줄 이내로 짧게\n- 해시태그 5개 자동 추가\n- 트렌디한 톤, 이모지 적극 사용\n- 이미지 설명도 함께 제안해줘"', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 `.claude/agents/sns-writer.md` 파일을 알아서 만들어줘요!' },
          { type: 'heading', content: '사용 방법', level: 3 },
          { type: 'code', language: 'text', code: '"SNS에 올릴 글 써줘. 주제: 새로 나온 카페 메뉴"', filename: 'Claude에게 말하기' },
          { type: 'text', content: '이렇게 말하면, `sns-writer` 전문가가 자동으로 투입돼서 인스타 스타일로 글을 써줘요.' },
          { type: 'heading', content: '수진(마케터)의 전문가 팀', level: 3 },
          { type: 'list', items: [
            '`sns-writer` — SNS 글 작성',
            '`blog-writer` — 블로그 글 작성',
            '`hashtag-expert` — 해시태그 추천',
          ] },
          { type: 'text', content: '"이번 주 신제품 홍보해줘" 한마디면 3명의 전문가가 각자 결과물 생성!' },
          { type: 'tip', tipType: 'tip', content: '처음엔 전문가 하나만 만들어보세요. 익숙해지면 팀을 꾸리면 됩니다.' },
        ]
      },
      {
        id: 'sub-hook',
        title: 'Hook — 자동 루틴 (고급)',
        blocks: [
          { type: 'text', content: '**Hook이란?** "~하면 자동으로 ~해줘"' },
          { type: 'list', items: [
            '파일 저장하면 → 자동으로 맞춤법 검사',
            '보고서 작성하면 → 자동으로 요약 버전도 생성',
            '문서 수정하면 → 자동으로 백업',
          ] },
          { type: 'heading', content: '만드는 법', level: 3 },
          { type: 'code', language: 'text', code: '"Hook 만들어줘.\n파일을 수정할 때마다 자동으로 맞춤법 검사 돌려줘"', filename: 'Claude에게 말하기' },
          { type: 'tip', tipType: 'warning', content: 'Hook은 고급 기능이에요. 처음엔 없어도 전혀 문제 없어요. CLAUDE.md와 Slash Command만으로도 충분합니다. 나중에 "이 작업 매번 자동으로 됐으면 좋겠다" 싶을 때 만드세요.' },
          { type: 'heading', content: '핵심 정리', level: 3 },
          { type: 'list', items: [
            'Subagent = 전문가 고용. `.claude/agents/` 폴더에 역할 정의하면 자동 투입',
            'Hook = "~하면 ~해줘" 자동 루틴. 고급 기능이니 나중에 필요할 때 만들기',
            '둘 다 Claude에게 "만들어줘"라고 하면 끝',
          ] },
        ]
      },
    ]
  },

  // ─── Course 4: 나만의 규칙 ──────────────────────────────────
  {
    id: 'claude-md',
    title: '나만의 규칙',
    description: 'CLAUDE.md로 Claude에게 업무 매뉴얼 만들어주기 · 약 5분',
    icon: 'BookOpen',
    steps: [
      {
        id: 'rules-why',
        title: '왜 규칙이 필요할까',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: CLAUDE.md 파일 만들기 → 프로젝트/전역 규칙 차이 이해하기' },
          { type: 'text', content: '새로 온 인턴한테 매번 같은 걸 설명하는 상황을 상상해봐.' },
          { type: 'list', items: [
            '너: "보고서는 존댓말로 써줘" → 인턴: "네!" (다음 날 반말로 씀)',
            '너: "이미지 3개 넣어줘" → 인턴: "아 죄송합니다!" (까먹음)',
          ] },
          { type: 'text', content: '매번 설명하기 귀찮지 않아? **그래서 매뉴얼을 만드는 거야.**\n\n"여기 매뉴얼이야. 앞으로 이거 보고 일해줘."\n→ 한 번 정해두면 매번 안 말해도 됨.' },
          { type: 'text', content: '**CLAUDE.md = Claude에게 주는 업무 매뉴얼**\n\n작업 시작할 때 Claude가 자동으로 읽음. 너는 아무 말 안 해도 규칙대로 일함.' },
        ]
      },
      {
        id: 'rules-create',
        title: 'CLAUDE.md 만들기',
        blocks: [
          { type: 'heading', content: '방법 1 — Claude에게 시키기 (제일 쉬움)', level: 3 },
          { type: 'code', language: 'text', code: 'CLAUDE.md 파일 만들어줘.\n블로그 쓸 때 반말로, 1200자 내로, 이미지 3개 포함하는 규칙으로', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 알아서 만들어줌! 끝!' },
          { type: 'heading', content: '방법 2 — 직접 만들기', level: 3 },
          { type: 'text', content: '프로젝트 폴더에 `CLAUDE.md` 파일 만들고 규칙 작성.' },
          { type: 'heading', content: '예시 — 수진(마케터)의 블로그 규칙', level: 3 },
          { type: 'code', language: 'markdown', code: '# 블로그 작성 규칙\n\n- 톤: 반말, 친근한 친구처럼\n- 분량: 1200~1500자\n- 구조: 훅 → 문제 → 해결 → CTA\n- 이미지: 최소 3개 제안\n- 제목에 키워드 필수 포함', filename: 'CLAUDE.md' },
          { type: 'text', content: '이제 "블로그 써줘" 한 마디만 하면 → 자동으로 반말에 1200자에 이미지 3개 포함해서 써줌.' },
          { type: 'heading', content: '예시 — 민지(PM)의 보고서 규칙', level: 3 },
          { type: 'code', language: 'markdown', code: '# 보고서 작성 규칙\n\n- 톤: 존댓말, 비즈니스\n- 형식: 요약 → 현황 → 액션아이템\n- 표와 차트 적극 활용\n- 마감일 항상 명시', filename: 'CLAUDE.md' },
          { type: 'comparison', before: '매번 "반말로 써줘, 1200자로, 이미지 3개..."\n20분 설명 → 까먹으면 다시 설명 → 무한루프', after: '규칙 파일 있으면 바로 시작.\n설명 제로.', beforeLabel: 'Before', afterLabel: 'After' },
          { type: 'tip', tipType: 'tip', content: '실수할 때마다 규칙을 추가하세요. "아 또 존댓말로 썼네" → 규칙에 "반말로 작성" 추가. 시간이 갈수록 점점 완벽해집니다.' },
        ]
      },
      {
        id: 'rules-scope',
        title: '프로젝트 규칙 vs 전역 규칙',
        blocks: [
          { type: 'heading', content: '이 프로젝트만의 규칙', level: 3 },
          { type: 'text', content: '프로젝트 폴더 안에 `CLAUDE.md` 만들면 됨.\n\n예: "블로그-프로젝트" 폴더 안에 CLAUDE.md → "이 블로그는 반말로"' },
          { type: 'heading', content: '모든 프로젝트에 적용되는 규칙', level: 3 },
          { type: 'text', content: 'Claude에게:' },
          { type: 'code', language: 'text', code: '전역 CLAUDE.md 만들어줘.\n항상 한국어로 답하고, 이모지 쓰지 마', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ `~/.claude/CLAUDE.md`에 생성됨 (홈 폴더)\n\n이제 어떤 프로젝트에서든 기본적으로 한국어로 답하고 이모지 안 씀.' },
          { type: 'heading', content: '우선순위', level: 3 },
          { type: 'text', content: '전역 규칙: "항상 한국어로"\n프로젝트 규칙: "이 프로젝트는 영어로"\n\n충돌하면? **프로젝트 규칙이 이김.**' },
          { type: 'heading', content: '예시', level: 3 },
          { type: 'code', language: 'markdown', code: '# 전역 규칙 (모든 프로젝트)\n- 항상 한국어로 답변\n- 결과물은 파일로 저장\n- 이모지 사용 금지', filename: '~/.claude/CLAUDE.md' },
          { type: 'code', language: 'markdown', code: '# 블로그 프로젝트\n- 톤: 반말\n- 이미지 3개 필수', filename: '프로젝트/CLAUDE.md' },
          { type: 'heading', content: '핵심 정리', level: 3 },
          { type: 'list', items: [
            'CLAUDE.md = Claude의 업무 매뉴얼. 프로젝트 폴더에 넣으면 자동 적용',
            '전역 규칙(`~/.claude/CLAUDE.md`)은 모든 프로젝트에 적용',
            '프로젝트 규칙이 전역 규칙보다 우선',
          ] },
          { type: 'tip', tipType: 'warning', content: '규칙이 너무 길면 Claude가 헷갈릴 수 있어. 핵심만 간결하게!' },
        ]
      },
    ]
  },

  // ─── Course 5: 밖과 연결하기 ─────────────────────────────────
  {
    id: 'mcp-servers',
    title: '밖과 연결하기',
    description: 'MCP Server로 Notion, GitHub, 브라우저 직접 연결 · 약 10분',
    icon: 'Server',
    steps: [
      {
        id: 'mcp-what',
        title: '비서가 사무실 밖을 못 나가면',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: MCP Server 개념 이해 → Notion 연결하기 → 인기 서비스 3개 더 알아보기' },
          { type: 'text', content: 'Claude는 기본적으로 내 컴퓨터 안에서만 일해요. 그런데 Notion에 있는 데이터가 필요하면? Slack에 메시지를 공유해야 하면?' },
          { type: 'text', content: '**MCP Server = 외부 서비스로 직통 전화 연결**' },
          { type: 'text', content: '한번 연결해두면:' },
          { type: 'list', items: [
            '"Notion에서 이번 주 회의록 가져와줘" → Claude가 직접 가져옴',
            '"이 내용 Slack 마케팅 채널에 공유해줘" → Claude가 직접 보내줌',
          ] },
          { type: 'text', content: '더 이상 복사-붙여넣기 지옥에서 헤맬 필요가 없어요!' },
          { type: 'tip', tipType: 'note', content: 'MCP는 Model Context Protocol의 약자예요. 어려운 용어는 잊어버리고, 그냥 "Claude가 다른 앱이랑 직접 대화하는 통로"라고 생각하면 됩니다.' },
        ]
      },
      {
        id: 'mcp-notion',
        title: 'Notion 연결하기',
        blocks: [
          { type: 'text', content: 'Notion을 제일 많이 쓰니까, 먼저 Notion부터 연결해볼게요.' },
          { type: 'heading', content: '1단계: Notion 토큰 받기', level: 3 },
          { type: 'list', items: [
            'notion.so 로그인',
            'Settings & members 클릭',
            'Connections → Develop or manage integrations 클릭',
            'New integration 버튼 클릭',
            '이름 아무거나 적고 (예: "내 Claude 비서") → Submit',
            'Internal Integration Secret 복사 (`ntn_`으로 시작하는 긴 문자열)',
          ], ordered: true },
          { type: 'tip', tipType: 'warning', content: '이 토큰은 비밀번호 같은 거예요. 절대 다른 사람한테 공유하지 마세요!' },
          { type: 'heading', content: '2단계: Claude에게 연결 시키기', level: 3 },
          { type: 'text', content: '**제일 쉬운 방법** — Claude한테 시키기:' },
          { type: 'code', language: 'text', code: '"Notion MCP 서버 연결해줘. 토큰은 ntn_xxxxx야"', filename: 'Claude에게 말하기' },
          { type: 'text', content: '→ Claude가 `.mcp.json` 파일을 알아서 만들어줘요!' },
          { type: 'text', content: '**직접 만들고 싶다면:**' },
          { type: 'code', language: 'json', code: '{\n  "mcpServers": {\n    "notion": {\n      "command": "npx",\n      "args": ["-y", "@notionhq/notion-mcp-server"],\n      "env": {\n        "NOTION_TOKEN": "ntn_여기에_토큰_붙여넣기"\n      }\n    }\n  }\n}', filename: '.mcp.json' },
          { type: 'heading', content: '3단계: 페이지 권한 주기', level: 3 },
          { type: 'list', items: [
            'Notion에서 사용할 페이지 열기',
            '오른쪽 위 `···` (점 3개) 클릭',
            'Add connections 클릭',
            '아까 만든 integration 이름 선택',
          ], ordered: true },
          { type: 'heading', content: '4단계: 재시작 후 사용', level: 3 },
          { type: 'text', content: 'Claude Code를 종료했다가 다시 실행하세요. 그리고:' },
          { type: 'code', language: 'text', code: '"Notion에서 이번 주 회의록 가져와줘"', filename: 'Claude에게 말하기' },
          { type: 'comparison', before: '매번 Notion 열고 → 내용 복사 → Claude에 붙여넣기 → 5분', after: '"Notion에서 가져와" 한마디면 끝 → 10초', beforeLabel: 'Before', afterLabel: 'After' },
        ]
      },
      {
        id: 'mcp-popular',
        title: '인기 연결 3개 더',
        blocks: [
          { type: 'heading', content: '1. GitHub — 이슈 확인, PR 조회', level: 3 },
          { type: 'list', items: [
            '"이번 주에 닫힌 이슈 목록 알려줘"',
            '"PR 리뷰 필요한 거 있어?"',
            '"새 이슈 만들어줘: 로그인 버그 수정"',
          ] },
          { type: 'code', language: 'json', code: '{\n  "mcpServers": {\n    "github": {\n      "command": "npx",\n      "args": ["-y", "@modelcontextprotocol/server-github"],\n      "env": {\n        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_여기에_토큰"\n      }\n    }\n  }\n}', filename: 'GitHub 연결' },
          { type: 'text', content: '토큰 받는 법: GitHub → Settings → Developer settings → Personal access tokens → Generate new token' },
          { type: 'heading', content: '2. Playwright — 웹사이트 자동 조작', level: 3 },
          { type: 'list', items: [
            '"네이버 뉴스 메인 페이지 스크린샷 찍어줘"',
            '"이 사이트 로그인해서 대시보드 데이터 가져와줘"',
          ] },
          { type: 'code', language: 'json', code: '{\n  "mcpServers": {\n    "playwright": {\n      "command": "npx",\n      "args": ["-y", "@anthropic/mcp-server-playwright"]\n    }\n  }\n}', filename: 'Playwright (브라우저) 연결' },
          { type: 'tip', tipType: 'tip', content: 'Playwright는 토큰 필요 없음! 바로 사용 가능해요.' },
          { type: 'heading', content: '3. Google Workspace — 캘린더, 드라이브, Gmail', level: 3 },
          { type: 'text', content: 'Gmail, Google Calendar, Google Drive와 연결하면:\n"다음 주 회의 일정 알려줘", "이 파일 드라이브에 올려줘" 등이 가능.' },
          { type: 'text', content: '설정이 조금 복잡해서 처음엔 건너뛰어도 돼요. 필요할 때 Claude한테 "Google Calendar MCP 연결해줘" 하면 단계별로 안내해줘요.' },
          { type: 'heading', content: '핵심 정리', level: 3 },
          { type: 'list', items: [
            'MCP Server = 외부 서비스 연결 통로. `.mcp.json`에 설정',
            'Notion, GitHub, Playwright 등 다양한 서비스 연결 가능',
            '토큰(비밀번호)은 절대 공유하지 말 것. 연결 후 Claude 재시작 필수',
          ] },
          { type: 'tip', tipType: 'tip', content: '처음 시작한다면 Notion이나 Playwright 하나만 먼저 연결해보세요. 익숙해지면 나머지 추가하면 됩니다.' },
          { type: 'tip', tipType: 'warning', content: 'MCP 서버 추가한 후엔 Claude Code를 반드시 재시작해야 적용돼요.' },
        ]
      },
    ]
  },

  // ─── Course 6: 실전 프로젝트 ─────────────────────────────────
  {
    id: 'projects',
    title: '실전 프로젝트',
    description: '배운 것을 실전에 적용! 영수증 정리부터 웹사이트 배포까지 · 약 15분',
    icon: 'Zap',
    steps: [
      {
        id: 'project-receipt',
        title: '프로젝트 A — 영수증 정리 자동화',
        blocks: [
          { type: 'tip', tipType: 'note', content: '학습 목표: 영수증 정리 자동화 체험 → 포트폴리오 웹사이트 만들기 → GitHub Pages 배포하기' },
          { type: 'text', content: '**상황:** 한 달 치 영수증 사진 30장이 폴더에 쌓여있어요. 회계 정리해야 하는데... 막막하죠?' },
          { type: 'heading', content: 'Claude에게 시키기', level: 3 },
          { type: 'code', language: 'text', code: '이 폴더의 영수증 사진들을 분석해줘.\n\n각 영수증에서:\n- 날짜\n- 가게 이름\n- 금액\n\n이 정보들을 뽑아서 엑셀 파일로 만들어줘.\n파일 이름도 "날짜_가게명.jpg"로 바꿔줘.', filename: 'Claude에게 말하기' },
          { type: 'heading', content: 'Claude가 하는 일', level: 3 },
          { type: 'list', items: [
            '사진 30장을 하나씩 읽음 (OCR로 글자 인식)',
            '날짜, 가게명, 금액 추출',
            '엑셀(CSV) 파일 생성',
            '파일 이름 일괄 변경: `IMG_1234.jpg` → `2026-01-05_스타벅스.jpg`',
          ], ordered: true },
          { type: 'code', language: 'text', code: '날짜,가게명,금액\n2026-01-05,스타벅스,5500\n2026-01-07,GS25,3200\n...', filename: '결과물 예시 (CSV)' },
          { type: 'comparison', before: '30장 × 5분 = 2시간 30분', after: '약 5분', beforeLabel: '수동', afterLabel: 'Claude' },
          { type: 'tip', tipType: 'tip', content: '영수증 사진이 흐릿하거나 구겨진 경우엔 Claude가 잘못 읽을 수 있어요. "이 영수증 다시 확인해줘"라고 하면 재검토해줘요.' },
        ]
      },
      {
        id: 'project-portfolio',
        title: '프로젝트 B — 포트폴리오 웹사이트',
        blocks: [
          { type: 'text', content: '**상황:** 민수(26, 취준생)가 포트폴리오 사이트가 필요해요. 하지만 웹 개발은 처음이에요.' },
          { type: 'heading', content: 'Claude에게 시키기', level: 3 },
          { type: 'code', language: 'text', code: '내 포트폴리오 웹사이트 만들어줘.\n\n내 정보:\n- 이름: 김민수\n- 직무: 프론트엔드 개발 지망\n- 프로젝트: 할일 앱, 날씨 앱, 블로그\n- 기술: React, JavaScript, CSS, HTML\n\n디자인: 심플하고 깔끔하게, 다크 테마로', filename: 'Claude에게 말하기' },
          { type: 'heading', content: 'Claude가 하는 일', level: 3 },
          { type: 'list', items: [
            '프로젝트 폴더 생성',
            'HTML, CSS, JS 파일 구조 생성',
            '반응형 디자인 적용 (모바일/태블릿/PC)',
            '로컬에서 미리보기 실행',
          ], ordered: true },
          { type: 'heading', content: '마음에 안 들면 수정 요청', level: 3 },
          { type: 'code', language: 'text', code: '"헤더 색상 파란색으로 바꿔줘"\n"프로젝트 카드 크기 좀 더 크게"\n"폰트를 \'Pretendard\'로 바꿔줘"', filename: '수정 요청 예시' },
          { type: 'text', content: '→ 즉시 수정됨! **코드 한 줄 안 쳐도 웹사이트가 뚝딱!**' },
          { type: 'tip', tipType: 'tip', content: 'HTML/CSS/JavaScript를 전혀 몰라도 괜찮아요. "여기 좀 이상한데 고쳐줘" 같이 자연스럽게 말하면 돼요.' },
        ]
      },
      {
        id: 'project-deploy',
        title: '프로젝트 C — 세상에 공개하기',
        blocks: [
          { type: 'text', content: '만든 사이트를 인터넷에 올려서 누구나 볼 수 있게 하기!' },
          { type: 'heading', content: 'Claude에게 시키기', level: 3 },
          { type: 'code', language: 'text', code: '이 프로젝트를 GitHub Pages로 배포해줘.\n저장소 이름은 my-portfolio로.', filename: 'Claude에게 말하기' },
          { type: 'heading', content: 'Claude가 하는 일', level: 3 },
          { type: 'list', items: [
            'GitHub 저장소 생성',
            '코드 업로드',
            'GitHub Pages 설정 활성화',
            '배포 완료!',
          ], ordered: true },
          { type: 'text', content: '약 1-2분 후:\n"배포 완료했어요! https://minsu.github.io/my-portfolio\n링크 복사해서 공유하세요!"' },
          { type: 'tip', tipType: 'warning', content: 'GitHub 계정이 필요해요. github.com에서 무료 가입하세요.' },
          { type: 'heading', content: '여기까지 왔으면 핵심은 다 배운 거예요!', level: 2 },
          { type: 'heading', content: '복습: 6개 코스', level: 3 },
          { type: 'list', items: [
            '**시작하기** — Claude 설치하고 첫 대화',
            '**반복 자동화** — Slash Command + Skill로 루틴 자동화',
            '**전문가 고용** — Subagent로 전문 분야 위임',
            '**나만의 규칙** — CLAUDE.md로 스타일 지정',
            '**밖과 연결** — MCP Server로 Notion, GitHub 연결',
            '**실전 프로젝트** — 영수증 정리, 웹사이트 만들기, 배포',
          ], ordered: true },
          { type: 'heading', content: '더 깊이 가고 싶다면?', level: 3 },
          { type: 'list', items: [
            'Claude Code 공식 문서 — docs.anthropic.com',
            'ccforeveryone.com — 무료 인터랙티브 코스',
            'Anthropic 공식 교육 — 비디오 강의',
          ] },
          { type: 'tip', tipType: 'tip', content: 'Claude Code는 도구예요. 하루에 한 가지씩 시도해보세요. 오늘: CLAUDE.md 만들기, 내일: Slash Command 하나, 모레: Notion 연결. 작은 성공들이 쌓이면 어느새 고수!' },
        ]
      },
    ]
  },
]

export const overview = {
  title: 'Claude Code 완전 초보자 가이드',
  subtitle: '코딩 모르는 사람도 5분이면 시작 — 설치부터 실전 자동화까지',
  extensionTypes: [
    {
      name: 'CLAUDE.md',
      location: '프로젝트 루트',
      purpose: '업무 매뉴얼 — Claude가 따를 규칙',
      trigger: '항상 자동 적용',
    },
    {
      name: 'Slash Command',
      location: '.claude/commands/*.md',
      purpose: '포스트잇 — 자주 쓰는 지시',
      trigger: '/명령어',
    },
    {
      name: 'Skill',
      location: '.claude/skills/*/SKILL.md',
      purpose: '능력 장착 — 매뉴얼 + 도구 세트',
      trigger: '자동 매칭',
    },
    {
      name: 'MCP Server',
      location: '.mcp.json',
      purpose: '직통 전화 — 외부 서비스 연결',
      trigger: '자동 연결',
    },
    {
      name: 'Subagent',
      location: '.claude/agents/*.md',
      purpose: '전문가 고용 — 역할 분담',
      trigger: '자동 또는 수동',
    },
    {
      name: 'Hook',
      location: '.claude/settings.json',
      purpose: '자동 루틴 — ~하면 ~해줘',
      trigger: '이벤트 발생 시',
    },
  ],
  principles: [
    {
      title: '코딩 몰라도 OK',
      content: '한국어로 말하면 Claude가 알아서 해요. 프로그래밍 지식 0%여도 시작할 수 있습니다',
    },
    {
      title: '쉬운 것부터',
      content: '설치 → Slash Command → Subagent → CLAUDE.md → MCP 순서로 하나씩 배우세요',
    },
    {
      title: '복붙 OK',
      content: '처음엔 예시 코드를 그대로 복사해서 써도 괜찮아요. 나중에 수정하면 됩니다',
    },
    {
      title: '실용주의',
      content: '완벽하게 이해 안 해도 돼요. 일단 써보고, 필요할 때 깊이 배우세요',
    },
  ],
}
