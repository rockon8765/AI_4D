import { useSlidePageNumber } from '@open-slide/core';
import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import type { CSSProperties, ReactNode } from 'react';

import introPhoto from './assets/intro-photo.jpg';
import scenarioCampusFair from './assets/scenario-campus-fair.png';
import scenarioClubTrip from './assets/scenario-club-trip.png';
import scenarioOrientationTea from './assets/scenario-orientation-tea.png';

const jensenVideo = new URL('./assets/jensen-token-case.mp4', import.meta.url).href;

export const design: DesignSystem = {
  palette: {
    bg: '#f8f5e8',
    text: '#37352f',
    accent: '#5645d4',
  },
  fonts: {
    display: '"Aptos Display", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif',
    body: '"Aptos", "Noto Sans TC", "Microsoft JhengHei", system-ui, sans-serif',
  },
  typeScale: {
    hero: 112,
    body: 32,
  },
  radius: 12,
};

const palette = {
  bg: design.palette.bg,
  text: design.palette.text,
  accent: design.palette.accent,
  accentDeep: '#3a2a99',
  navy: '#0a1530',
  navyDeep: '#070f24',
  navyMid: '#1a2a52',
  ink: '#1f1d19',
  slate: '#5d5b54',
  muted: '#8b867a',
  line: '#ded8cc',
  surface: '#ffffff',
  soft: '#f1ece2',
  peach: '#ffe8d4',
  rose: '#fde0ec',
  mint: '#d9f3e1',
  lavender: '#e6e0f5',
  sky: '#dcecfa',
  yellow: '#f9e79f',
  amber: '#c38a2a',
  green: '#497a3c',
  red: '#bd2f55',
  teal: '#2a9d99',
  onDark: '#ffffff',
  onDarkMuted: '#d8d5cd',
};

const fill: CSSProperties = {
  width: '100%',
  height: '100%',
  position: 'relative',
  overflow: 'hidden',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  letterSpacing: 0,
};

const styles = `
  @keyframes warmRise {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes warmInk {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .warm-rise { animation: warmRise 520ms cubic-bezier(.2,.7,.2,1) both; }
  .warm-ink { animation: warmInk 700ms ease both; }
`;

const Styles = () => <style>{styles}</style>;

const Blob = ({
  color,
  style,
}: {
  color: string;
  style: CSSProperties;
}) => (
  <div
    style={{
      position: 'absolute',
      width: 270,
      height: 180,
      borderRadius: 36,
      background: color,
      opacity: 0.55,
      transform: 'rotate(-8deg)',
      ...style,
    }}
  />
);

const Sticky = ({
  color,
  style,
}: {
  color: string;
  style: CSSProperties;
}) => (
  <div
    style={{
      position: 'absolute',
      width: 118,
      height: 96,
      borderRadius: 18,
      background: color,
      opacity: 0.9,
      boxShadow: '0 18px 40px rgba(0, 0, 0, 0.08)',
      transform: 'rotate(-6deg)',
      ...style,
    }}
  />
);

const Scribble = ({ style, dark = false }: { style: CSSProperties; dark?: boolean }) => (
  <svg
    width="230"
    height="150"
    viewBox="0 0 230 150"
    style={{ position: 'absolute', opacity: dark ? 0.18 : 0.22, ...style }}
  >
    <path
      d="M18 96 C50 18, 91 154, 125 56 C158 -36, 177 156, 215 46"
      fill="none"
      stroke={dark ? '#d6b6f6' : '#8a6553'}
      strokeWidth="8"
      strokeLinecap="round"
    />
  </svg>
);

const Background = ({ dark = false }: { dark?: boolean }) => (
  <>
    <Blob color={dark ? palette.navyMid : palette.peach} style={{ left: -90, top: -46 }} />
    <Blob color={dark ? '#391c57' : palette.rose} style={{ right: -94, top: 42, transform: 'rotate(9deg)' }} />
    <Blob color={dark ? '#1d4d4b' : palette.mint} style={{ right: 140, bottom: -94, transform: 'rotate(-2deg)' }} />
    <Scribble dark={dark} style={{ left: 250, top: -34 }} />
    <Scribble dark={dark} style={{ right: 42, bottom: 70, transform: 'rotate(18deg)' }} />
  </>
);

