import React, { useMemo, useState } from 'react'

// Text-first, chapter-separated Mallorca style for Sapporo 3박4일 (paks_h)

const encode = (s) => encodeURIComponent(s)

const gmaps = {
  place: (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`,
  dir: (origin, destination, waypoints = [], travel = 'transit') => {
    const base = `https://www.google.com/maps/dir/?api=1`
    const wp = waypoints.length ? `&waypoints=${encode(waypoints.join('|'))}` : ''
    return `${base}&origin=${encode(origin)}&destination=${encode(destination)}&travelmode=${travel}${wp}`
  },
}

const originDefault = 'Sapporo Excel Hotel Tokyu'

const EXT = {
  hotel: {
    name: '삿포로 엑셀 호텔 도큐',
    agoda: 'https://www.agoda.com/ko-kr/sapporo-excel-hotel-tokyu/hotel/sapporo-jp.html?cid=1719676',
    map: gmaps.place('Sapporo Excel Hotel Tokyu'),
    addr: '〒064-0808 北海道札幌市中央区南8条西5丁目420',
  },
  tours: {
    biei: { name: '흰그림자 투어 (비에이/후라노)', link: 'https://www.whiteshadowtour.co.kr/tour/TourView?code=1683532114' },
    otaru: { name: '라쿠투어 (샤코탄 & 오타루)', link: 'https://smartstore.naver.com/rakutour/products/10149171855' },
  },
  eats: {
    crab: { name: '카니혼케(蟹本家) 삿포로역 본점', site: 'https://www.kani-honke.co.jp/en/location_sapporo.html', map: gmaps.place('Kani Honke Sapporo Station Main Branch') },
    soupcurry: { name: 'Suage+ (스아게) 수프카레', site: 'https://suage.info/', map: gmaps.place('Suage Sapporo') },
    jingisukan: { name: '삿포로 비어 가든 (징키스칸)', site: 'https://sapporo-bier-garten.jp/', map: gmaps.place('Sapporo Beer Garden') },
    k1: { name: '돈부리차야 (Nijo Market)', site: 'https://donburi.jp/en/', map: gmaps.place('Donburi Chaya Nijo Market') },
    k2: { name: '키타노 구르메테이 (Curb Market)', site: 'https://www.kitanogurume.co.jp/en/', map: gmaps.place('Kitanogurume-tei Sapporo') },
    izakaya: { name: '이자카야 炭火居酒屋 炎(えん)', site: 'https://www.hotpepper.jp/strJ000981454/', map: gmaps.place('炭火居酒屋 炎 札幌') },
  },
}

// UI Primitives
const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-slate-200/60 bg-white p-5 md:p-6 shadow-[0_2px_16px_rgba(0,0,0,.05)] ${className}`}>{children}</div>
)
const Badge = ({ children }) => (
  <span className="px-2 py-[3px] rounded-lg bg-sky-50 text-sky-700 border border-sky-100 text-[11px] font-semibold">{children}</span>
)
const Pill = ({ children }) => <span className="px-2 py-[3px] rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px]">{children}</span>
const LinkBtn = ({ href, children, variant='ghost' }) => {
  const styles = variant === 'primary'
    ? 'bg-sky-600 text-white hover:bg-sky-700'
    : variant === 'soft'
      ? 'bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100/70'
      : 'bg-white border hover:bg-slate-50'
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm ${styles}`}>
      {children} ↗
    </a>
  )
}

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-4">
    <div className="flex items-center gap-3">
      <div className="h-[10px] w-[10px] rounded-full bg-sky-500 shadow-[0_0_0_6px_rgba(56,189,248,.15)]" />
      <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
    </div>
    {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
  </div>
)

const Row = ({ label, children }) => (
  <div className="flex gap-3 items-start py-1.5">
    <div className="w-20 shrink-0 text-xs text-gray-500 font-medium">{label}</div>
    <div className="flex-1 text-[15px] leading-relaxed">{children}</div>
  </div>
)

