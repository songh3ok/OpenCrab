import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '달빛찻집 — 달이 머무는 밤의 차 한 잔',
  description: '해가 지면 문을 여는 달빛찻집. 계절의 찻잎과 다식, 고요한 밤을 내어 드립니다.',
}

// Deterministic pseudo-random so server and client render the same stars.
function stars(count: number) {
  let s = 7
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: rnd() * 100,
    y: rnd() * 100,
    size: 1 + rnd() * 2,
    delay: rnd() * 6,
    dur: 3 + rnd() * 4,
  }))
}
const STARS = stars(90)

const TEAS = [
  { name: '달맞이 국화차', note: '말린 감국을 우려 은은한 단내와 맑은 끝맛', price: '6,500', tag: '시그니처' },
  { name: '보름 우롱', note: '대만 고산 우롱, 난꽃 향이 오래 머무는 한 잔', price: '7,500', tag: '' },
  { name: '그믐 흑차', note: '깊게 숙성된 보이차, 묵직하고 따뜻한 밤의 맛', price: '7,000', tag: '' },
  { name: '유자 달빛', note: '남해 유자청과 따뜻한 잎차, 겨울이면 더 좋은', price: '6,500', tag: '계절' },
  { name: '대추 생강차', note: '속이 풀리는 달큰함, 늦은 밤 손님께 인기', price: '6,000', tag: '' },
  { name: '말차 구름라떼', note: '제주 말차에 구름처럼 올린 우유 거품', price: '7,500', tag: '' },
]

const SWEETS = [
  { name: '달떡', note: '쑥과 팥을 품은 쫀득한 보름달 모양 찰떡' },
  { name: '약과 한 접시', note: '직접 튀겨 조청에 잰 손바닥 약과' },
  { name: '밤 양갱', note: '통밤이 박힌 진한 팥 양갱' },
]

const HOURS = [
  { d: '화 – 금', t: '오후 6시 – 밤 12시' },
  { d: '토 · 일', t: '오후 4시 – 밤 12시' },
  { d: '월요일', t: '달도 쉬어 갑니다' },
]