const Footer = ({ dark = false }: { dark?: boolean }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <div
      style={{
        position: 'absolute',
        left: 110,
        right: 110,
        bottom: 48,
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        color: dark ? palette.onDarkMuted : palette.muted,
        fontSize: 20,
      }}
    >
      <span>
        {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
};

const PageShell = ({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) => (
  <section
    style={{
      ...fill,
      background: dark ? palette.navy : 'var(--osd-bg)',
      color: dark ? palette.onDark : 'var(--osd-text)',
    }}
  >
    <Styles />
    <Background dark={dark} />
    <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>{children}</div>
    <Footer dark={dark} />
  </section>
);

const Eyebrow = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <div
    style={{
      color: dark ? '#d8d1ff' : 'var(--osd-accent)',
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: 0,
      marginBottom: 24,
    }}
  >
    {children}
  </div>
);

const H1 = ({ children, dark = false, style }: { children: ReactNode; dark?: boolean; style?: CSSProperties }) => (
  <h1
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 'var(--osd-size-hero)',
      lineHeight: 1.05,
      fontWeight: 650,
      margin: 0,
      color: dark ? palette.onDark : palette.ink,
      letterSpacing: 0,
      ...style,
    }}
  >
    {children}
  </h1>
);

const H2 = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <h2
    style={{
      fontFamily: 'var(--osd-font-display)',
      fontSize: 68,
      lineHeight: 1.14,
      fontWeight: 650,
      margin: 0,
      color: palette.ink,
      letterSpacing: 0,
      ...style,
    }}
  >
    {children}
  </h2>
);

const Lead = ({ children, dark = false, style }: { children: ReactNode; dark?: boolean; style?: CSSProperties }) => (
  <p
    style={{
      fontSize: 34,
      lineHeight: 1.45,
      margin: 0,
      color: dark ? palette.onDarkMuted : palette.slate,
      maxWidth: 1120,
      ...style,
    }}
  >
    {children}
  </p>
);

const Card = ({
  children,
  tint = palette.surface,
  style,
}: {
  children: ReactNode;
  tint?: string;
  style?: CSSProperties;
}) => (
  <div
    style={{
      background: tint,
      border: `1px solid ${palette.line}`,
      borderRadius: 'var(--osd-radius)',
      padding: 34,
      boxShadow: '0 18px 46px rgba(59, 53, 42, 0.08)',
      ...style,
    }}
  >
    {children}
  </div>
);

const Pill = ({ children, color = palette.accent }: { children: ReactNode; color?: string }) => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 42,
      padding: '0 18px',
      borderRadius: 999,
      background: color,
      color: palette.onDark,
      fontSize: 20,
      fontWeight: 700,
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </span>
);

const IntroLine = ({ left, right }: { left: string; right: string }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: '300px 1fr',
      gap: 24,
      padding: '16px 0',
      borderTop: `1px solid ${palette.line}`,
      alignItems: 'start',
      fontSize: 28,
      lineHeight: 1.28,
    }}
  >
    <div style={{ color: palette.ink, fontWeight: 760 }}>{left}</div>
    <div style={{ color: palette.slate, fontWeight: 560 }}>{right}</div>
  </div>
);

const StatCard = ({
  label,
  value,
  detail,
  tint,
}: {
  label: string;
  value: string;
  detail: string;
  tint: string;
}) => (
  <Card tint={tint} style={{ height: 246 }}>
    <div style={{ fontSize: 22, fontWeight: 700, color: palette.slate, marginBottom: 18 }}>{label}</div>
    <div style={{ fontSize: 40, lineHeight: 1.05, fontWeight: 760, color: palette.ink, marginBottom: 20 }}>{value}</div>
    <div style={{ fontSize: 23, lineHeight: 1.34, color: palette.slate }}>{detail}</div>
  </Card>
);

const Provider = ({
  name,
  tint,
  free,
  paid,
  context,
  tools,
}: {
  name: string;
  tint: string;
  free: string;
  paid: string;
  context: string;
  tools: string;
}) => (
  <Card tint={tint} style={{ minHeight: 544, padding: 30 }}>
    <div style={{ fontSize: 34, fontWeight: 760, marginBottom: 24 }}>{name}</div>
    <Row label="免費" text={free} />
    <Row label="付費" text={paid} />
    <Row label="上下文" text={context} />
    <Row label="工具" text={tools} />
  </Card>
);

const Row = ({ label, text }: { label: string; text: string }) => (
  <div
    style={{
      padding: '16px 0',
      borderTop: `1px solid ${palette.line}`,
      display: 'grid',
      gridTemplateColumns: '86px 1fr',
      gap: 16,
      alignItems: 'start',
    }}
  >
    <div style={{ color: palette.accent, fontWeight: 760, fontSize: 21 }}>{label}</div>
    <div style={{ color: palette.slate, fontSize: 22, lineHeight: 1.36 }}>{text}</div>
  </div>
);