const Node = ({ time, title, link, note }) => (
  <div className="relative pl-6">
    <div className="absolute left-[6px] top-[8px] w-2 h-2 rounded-full bg-sky-500" />
    <div className="border-l border-sky-200/70 pl-4 -ml-[2px] py-2">
      <div className="flex gap-3">
        {time && <div className="w-14 text-xs text-gray-500 mt-[2px]">{time}</div>}
        <div className="flex-1">
          <div className="text-[15px] font-medium">{title}</div>
          {note && <div className="text-[13px] text-gray-600 mt-0.5">{note}</div>}
          {link && <a href={link} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900 underline underline-offset-4 text-[13px] mt-0.5 inline-block">자세히 보기</a>}
        </div>
      </div>
    </div>
  </div>
)

// Anchored Section wrapper
const Section = ({ id, children }) => (
  <section id={id} className="scroll-mt-24">{children}</section>
)

export default function App() {
  const [origin, setOrigin] = useState(originDefault)

  const dayFlows = useMemo(() => ([
    {
      title: 'DAY 1 · 도착/스스키노/스프카레',
      badge: '도시 산책',
      nodes: [
        { time:'오후', title:`체크인 – ${EXT.hotel.name}`, link: EXT.hotel.agoda },
        { time:'저녁', title:`스프카레 – ${EXT.eats.soupcurry.name}`, link: EXT.eats.soupcurry.site, note:'대기 많음 · 웨이팅 감안' },
        { time:'밤', title:'스스키노 야경 · 라멘요코초', link: gmaps.place('Susukino Ramen Alley') },
      ],
      route: gmaps.dir(origin, 'Suage Sapporo', ['Susukino Ramen Alley']),
    },
    {
      title: 'DAY 2 · 비에이/후라노 (흰그림자)',
      badge: '투어',
      nodes: [
        { time:'종일', title: EXT.tours.biei.name, link: EXT.tours.biei.link, note:'청의 연못 · 패치워크길 · 팜 토미타' },
        { time:'저녁', title:`카이센동 – ${EXT.eats.k1.name}`, link: EXT.eats.k1.site },
      ],
    },
    {
      title: 'DAY 3 · 샤코탄/오타루 (라쿠투어)',
      badge: '투어',
      nodes: [
        { time:'주간', title: EXT.tours.otaru.name, link: EXT.tours.otaru.link, note:'샤코탄 곶 · 오타루 운하' },
        { time:'저녁', title:'이자카야 엔(炎) · 노미호다이', link: EXT.eats.izakaya.site },
      ],
    },
    {
      title: 'DAY 4 · 비어 가든/출국',
      badge: '귀국',
      nodes: [
        { time:'오전', title:'오도리 공원 · 빨간벽돌 청사', link: gmaps.place('Odori Park Sapporo') },
        { time:'점심', title: EXT.eats.jingisukan.name, link: EXT.eats.jingisukan.site },
        { time:'이동', title:'삿포로 → 신치토세 공항' },
      ],
      route: gmaps.dir(origin, 'Sapporo Beer Garden'),
    },
  ]), [origin])

  const nav = [
    { id: 'overview', label: '요약' },
    { id: 'itinerary', label: '일정·동선' },
    { id: 'eats', label: '맛집' },
    { id: 'tours', label: '투어' },
    { id: 'tips', label: '팁' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Sticky quick nav */}
      <div className="sticky top-0 z-20 backdrop-blur bg-white/75 border-b">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-2 flex gap-2 flex-wrap items-center justify-between">
          <div className="text-sm font-semibold text-slate-700">Sapporo · 3박4일 · paks_h</div>
          <div className="flex gap-2 flex-wrap">
            {nav.map(n => (
              <a key={n.id} href={`#${n.id}`} className="px-3 py-1.5 rounded-xl text-sm bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100/70">{n.label}</a>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Overview */}
        <Section id="overview">
          <Card>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">삿포로 3박4일 일정</h1>
                  <p className="text-gray-600 text-[15px]">paks_h의 동선과 맛집 추천</p>
                </div>
                <div className="flex gap-2">
                  <LinkBtn href={EXT.hotel.agoda} variant="primary">숙소 보기</LinkBtn>
                  <LinkBtn href={EXT.hotel.map}>호텔 지도</LinkBtn>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Row label="숙소">{EXT.hotel.name}</Row>
                <Row label="주소">{EXT.hotel.addr}</Row>
              </div>
              <div className="grid sm:grid-cols-[1fr_auto] gap-3">
                <div>
                  <label className="text-[11px] text-gray-500">출발지(경로 계산용)</label>
                  <input value={origin} onChange={(e)=>setOrigin(e.target.value)} placeholder="Sapporo Excel Hotel Tokyu"
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200" />
                </div>
                <div className="flex items-end gap-2">
                  <LinkBtn href={gmaps.dir(origin,'New Chitose Airport')} variant="soft">공항 경로</LinkBtn>
                  <LinkBtn href={gmaps.dir(origin,'Sapporo Station')} variant="ghost">삿포로역 경로</LinkBtn>
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* Itinerary */}
        <Section id="itinerary">
          <Card>
            <SectionTitle title="일정 & 동선" subtitle="장소·시간·링크를 타임라인으로 간결하게" />
            <div className="grid md:grid-cols-2 gap-6">
              {dayFlows.map((day, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-lg font-semibold">{day.title}</div>
                    <Badge>{day.badge}</Badge>
                  </div>
                  {day.nodes.map((n,i)=> <Node key={i} {...n} />)}
                  {day.route && <a href={day.route} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 underline underline-offset-4 text-sm">Google 지도 경로 열기</a>}
                </div>
              ))}
            </div>
          </Card>
        </Section>

        {/* Eats */}
        <Section id="eats">
          <Card>
            <SectionTitle title="핵심 맛집" subtitle="가장 유명한 곳 위주로 구성" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[EXT.eats.crab, EXT.eats.soupcurry, EXT.eats.jingisukan, EXT.eats.k1, EXT.eats.k2, EXT.eats.izakaya].map((r, i) => (
                <div key={i} className="rounded-xl border p-4">
                  <div className="text-[15px] font-medium">{r.name}</div>
                  <div className="mt-2 flex gap-2 flex-wrap">
                    <LinkBtn href={r.site} variant="primary">공식 사이트</LinkBtn>
                    <LinkBtn href={r.map}>지도</LinkBtn>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Section>

        {/* Tours */}
        <Section id="tours">
          <Card>
            <SectionTitle title="투어 · 예약" />
            <ul className="list-disc list-inside text-[15px] text-slate-800 space-y-2">
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.biei.link} target="_blank" rel="noreferrer">{EXT.tours.biei.name}</a></li>
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.otaru.link} target="_blank" rel="noreferrer">{EXT.tours.otaru.name}</a></li>
            </ul>
          </Card>
        </Section>

        {/* Tips */}
        <Section id="tips">
          <Card>
            <SectionTitle title="팁" />
            <div className="grid sm:grid-cols-2 gap-3">
              <ul className="text-[15px] text-slate-800 space-y-2">
                <li>JR 쾌속 에어포트: 공항 ↔ 삿포로역 약 37–40분</li>
                <li>스스키노 이동은 지하철 난보쿠/도호/도자이선 환승 활용</li>
                <li>눈·비 예보 시 여유 있는 이동시간 확보</li>
              </ul>
              <div className="text-[13px] text-slate-600 space-y-2">
                <div><Pill>맛집 팁</Pill> 인기 매장은 오픈 시간대 방문 또는 미리 웨이팅</div>
                <div><Pill>노미호다이</Pill> 이자카야 엔은 지점이 많으니 가까운 지점으로</div>
              </div>
            </div>
          </Card>
        </Section>

        <footer className="text-center text-xs text-gray-400 py-8">© {new Date().getFullYear()} Sapporo Trip · Built for <b>paks_h</b> · <a className="underline underline-offset-4 hover:text-gray-500" href="https://instagram.com/paks_h" target="_blank" rel="noreferrer">인스타그램</a></footer>
      </main>
    </div>
  )
}