export default function Teahouse() {
  return (
    <div className="th-root fixed inset-0 overflow-y-auto overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@300;400;600;700&display=swap');
        .th-root{
          --ink:#0a1020; --ink2:#0f1830; --card:#111c36; --moon:#f4ecc8; --gold:#e8c777;
          --text:#efe8d2; --muted:#a9a58f; --line:rgba(232,199,119,.22);
          background:linear-gradient(180deg,#070b18 0%,#0d1730 45%,#0a1020 100%);
          color:var(--text); font-family:'Noto Serif KR','Nanum Myeongjo',serif; scroll-behavior:smooth;
        }
        .th-root *{ box-sizing:border-box }
        .th-wrap{ max-width:1040px; margin:0 auto; padding:0 22px }
        @keyframes th-twinkle{ 0%,100%{opacity:.15} 50%{opacity:1} }
        @keyframes th-glow{ 0%,100%{ box-shadow:0 0 50px 14px rgba(244,236,200,.28) } 50%{ box-shadow:0 0 70px 22px rgba(244,236,200,.4) } }
        @keyframes th-halo{ 0%,100%{ opacity:.8; transform:scale(1) } 50%{ opacity:1; transform:scale(1.08) } }
        @keyframes th-steam{ 0%{ transform:translateY(0) scaleX(1); opacity:0 } 25%{ opacity:.7 }
                             100%{ transform:translateY(-70px) scaleX(1.6); opacity:0 } }
        @keyframes th-sway{ 0%,100%{ transform:rotate(-3deg) } 50%{ transform:rotate(3deg) } }
        @keyframes th-rise{ from{ opacity:0; transform:translateY(22px) } to{ opacity:1; transform:none } }
        @keyframes th-drift{ from{ transform:translateX(-20px) } to{ transform:translateX(20px) } }
        .th-star{ position:absolute; border-radius:50%; background:#fff; animation:th-twinkle ease-in-out infinite }
        .th-moon{ width:170px; height:170px; border-radius:50%;
          background:radial-gradient(circle at 35% 35%,#fffbe6,#f4ecc8 55%,#d9cf9f);
          animation:th-glow 7s ease-in-out infinite; position:relative }
        .th-moon::before,.th-moon::after{ content:''; position:absolute; border-radius:50%; background:rgba(160,150,100,.18) }
        .th-moon::before{ width:34px; height:34px; left:46px; top:50px }
        .th-moon::after{ width:22px; height:22px; left:108px; top:98px }
        .th-halo{ position:absolute; left:50%; top:50%; width:560px; height:560px; margin:-280px 0 0 -280px; border-radius:50%; pointer-events:none;
          background:radial-gradient(circle,rgba(244,236,200,.22) 0%,rgba(244,236,200,.08) 38%,transparent 68%); animation:th-halo 7s ease-in-out infinite }
        .th-rise{ animation:th-rise 1s cubic-bezier(.2,.7,.2,1) both }
        .th-steam{ position:absolute; bottom:56px; width:10px; height:46px; border-radius:50%;
          background:linear-gradient(180deg,transparent,rgba(244,236,200,.55),transparent); filter:blur(5px);
          animation:th-steam 4.5s ease-out infinite }
        .th-lantern{ transform-origin:top center; animation:th-sway 5s ease-in-out infinite }
        .th-cloud{ position:absolute; height:34px; border-radius:40px; background:rgba(244,236,200,.05);
          filter:blur(10px); animation:th-drift 14s ease-in-out infinite alternate }
        .th-card{ background:var(--card); border:1px solid var(--line); border-radius:14px; padding:22px;
          transition:transform .3s,border-color .3s,box-shadow .3s }
        .th-card:hover{ transform:translateY(-4px); border-color:rgba(232,199,119,.6); box-shadow:0 18px 50px rgba(232,199,119,.08) }
        .th-h2{ font-size:clamp(1.6rem,4.5vw,2.3rem); font-weight:600; letter-spacing:.04em; text-align:center }
        .th-eyebrow{ text-align:center; color:var(--gold); letter-spacing:.4em; font-size:.75rem; margin-bottom:10px }
        .th-divider{ width:56px; height:1px; background:var(--gold); margin:18px auto 0; opacity:.7 }
        .th-btn{ display:inline-block; padding:13px 32px; border-radius:999px; font-weight:600; letter-spacing:.08em;
          background:var(--gold); color:#1a1405; text-decoration:none; transition:transform .2s, box-shadow .2s;
          box-shadow:0 0 36px rgba(232,199,119,.3) }
        .th-btn:hover{ transform:translateY(-2px); box-shadow:0 0 50px rgba(232,199,119,.5) }
        .th-btn.ghost{ background:transparent; color:var(--gold); border:1px solid var(--line); box-shadow:none }
        .th-btn.ghost:hover{ background:rgba(232,199,119,.08) }
        @media (prefers-reduced-motion:reduce){ .th-star,.th-moon,.th-halo,.th-steam,.th-lantern,.th-cloud,.th-rise{ animation:none !important } }
      ` }} />

      {/* NAV */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 30, background: 'rgba(7,11,24,.65)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(232,199,119,.1)' }}>
        <div className="th-wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56 }}>
          <span style={{ color: 'var(--moon)', fontWeight: 700, letterSpacing: '.12em' }}>☾ 달빛찻집</span>
          <nav style={{ display: 'flex', gap: 22, fontSize: 14, color: 'var(--muted)' }}>
            <a href="#story" style={{ color: 'inherit', textDecoration: 'none' }}>이야기</a>
            <a href="#menu" style={{ color: 'inherit', textDecoration: 'none' }}>차림표</a>
            <a href="#visit" style={{ color: 'inherit', textDecoration: 'none' }}>찾아오시는 길</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '90px 22px 60px' }}>
        {STARS.map((s) => (
          <span key={s.id} className="th-star" style={{ left: `${s.x}%`, top: `${s.y * 0.8}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
        ))}
        <span className="th-cloud" style={{ width: 260, top: '24%', left: '6%' }} />
        <span className="th-cloud" style={{ width: 340, top: '58%', right: '4%', animationDuration: '18s' }} />

        {/* hanging lanterns */}
        {[{ l: '9%', h: 90 }, { l: '16%', h: 140 }, { r: '12%', h: 110 }, { r: '20%', h: 160 }].map((p, i) => (
          <div key={i} className="th-lantern" style={{ position: 'absolute', top: 0, left: p.l, right: p.r, animationDelay: `${i * 0.8}s` }}>
            <div style={{ width: 1, height: p.h, background: 'rgba(232,199,119,.4)', margin: '0 auto' }} />
            <div style={{ width: 34, height: 44, borderRadius: '45%', background: 'radial-gradient(circle at 50% 40%,#ffd98a,#e08a3c 70%)', boxShadow: '0 0 30px 8px rgba(255,170,70,.35)', margin: '0 auto' }} />
          </div>
        ))}

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <div className="th-rise" style={{ display: 'flex', justifyContent: 'center', marginBottom: 38 }}>
            <div style={{ position: 'relative' }}><span className="th-halo" /><div className="th-moon" /></div>
          </div>
          <p className="th-rise" style={{ color: 'var(--gold)', letterSpacing: '.5em', fontSize: 13, animationDelay: '.2s' }}>MOONLIGHT TEAHOUSE</p>
          <h1 className="th-rise" style={{ fontSize: 'clamp(3rem,11vw,6rem)', fontWeight: 700, letterSpacing: '.08em', margin: '14px 0 10px', color: 'var(--moon)', textShadow: '0 0 40px rgba(244,236,200,.35)', animationDelay: '.35s' }}>
            달빛찻집
          </h1>
          <p className="th-rise" style={{ color: 'var(--muted)', fontSize: 'clamp(1rem,2.6vw,1.2rem)', lineHeight: 1.9, wordBreak: 'keep-all', animationDelay: '.5s' }}>
            해가 지면 문을 여는 집.<br />달이 머무는 동안, 차 한 잔 천천히 드세요.
          </p>
          <div className="th-rise" style={{ marginTop: 34, display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '.65s' }}>
            <a href="#menu" className="th-btn">차림표 보기</a>
            <a href="#visit" className="th-btn ghost">찾아오시는 길</a>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section id="story" style={{ padding: '90px 0' }}>
        <div className="th-wrap" style={{ display: 'grid', gap: 48, gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', alignItems: 'center' }}>
          {/* teacup illustration */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: 240, height: 240 }}>
              {[70, 105, 140].map((l, i) => (
                <span key={l} className="th-steam" style={{ left: l, animationDelay: `${i * 1.4}s` }} />
              ))}
              <svg viewBox="0 0 240 150" width="240" style={{ position: 'absolute', bottom: 20, left: 0 }} aria-hidden="true">
                <ellipse cx="120" cy="128" rx="100" ry="10" fill="rgba(0,0,0,.35)" />
                <path d="M40 50 H200 Q200 120 120 124 Q40 120 40 50Z" fill="#1c2b52" stroke="#e8c777" strokeWidth="2" />
                <ellipse cx="120" cy="50" rx="80" ry="12" fill="#c98a2e" stroke="#e8c777" strokeWidth="2" />
                <ellipse cx="120" cy="50" rx="80" ry="12" fill="url(#g)" />
                <path d="M200 66 Q236 66 228 92 Q220 112 192 104" fill="none" stroke="#e8c777" strokeWidth="6" strokeLinecap="round" />
                <defs>
                  <radialGradient id="g"><stop offset="0" stopColor="#f4ecc8" stopOpacity=".5" /><stop offset="1" stopColor="#f4ecc8" stopOpacity="0" /></radialGradient>
                </defs>
                <circle cx="96" cy="48" r="3" fill="#fffbe6" opacity=".8" />
              </svg>
            </div>
          </div>
          <div>
            <p className="th-eyebrow" style={{ textAlign: 'left' }}>OUR STORY</p>
            <h2 className="th-h2" style={{ textAlign: 'left' }}>달이 뜨면 불을 밝힙니다</h2>
            <div className="th-divider" style={{ marginLeft: 0 }} />
            <p style={{ marginTop: 24, lineHeight: 2, color: 'var(--muted)', wordBreak: 'keep-all' }}>
              낮의 소란이 가라앉고 나면 비로소 차 맛이 또렷해집니다. 달빛찻집은 그런 시간을 위한 작은 찻집입니다.
              계절마다 찻잎을 고르고, 물의 온도와 우리는 시간을 손님 한 분 한 분께 맞춰 내어 드립니다.
            </p>
            <p style={{ marginTop: 14, lineHeight: 2, color: 'var(--muted)', wordBreak: 'keep-all' }}>
              서두르지 않아도 됩니다. 창가에 앉아 달이 옮겨 가는 걸 바라보다 보면 한 잔은 어느새 식어 있고, 두 잔째가 시작됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" style={{ padding: '80px 0', background: 'linear-gradient(180deg,transparent,rgba(17,28,54,.55),transparent)' }}>
        <div className="th-wrap">
          <p className="th-eyebrow">MENU</p>
          <h2 className="th-h2">오늘 밤의 차림표</h2>
          <div className="th-divider" />
          <div style={{ marginTop: 48, display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))' }}>
            {TEAS.map((t) => (
              <div key={t.name} className="th-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--moon)' }}>
                    {t.name}
                    {t.tag && <span style={{ marginLeft: 8, fontSize: 11, color: '#1a1405', background: 'var(--gold)', borderRadius: 99, padding: '2px 8px', fontWeight: 600 }}>{t.tag}</span>}
                  </h3>
                  <span style={{ color: 'var(--gold)', whiteSpace: 'nowrap' }}>{t.price}</span>
                </div>
                <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.8, color: 'var(--muted)', wordBreak: 'keep-all' }}>{t.note}</p>
              </div>
            ))}
          </div>

          <h3 style={{ marginTop: 64, textAlign: 'center', color: 'var(--gold)', letterSpacing: '.3em', fontSize: 14 }}>다식 · 茶食</h3>
          <div style={{ marginTop: 22, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))' }}>
            {SWEETS.map((s) => (
              <div key={s.name} className="th-card" style={{ textAlign: 'center' }}>
                <h4 style={{ color: 'var(--moon)', fontWeight: 600 }}>{s.name}</h4>
                <p style={{ marginTop: 8, fontSize: 14, lineHeight: 1.8, color: 'var(--muted)', wordBreak: 'keep-all' }}>{s.note}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 26, textAlign: 'center', fontSize: 12, color: '#6f6c5d' }}>※ 가격은 원 단위이며, 샘플 구성입니다.</p>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" style={{ padding: '90px 0' }}>
        <div className="th-wrap">
          <p className="th-eyebrow">VISIT</p>
          <h2 className="th-h2">찾아오시는 길</h2>
          <div className="th-divider" />
          <div style={{ marginTop: 48, display: 'grid', gap: 22, gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
            <div className="th-card">
              <h3 style={{ color: 'var(--gold)', letterSpacing: '.2em', fontSize: 14, marginBottom: 16 }}>영업 시간</h3>
              {HOURS.map((h) => (
                <div key={h.d} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px dashed rgba(232,199,119,.15)', fontSize: 15 }}>
                  <span>{h.d}</span>
                  <span style={{ color: 'var(--muted)' }}>{h.t}</span>
                </div>
              ))}
            </div>
            <div className="th-card">
              <h3 style={{ color: 'var(--gold)', letterSpacing: '.2em', fontSize: 14, marginBottom: 16 }}>위치 · 안내</h3>
              <p style={{ lineHeight: 2, color: 'var(--muted)', wordBreak: 'keep-all' }}>
                서울 종로구 달빛로 12길 3 (샘플 주소)<br />
                전화 02-000-0000<br />
                조용한 대화를 위해 단체 예약은 4인까지 받습니다.
              </p>
            </div>
          </div>
          <div style={{ marginTop: 52, textAlign: 'center' }}>
            <a href="tel:020000000" className="th-btn">자리 문의하기</a>
          </div>
        </div>
      </section>

      <footer style={{ padding: '36px 0 48px', textAlign: 'center', color: '#6f6c5d', fontSize: 13, borderTop: '1px solid rgba(232,199,119,.1)' }}>
        ☾ 달빛찻집 · 달이 머무는 밤의 차 한 잔
      </footer>
    </div>
  )
}