const Scenario = ({
  mark,
  title,
  subtitle,
  tint,
  image,
}: {
  mark: string;
  title: string;
  subtitle: string;
  tint: string;
  image: string;
}) => (
  <Card tint={tint} style={{ height: 520, padding: 26 }}>
    <div
      style={{
        height: 205,
        borderRadius: 10,
        background: 'rgba(255,255,255,0.58)',
        border: `1px solid ${palette.line}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
        overflow: 'hidden',
      }}
    >
      <img
        src={image}
        alt=""
        style={{
          maxWidth: '92%',
          maxHeight: '92%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>
    <Pill color={mark === 'A' ? palette.red : mark === 'B' ? palette.amber : palette.green}>情境 {mark}</Pill>
    <div style={{ fontSize: 36, lineHeight: 1.12, fontWeight: 760, marginTop: 22, marginBottom: 16 }}>{title}</div>
    <div style={{ fontSize: 24, lineHeight: 1.38, color: palette.slate }}>{subtitle}</div>
  </Card>
);

const Role = ({
  role,
  task,
  tint,
}: {
  role: string;
  task: string;
  tint: string;
}) => (
  <Card tint={tint} style={{ height: 188, padding: 28 }}>
    <div style={{ fontSize: 29, fontWeight: 760, marginBottom: 14 }}>{role}</div>
    <div style={{ fontSize: 23, lineHeight: 1.36, color: palette.slate }}>{task}</div>
  </Card>
);

const StepBox = ({
  time,
  title,
  detail,
  tint,
}: {
  time: string;
  title: string;
  detail: string;
  tint: string;
}) => (
  <Card tint={tint} style={{ minHeight: 188, padding: 26 }}>
    <div style={{ color: palette.accent, fontSize: 23, fontWeight: 760, marginBottom: 12 }}>{time}</div>
    <div style={{ fontSize: 28, fontWeight: 760, marginBottom: 12 }}>{title}</div>
    <div style={{ color: palette.slate, fontSize: 22, lineHeight: 1.34 }}>{detail}</div>
  </Card>
);

const PromptCard = ({ title, text, tint }: { title: string; text: string; tint: string }) => (
  <Card tint={tint} style={{ padding: 28 }}>
    <div style={{ fontSize: 28, fontWeight: 760, marginBottom: 12 }}>{title}</div>
    <div style={{ color: palette.slate, fontSize: 23, lineHeight: 1.36 }}>{text}</div>
  </Card>
);

const AgentCard = ({
  label,
  title,
  text,
  tint,
}: {
  label: string;
  title: string;
  text: string;
  tint: string;
}) => (
  <Card tint={tint} style={{ height: 352, padding: 30 }}>
    <Pill color={label === 'Agent' ? palette.accent : label === '工作流程 AI' ? palette.teal : palette.amber}>{label}</Pill>
    <div style={{ fontSize: 36, lineHeight: 1.12, fontWeight: 760, marginTop: 28, marginBottom: 18 }}>{title}</div>
    <div style={{ fontSize: 25, lineHeight: 1.42, color: palette.slate }}>{text}</div>
  </Card>
);

const FlowStep = ({
  number,
  title,
  detail,
  tint,
}: {
  number: string;
  title: string;
  detail: string;
  tint: string;
}) => (
  <Card tint={tint} style={{ minHeight: 112, padding: '20px 24px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 18, alignItems: 'start' }}>
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 12,
          background: palette.accent,
          color: palette.onDark,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 760,
        }}
      >
        {number}
      </div>
      <div>
        <div style={{ fontSize: 27, fontWeight: 760, marginBottom: 8 }}>{title}</div>
        <div style={{ fontSize: 22, lineHeight: 1.34, color: palette.slate }}>{detail}</div>
      </div>
    </div>
  </Card>
);

const ProgramCover: Page = () => (
  <PageShell dark>
    <Sticky color={palette.peach} style={{ right: 230, top: 150, transform: 'rotate(8deg)' }} />
    <Sticky color={palette.rose} style={{ right: 360, top: 286, transform: 'rotate(-5deg)' }} />
    <Sticky color={palette.mint} style={{ right: 155, bottom: 220, transform: 'rotate(4deg)' }} />
    <div style={{ padding: '148px 140px 0 140px' }}>
      <Eyebrow dark>4D Leadership Evolution Camp</Eyebrow>
      <H1 dark style={{ maxWidth: 1180, fontSize: 112 }}>
        4D領袖進化營
        <br />
        AI實作
      </H1>
      <div style={{ marginTop: 38, fontSize: 40, color: '#d8d1ff', fontWeight: 650 }}>
        Digital·Daring·Deep·Dynamic
      </div>
      <div style={{ display: 'flex', gap: 18, marginTop: 58 }}>
        <Pill>AI 實作</Pill>
        <Pill color={palette.teal}>領袖分工</Pill>
        <Pill color={palette.amber}>任務決策</Pill>
      </div>
      <div style={{ position: 'absolute', left: 140, bottom: 118, fontSize: 30, lineHeight: 1.55, color: palette.onDarkMuted }}>
        <div style={{ color: palette.onDark, fontWeight: 760 }}>孫佑嘉</div>
        <div>2026/06/19</div>
      </div>
    </div>
  </PageShell>
);

const Intro: Page = () => (
  <PageShell>
    <div style={{ padding: '90px 112px' }}>
      <Eyebrow>00 / 自我介紹</Eyebrow>
      <div style={{ display: 'grid', gridTemplateColumns: '640px 1fr', gap: 42, alignItems: 'start' }}>
        <div
          style={{
            height: 785,
            borderRadius: 16,
            overflow: 'hidden',
            border: `1px solid ${palette.line}`,
            boxShadow: '0 22px 60px rgba(59, 53, 42, 0.13)',
            background: palette.surface,
          }}
        >
          <img
            src={introPhoto}
            alt="孫佑嘉自我介紹照片"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        </div>
        <div>
          <H2 style={{ fontSize: 74, marginBottom: 20 }}>孫佑嘉</H2>
          <Lead style={{ fontSize: 30, maxWidth: 860, marginBottom: 32 }}>
            從量化研究、教學、領袖社群與營隊設計出發，今天用工作流的角度帶大家實作 AI。
          </Lead>
          <Card tint={palette.peach} style={{ marginBottom: 24, padding: '28px 34px' }}>
            <Pill>現任</Pill>
            <div style={{ marginTop: 20 }}>
              <IntroLine left="遠雄人壽" right="量化交易研究員" />
              <IntroLine left="留學顧問中心" right="老師" />
            </div>
          </Card>
          <Card tint={palette.lavender} style={{ padding: '28px 34px' }}>
            <Pill color={palette.accentDeep}>學經歷</Pill>
            <div style={{ marginTop: 20 }}>
              <IntroLine left="陽明交通大學財金所" right="博士" />
              <IntroLine left="清大領袖社" right="社長 / 輔導員" />
              <IntroLine left="不服來辯全國總決賽" right="主持人" />
              <IntroLine left="3Q青少年領袖成長營" right="營隊顧問 / 全國總招生" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  </PageShell>
);

const VideoCase: Page = () => (
  <PageShell>
    <div style={{ padding: '88px 112px' }}>
      <Eyebrow>影片案例</Eyebrow>
      <H2 style={{ maxWidth: 1420 }}>當 token 變成新的工作投入，成本也會變成生產力問題</H2>
      <div style={{ display: 'grid', gridTemplateColumns: '1030px 1fr', gap: 34, marginTop: 42, alignItems: 'start' }}>
        <div>
          <div
            style={{
              height: 580,
              borderRadius: 14,
              overflow: 'hidden',
              background: palette.navyDeep,
              border: `1px solid ${palette.line}`,
              boxShadow: '0 22px 60px rgba(59, 53, 42, 0.14)',
            }}
          >
            <video
              src={jensenVideo}
              controls
              playsInline
              style={{ width: '100%', height: '100%', display: 'block', objectFit: 'contain', background: palette.navyDeep }}
            />
          </div>
          <div style={{ fontSize: 22, color: palette.muted, marginTop: 18 }}>
            影片可在 OpenSlide 網頁版播放；若輸出 PDF，需改用截圖或 QR code。
          </div>
        </div>
        <div style={{ display: 'grid', gap: 18 }}>
          <PromptCard tint={palette.rose} title="先看一個問題" text="如果 AI 使用本身有成本，為什麼有人反而希望高價人才多花 token？" />
          <PromptCard tint={palette.mint} title="判斷槓桿" text="token 成本什麼時候是浪費，什麼時候是在放大人的時間價值？" />
          <PromptCard tint={palette.yellow} title="帶回今天主題" text="免費、付費與高算力工具，最後都要回到任務是否值得投入資源。" />
        </div>
      </div>
    </div>
  </PageShell>
);

const AiCostCover: Page = () => (
  <PageShell dark>
    <div style={{ padding: '140px 140px 0 140px' }}>
      <Eyebrow dark>AI 成本與服務分層</Eyebrow>
      <H1 dark style={{ maxWidth: 1320 }}>
        AI 成本與
        <br />
        付費分層
      </H1>
      <Lead dark style={{ marginTop: 36, maxWidth: 1180 }}>
        從資料中心、模型服務到資源配額，學會判斷哪些任務值得借助更大的算力。
      </Lead>
      <div style={{ display: 'flex', gap: 18, marginTop: 58 }}>
        <Pill>成本基礎</Pill>
        <Pill color={palette.teal}>免費付費</Pill>
        <Pill color={palette.amber}>實作任務</Pill>
      </div>
    </div>
  </PageShell>
);

const AgentConcept: Page = () => (
  <PageShell>
    <div style={{ padding: '96px 112px' }}>
      <Eyebrow>Agent 觀念 01</Eyebrow>
      <H2>從「問 AI」到「讓 AI 推進任務」</H2>
      <Lead style={{ marginTop: 22, maxWidth: 1360 }}>
        對話式 AI 擅長回答；Agent 更像一個會拆解任務、使用工具、檢查結果並回報進度的工作流程。
      </Lead>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginTop: 54 }}>
        <AgentCard
          label="對話式 AI"
          title="你問一句，它回一句"
          text="適合發想、摘要、翻譯、解釋概念與快速產出文字。這是最自然、也最常見的入口。"
          tint={palette.sky}
        />
        <AgentCard
          label="工作流程 AI"
          title="把任務整理成步驟"
          text="你提供目標與限制，AI 協助整理流程、檢查清單、分工方式或初版方案。"
          tint={palette.lavender}
        />
        <AgentCard
          label="Agent"
          title="在授權範圍內推進任務"
          text="AI 不只回答，還能讀取資料、操作工具、修改檔案、執行檢查，最後回報結果。"
          tint={palette.mint}
        />
      </div>
      <Card tint={palette.navy} style={{ marginTop: 36, color: palette.onDark, padding: '30px 38px' }}>
        <div style={{ fontSize: 34, lineHeight: 1.36, fontWeight: 650 }}>
          Agent 的關鍵不是「更像人」，而是「能不能把任務往前推一小步」。
        </div>
      </Card>
    </div>
  </PageShell>
);

const CodexAgent: Page = () => (
  <PageShell>
    <div style={{ padding: '88px 112px' }}>
      <Eyebrow>Agent 觀念 02 / Codex 範例</Eyebrow>
      <H2 style={{ maxWidth: 1500 }}>Codex 不是只聊天，而是會在專案裡完成一串可檢查的步驟</H2>
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 30, marginTop: 36, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 14 }}>
          <FlowStep number="1" title="理解目標" detail="讀你的需求、目前投影片、素材路徑與設計規則。" tint={palette.peach} />
          <FlowStep number="2" title="拆解任務" detail="把新增投影片拆成內容、版面、頁碼、輸出與驗證。" tint={palette.lavender} />
          <FlowStep number="3" title="操作工具" detail="修改 MD 或 OpenSlide 原始碼，複製圖片/影片，執行 build。" tint={palette.sky} />
          <FlowStep number="4" title="驗證結果" detail="開本機預覽、截圖，檢查有沒有溢位、缺圖或頁碼錯誤。" tint={palette.mint} />
          <FlowStep number="5" title="回報交付" detail="告訴你改了哪裡、檔案在哪裡，還有什麼限制或下一步。" tint={palette.yellow} />
        </div>
        <div>
          <Card tint={palette.rose} style={{ padding: 36, minHeight: 350 }}>
            <div style={{ fontSize: 32, fontWeight: 760, color: palette.ink, marginBottom: 28 }}>使用方式的差別</div>
            <div style={{ fontSize: 31, lineHeight: 1.45, color: palette.slate, marginBottom: 30 }}>
              對 ChatGPT，你常說：
              <br />
              <strong style={{ color: palette.ink }}>「幫我想。」</strong>
            </div>
            <div style={{ fontSize: 31, lineHeight: 1.45, color: palette.slate }}>
              對 Codex 這類 Agent，你可以說：
              <br />
              <strong style={{ color: palette.ink }}>「幫我完成，並驗證。」</strong>
            </div>
          </Card>
          <Card tint={palette.navy} style={{ color: palette.onDark, marginTop: 26, padding: '30px 34px' }}>
            <div style={{ fontSize: 31, lineHeight: 1.36, fontWeight: 650 }}>
              Agent 能力來自「模型 + 工具 + 權限 + 檢查迴圈」，不是單靠一段更長的 prompt。
            </div>
          </Card>
        </div>
      </div>
    </div>
  </PageShell>
);

const EnergyCost: Page = () => (
  <PageShell>
    <div style={{ padding: '104px 112px' }}>
      <Eyebrow>01 / AI 成本基礎</Eyebrow>
      <H2>AI 的成本不只在模型，而是整套電力基礎設施</H2>
      <Lead style={{ marginTop: 22 }}>
        當任務從短問答變成推理、影片生成與 Agent 工作流，成本會一路延伸到 GPU、冷卻、供電與用電基礎設施。
      </Lead>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 54 }}>
        <StatCard label="大型資料中心用電規模" value="100-1000 MW" detail="單一大型資料中心就可能接近小型發電設施等級。" tint={palette.peach} />
        <StatCard label="資料中心用電需求" value="485 -> 950 TWh" detail="全球資料中心用電需求可能在 2025 到 2030 年大幅上升。" tint={palette.sky} />
        <StatCard label="AI 用電成長" value="+50%" detail="AI-focused 資料中心的成長速度，高於整體資料中心。" tint={palette.mint} />
        <StatCard label="2028 電力缺口估計" value="49 GW" detail="資料中心需求快速成長，供電接入可能成為瓶頸。" tint={palette.rose} />
      </div>
      <Card tint={palette.navy} style={{ marginTop: 34, color: palette.onDark, padding: '28px 34px' }}>
        <div style={{ fontSize: 29, lineHeight: 1.4, fontWeight: 650 }}>
          關鍵資料不是為了嚇人，而是要提醒：多上下文、多工具、多步驟任務，背後都會轉換成真實的算力與電力成本。
        </div>
      </Card>
    </div>
  </PageShell>
);

const Tiering: Page = () => (
  <PageShell>
    <div style={{ padding: '104px 112px' }}>
      <Eyebrow>02 / 服務分層</Eyebrow>
      <H2>免費版與付費版，其實是同一套服務的不同資源配額</H2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 56 }}>
        <Card tint={palette.mint} style={{ minHeight: 500 }}>
          <Pill color={palette.green}>免費</Pill>
          <div style={{ fontSize: 48, fontWeight: 760, marginTop: 30, marginBottom: 22 }}>輕功能，配額有限</div>
          <Lead style={{ fontSize: 29 }}>
            適合短問答、摘要、翻譯、簡單腦力激盪與快速查詢。限制通常出現在模型等級、上下文長度、使用頻率與高成本工具。
          </Lead>
        </Card>
        <Card tint={palette.yellow} style={{ minHeight: 500 }}>
          <Pill color={palette.amber}>付費</Pill>
          <div style={{ fontSize: 48, fontWeight: 760, marginTop: 30, marginBottom: 22 }}>更多算力，更多高成本功能</div>
          <Lead style={{ fontSize: 29 }}>
            適合長文件、複雜推理、深度研究、多步驟任務與 Agent / Code 類工具。買到的是更高額度與更穩定的處理能力。
          </Lead>
        </Card>
      </div>
      <div style={{ marginTop: 34, fontSize: 33, color: palette.slate }}>
        任務越長、越複雜、越仰賴工具，免費版與付費版的差距越容易被放大。
      </div>
    </div>
  </PageShell>
);

const PlatformComparison: Page = () => (
  <PageShell>
    <div style={{ padding: '88px 96px' }}>
      <Eyebrow>03 / 平台比較</Eyebrow>
      <H2>ChatGPT、Gemini、Claude：差異集中在四件事</H2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginTop: 40 }}>
        <Provider
          name="ChatGPT"
          tint={palette.sky}
          free="可使用主流模型與基本功能，但高峰或高用量時會受到限制。"
          paid="提供更高使用量、較強模型、更多工具與較穩定體驗。"
          context="付費方案通常有較長上下文與更高額度，適合長文件與多步驟任務。"
          tools="適合對話、寫作、分析、影像、資料處理與程式輔助等多用途工作。"
        />
        <Provider
          name="Gemini"
          tint={palette.mint}
          free="適合一般問答、摘要與 Google 生態系整合的日常使用。"
          paid="提供更高額度、更強模型與更長上下文。"
          context="長上下文是重要賣點，適合處理大量文件、影片或跨資料任務。"
          tools="與 Google 文件、雲端、搜尋與多模態能力搭配時，適合資料整理與內容產出。"
        />
        <Provider
          name="Claude"
          tint={palette.yellow}
          free="適合一般問答、寫作與文字理解，但用量與工具能力有限。"
          paid="提供更高用量，並可搭配 Research、Claude Code 等工作流。"
          context="長文理解、文件整理與程式碼脈絡處理是主要強項。"
          tools="適合長文本、企劃、程式碼協作、研究整理與需要細膩語氣的任務。"
        />
      </div>
    </div>
  </PageShell>
);

const Decision: Page = () => (
  <PageShell>
    <div style={{ padding: '104px 112px' }}>
      <Eyebrow>04 / 使用決策</Eyebrow>
      <H2>什麼時候免費版夠？什麼時候值得付費？</H2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 56 }}>
        <Card tint={palette.mint} style={{ minHeight: 390 }}>
          <Pill color={palette.green}>免費版夠用</Pill>
          <div style={{ fontSize: 46, lineHeight: 1.15, fontWeight: 760, marginTop: 30 }}>短、輕、低頻率</div>
          <Lead style={{ marginTop: 22, fontSize: 29 }}>
            短問答、簡短摘要、簡單翻譯、概念釐清、初步大綱與少量資料比較，通常免費版就能完成。
          </Lead>
        </Card>
        <Card tint={palette.yellow} style={{ minHeight: 390 }}>
          <Pill color={palette.amber}>付費版值得</Pill>
          <div style={{ fontSize: 46, lineHeight: 1.15, fontWeight: 760, marginTop: 30 }}>長、複雜、高頻率</div>
          <Lead style={{ marginTop: 22, fontSize: 29 }}>
            長文件、多輪任務、研究資料整理、程式碼支援、多步驟規劃與 Agent 工作流，付費版更容易穩定交付。
          </Lead>
        </Card>
      </div>
      <Card tint={palette.lavender} style={{ marginTop: 38, padding: 34 }}>
        <div style={{ fontSize: 42, fontWeight: 760, textAlign: 'center' }}>
          任務成本 = 模型強度 × 上下文長度 × 工具次數 × 使用頻率
        </div>
      </Card>
    </div>
  </PageShell>
);

const Bridge: Page = () => (
  <PageShell dark>
    <div style={{ padding: '170px 150px' }}>
      <Eyebrow dark>從知識到實作</Eyebrow>
      <H1 dark style={{ maxWidth: 1340, fontSize: 104 }}>
        答案變得便宜，
        <br />
        好的問題與分工變得更有價值。
      </H1>
      <Lead dark style={{ marginTop: 44, fontSize: 36 }}>
        接下來的練習不是比誰會問，而是比誰能把模糊問題拆解、分配任務、整理工具，並在有限時間內交付可行提案。
      </Lead>
    </div>
  </PageShell>
);

const PracticeScenarios: Page = () => (
  <PageShell>
    <div style={{ padding: '104px 112px' }}>
      <Eyebrow>05 / AI 輔助實作</Eyebrow>
      <H2>三個情境，練習用 AI 把模糊任務變成可執行方案</H2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginTop: 58 }}>
        <Scenario
          mark="A"
          title="大型校園活動"
          subtitle="台科大園遊會 / 台大杜鵑花節：設計活動主題、攤位動線、人流管理與宣傳策略。"
          tint={palette.rose}
          image={scenarioCampusFair}
        />
        <Scenario
          mark="B"
          title="期初招生茶會"
          subtitle="讓新生快速理解社團特色與加入流程，提高到場率、報名率與活動後追蹤效率。"
          tint={palette.yellow}
          image={scenarioOrientationTea}
        />
        <Scenario
          mark="C"
          title="社團出遊"
          subtitle="設計旅遊行程、交通安排、預算估算、分工表與成員注意事項。"
          tint={palette.mint}
          image={scenarioClubTrip}
        />
      </div>
    </div>
  </PageShell>
);

const FortyMinutes: Page = () => (
  <PageShell>
    <div style={{ padding: '92px 112px' }}>
      <Eyebrow>06 / 40 分鐘挑戰</Eyebrow>
      <H2>時間限制 40 分鐘，各組完成 5 分鐘簡報提案</H2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18, marginTop: 50 }}>
        <StepBox time="0-5 分鐘" title="釐清問題" detail="選定情境，確認目標對象、限制條件與成功標準。" tint={palette.peach} />
        <StepBox time="5-15 分鐘" title="詢問 AI" detail="產生可能策略、問題清單、資料需求與初步架構。" tint={palette.lavender} />
        <StepBox time="15-28 分鐘" title="生成方案" detail="形成活動主軸、流程、分工、宣傳方式、預算與風險控管。" tint={palette.sky} />
        <StepBox time="28-35 分鐘" title="收斂修稿" detail="比較方案優缺點，刪掉不合理內容，補上關鍵細節。" tint={palette.mint} />
        <StepBox time="35-40 分鐘" title="簡報演練" detail="準備 5 分鐘提案，確認誰講、講什麼、怎麼收尾。" tint={palette.yellow} />
      </div>
      <Card tint={palette.navy} style={{ marginTop: 40, color: palette.onDark, padding: '32px 42px' }}>
        <div style={{ fontSize: 35, lineHeight: 1.34, fontWeight: 650 }}>
          關鍵不是「AI 幫我做完」，而是用 AI 加速：理解場景、產生選項、測試盲點、壓縮決策時間。
        </div>
      </Card>
    </div>
  </PageShell>
);

const Roles: Page = () => (
  <PageShell>
    <div style={{ padding: '92px 112px' }}>
      <Eyebrow>07 / 小組分工</Eyebrow>
      <H2>把 AI 變成團隊工作流，而不是一個人的搜尋框</H2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 48 }}>
        <Role role="組長 / PM" task="確認問題定義、分配任務、控管時間與最後取捨。" tint={palette.peach} />
        <Role role="搜尋資料組" task="用 AI 協助找背景資料、競品案例、限制條件與可行參考。" tint={palette.rose} />
        <Role role="活動規劃 / 主辦人" task="設計活動主軸、流程安排、宣傳節奏與風險控管。" tint={palette.mint} />
        <Role role="提案簡報手" task="統整內容、排出簡報頁面架構，準備 5 分鐘說明。" tint={palette.sky} />
      </div>
      <div style={{ marginTop: 42, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        <Card tint={palette.rose} style={{ padding: 26 }}>
          <div style={{ fontSize: 28, fontWeight: 760 }}>情境 A</div>
          <div style={{ fontSize: 22, color: palette.slate, marginTop: 10 }}>活動主題、動線規劃、宣傳節奏、人流與預算假設。</div>
        </Card>
        <Card tint={palette.yellow} style={{ padding: 26 }}>
          <div style={{ fontSize: 28, fontWeight: 760 }}>情境 B</div>
          <div style={{ fontSize: 22, color: palette.slate, marginTop: 10 }}>招生亮點、茶會流程、報名誘因、追蹤訊息。</div>
        </Card>
        <Card tint={palette.mint} style={{ padding: 26 }}>
          <div style={{ fontSize: 28, fontWeight: 760 }}>情境 C</div>
          <div style={{ fontSize: 22, color: palette.slate, marginTop: 10 }}>行程表、交通預算、風險提醒、分工與注意事項。</div>
        </Card>
      </div>
    </div>
  </PageShell>
);

const Closing: Page = () => (
  <PageShell>
    <div style={{ padding: '150px 140px' }}>
      <Eyebrow>08 / 最後一個觀念</Eyebrow>
      <H1 style={{ fontSize: 104, maxWidth: 1360 }}>
        會用 AI，不是一直付錢，
        <br />
        而是知道什麼任務值得買算力。
      </H1>
      <Lead style={{ marginTop: 42, fontSize: 36, maxWidth: 1260 }}>
        免費版讓你練習思考；付費版讓你擴大上下文、提高穩定性、交付更複雜的成果。真正的價值在於，把工具成本變成團隊決策。
      </Lead>
      <div style={{ marginTop: 56, display: 'flex', gap: 18 }}>
        <Pill color={palette.green}>短任務先用免費</Pill>
        <Pill color={palette.amber}>複雜任務值得付費</Pill>
        <Pill>團隊分工才有槓桿</Pill>
      </div>
    </div>
  </PageShell>
);

export const meta: SlideMeta = {
  title: '4D領袖進化營 AI實作',
  createdAt: '2026-06-16T17:30:59.092Z',
};

export default [
  ProgramCover,
  Intro,
  VideoCase,
  AiCostCover,
  AgentConcept,
  CodexAgent,
  EnergyCost,
  Tiering,
  PlatformComparison,
  Decision,
  Bridge,
  PracticeScenarios,
  FortyMinutes,
  Roles,
  Closing,
] satisfies Page[];
