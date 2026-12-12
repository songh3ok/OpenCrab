import Link from 'next/link'
import NetworkCanvas from '../components/NetworkCanvas'

const FEATURES = [
  {
    icon: '◈',
    title: 'MetaOntology 문법',
    body: 'Subject · Resource · Concept · Evidence · Outcome … 9가지 노드 타입과 스키마 검증으로 지식을 구조화합니다.',
  },
  {
    icon: '⌖',
    title: '하이브리드 검색',
    body: '벡터 + BM25 + 그래프 확장을 RRF로 결합. 멀티홉 엣지 가중치로 관련 지식을 정확히 찾아냅니다.',
  },
  {
    icon: '⛨',
    title: 'ReBAC 정책 필터링',
    body: '관계 기반 접근 제어로 누가 어떤 노드를 볼 수 있는지 쿼리 단계에서 걸러냅니다.',
  },
  {
    icon: '⟳',
    title: '워크플로 & 승인',
    body: 'pending → approved → completed 상태 머신과 감사 로그. 모든 쓰기에는 영수증 ID가 남습니다.',
  },
  {
    icon: '⎈',
    title: 'MCP 네이티브',
    body: 'Claude Code, n8n, LangGraph 등 OpenClaw 호환 에이전트에 플러그인처럼 바로 연결됩니다.',
  },
  {
    icon: '✦',
    title: 'CrabHarness',
    body: '증거 수집을 계획하고, 3단계 게이트로 검증해 승격 패키지까지 자동으로 만들어 줍니다.',
  },
]

const STEPS = [
  { n: '01', t: 'Ingest', d: '문서·노트·웹에서 지식을 수집해 후보 노드로 만듭니다.' },
  { n: '02', t: 'Validate', d: '스키마와 증거 게이트로 검증하고 중복은 사람이 검토합니다.' },
  { n: '03', t: 'Promote', d: '승인된 후보를 정식 온톨로지로 승격하고 출처를 연결합니다.' },
  { n: '04', t: 'Query', d: '에이전트가 MCP로 질의하고 그래프로 시각화합니다.' },
]

const STATS = [
  { v: '9', l: 'Node types' },
  { v: '3', l: 'Validation gates' },
  { v: 'MCP', l: 'Agent protocol' },
  { v: '∞', l: 'Graph depth' },
]

export default function Home() {
  return (
    <div className="fixed inset-0 overflow-y-auto overflow-x-hidden bg-[#0d0d0d] text-[#faf2d6]">
      <style>{`
        @keyframes oc-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes oc-rise { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }
        @keyframes oc-shine { to { background-position: 200% center } }
        .oc-rise { animation: oc-rise .9s cubic-bezier(.2,.7,.2,1) both }
        .oc-shine {
          background: linear-gradient(90deg,#f8c537,#fe8019,#d3869b,#f8c537);
          background-size: 200% auto; -webkit-background-clip: text; background-clip: text;
          color: transparent; animation: oc-shine 6s linear infinite;
        }
        .oc-card { transition: transform .25s, border-color .25s, box-shadow .25s }
        .oc-card:hover { transform: translateY(-4px); border-color: rgba(248,197,55,.55);
          box-shadow: 0 18px 50px rgba(248,197,55,.10) }
        @media (prefers-reduced-motion: reduce) { .oc-rise, .oc-shine, .oc-float { animation: none !important } }
      `}</style>

      {/* NAV */}
      <header className="fixed inset-x-0 top-0 z-20 border-b border-white/5 bg-[#0d0d0d]/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <span className="flex items-center gap-2 text-base font-semibold tracking-wide">
            <span className="text-[#f8c537]">🦀</span> OpenCrab
          </span>
          <nav className="flex items-center gap-5 text-sm text-[#bdae93]">
            <a href="#features" className="hidden hover:text-[#f8c537] sm:block">기능</a>
            <a href="#flow" className="hidden hover:text-[#f8c537] sm:block">작동 방식</a>
            <Link
              href="/dashboard"
              className="rounded-md border border-[#f8c537]/40 px-3.5 py-1.5 text-[#f8c537] transition hover:bg-[#f8c537]/10"
            >
              대시보드 열기
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-14">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(248,197,55,0.13),transparent_60%)]" />
        <NetworkCanvas />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0d0d0d] to-transparent" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="oc-rise mb-6 inline-flex items-center gap-2 rounded-full border border-[#f8c537]/30 bg-[#f8c537]/5 px-4 py-1.5 text-xs tracking-widest text-[#f8c537]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#f8c537]" />
            METAONTOLOGY OS · MCP SERVER PLUGIN
          </div>

          <div className="oc-rise oc-float mx-auto mb-4 text-7xl drop-shadow-[0_0_30px_rgba(248,197,55,0.45)]" style={{ animation: 'oc-rise .9s both, oc-float 5s ease-in-out infinite', animationDelay: '0s, .9s' }}>
            🦀
          </div>

          <h1 className="oc-rise break-keep text-[2.5rem] font-extrabold leading-[1.15] tracking-tight sm:text-7xl" style={{ animationDelay: '.1s' }}>
            모든 AI는 결국<br />
            <span className="oc-shine">온톨로지로 진화한다</span>
          </h1>

          <p className="oc-rise mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#bdae93] sm:text-lg" style={{ animationDelay: '.25s' }}>
            갑각류가 게의 형태로 수렴하듯, 충분히 발전한 에이전트 환경은 구조화된 지식으로 수렴합니다.
            OpenCrab은 MetaOntology OS 문법을 모든 에이전트에 연결하는 MCP 서버입니다.
          </p>

          <div className="oc-rise mt-9 flex flex-wrap items-center justify-center gap-4" style={{ animationDelay: '.4s' }}>
            <Link
              href="/dashboard"
              className="rounded-lg bg-[#f8c537] px-7 py-3 text-sm font-bold text-[#1a1a1a] shadow-[0_0_40px_rgba(248,197,55,0.35)] transition hover:-translate-y-0.5 hover:bg-[#ffd75e]"
            >
              시작하기 →
            </Link>
            <a
              href="https://github.com/songh3ok/OpenCrab"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-white/15 px-7 py-3 text-sm font-semibold text-[#faf2d6] transition hover:border-[#f8c537]/60 hover:text-[#f8c537]"
            >
              GitHub
            </a>
          </div>

          <div className="oc-rise mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4" style={{ animationDelay: '.55s' }}>
            {STATS.map((s) => (
              <div key={s.l} className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-4 backdrop-blur">
                <div className="text-2xl font-bold text-[#f8c537]">{s.v}</div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-[#7c6f64]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-5 py-24">
        <p className="text-center text-xs font-semibold tracking-[0.3em] text-[#f8c537]">FEATURES</p>
        <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">지식을 구조로, 구조를 힘으로</h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="oc-card rounded-2xl border border-white/10 bg-[#161616] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f8c537]/10 text-xl text-[#f8c537]">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#bdae93]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FLOW */}
      <section id="flow" className="border-y border-white/5 bg-[#111] py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-center text-xs font-semibold tracking-[0.3em] text-[#f8c537]">HOW IT WORKS</p>
          <h2 className="mt-3 text-center text-3xl font-bold sm:text-4xl">수집에서 질의까지, 네 단계</h2>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative rounded-2xl border border-white/10 bg-[#161616] p-6">
                <div className="text-4xl font-black text-[#f8c537]/25">{s.n}</div>
                <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#bdae93]">{s.d}</p>
                {i < STEPS.length - 1 && (
                  <span className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-[#f8c537]/50 lg:block">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden px-5 py-28 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(248,197,55,0.16),transparent_65%)]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold sm:text-5xl">지금, 당신의 에이전트를 진화시키세요</h2>
          <p className="mt-4 text-[#bdae93]">대시보드에서 온톨로지 그래프를 탐색해 보세요.</p>
          <Link
            href="/dashboard"
            className="mt-9 inline-block rounded-lg bg-[#f8c537] px-9 py-3.5 text-sm font-bold text-[#1a1a1a] shadow-[0_0_50px_rgba(248,197,55,0.35)] transition hover:-translate-y-0.5 hover:bg-[#ffd75e]"
          >
            대시보드 열기 →
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/5 py-8 text-center text-xs text-[#7c6f64]">
        © OpenCrab · MetaOntology OS MCP Server Plugin
      </footer>
    </div>
  )
}
