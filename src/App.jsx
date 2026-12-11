import { useEffect, useMemo, useState } from 'react'
import {
  Bell, CalendarDays, ChevronDown, ChevronRight, CircleHelp,
  Download, FileText, GripVertical, Home, LayoutDashboard, Menu,
  Megaphone, MoreHorizontal, Plus, Printer, Search, Settings,
  Trash2, UserRound, Users, X,
} from 'lucide-react'
import './App.css'

const initialMembers = [
  { id: 1, name: '남민우', grade: '고등부 1학년', type: '학생', roles: ['기도', '대표기도'] },
  { id: 2, name: '손하성', grade: '고등부 1학년', type: '학생', roles: ['헌금위원', '안내'] },
  { id: 3, name: '방하진', grade: '고등부 2학년', type: '학생', roles: ['기도', '성경봉독'] },
  { id: 4, name: '김지우', grade: '고등부 2학년', type: '학생', roles: ['헌금위원'] },
  { id: 5, name: '박시한', grade: '고등부 3학년', type: '학생', roles: ['대표기도', '안내'] },
  { id: 6, name: '임예지', grade: '고등부 3학년', type: '학생', roles: ['헌금위원', '성경봉독'] },
]

const initialBulletin = {
  date: '2026-12-06',
  sermonTitle: '인도하시는 부르심',
  scripture: '요한복음 4장 1-13절',
  memo: '인상 깊었던 내용은 예수님께서 먼저 샘가에 앉아 주셨다는 점입니다.',
  application: '내 삶의 자리에서 관계를 먼저 시작하겠습니다.',
  announcements: [
    { id: 1, title: '크리스마스 전야제 연습', body: '매주 2부 순회로 모임 연습이 있습니다.', type: '행사' },
    { id: 2, title: '주일 청소년부 소식', body: '말씀 나눔을 함께 참여해 주세요.', type: '공지' },
  ],
  nextEvent: '성탄절 예배와 감사의 밤',
  monthlyEvent: '12월 성탄 예배 연습',
  campaign: '하나님을 알아가자',
  theme: '하나님의 사랑을 전하다',
  scriptureSummary: '요한복음 4장 1-13절',
}

function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

function App() {
  const [active, setActive] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [members, setMembers] = usePersistentState('youth-members', initialMembers)
  const [bulletin, setBulletin] = usePersistentState('youth-bulletin', initialBulletin)
  const [role, setRole] = useState('총괄 관리자')

  const menu = [
    { id: 'dashboard', label: '대시보드', icon: LayoutDashboard },
    { id: 'members', label: '학생·교사 명단', icon: Users },
    { id: 'worship', label: '예배 순서', icon: CalendarDays },
    { id: 'ads', label: '광고·행사', icon: Megaphone },
    { id: 'preview', label: '주보 미리보기', icon: FileText },
  ]

  const updateBulletin = (patch) => setBulletin((prev) => ({ ...prev, ...patch }))

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">온</div>
          <div>
            <strong>온땅이믿을교회</strong>
            <span>청소년부 주보</span>
          </div>
        </div>
        <nav>
          {menu.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={active === item.id ? 'active' : ''}
                onClick={() => { setActive(item.id); setSidebarOpen(false) }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {active === item.id && <ChevronRight size={16} className="nav-arrow" />}
              </button>
            )
          })}
        </nav>
        <div className="sidebar-section">관리</div>
        <nav>
          <button onClick={() => setActive('accounts')}><UserRound size={18} /><span>계정·권한 관리</span></button>
          <button onClick={() => setActive('settings')}><Settings size={18} /><span>주보 기본 설정</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="profile-avatar">김</div>
          <div className="profile-copy">
            <strong>김담당 목사</strong>
            <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="권한 미리보기">
              <option>총괄 관리자</option>
              <option>담당 교역자</option>
              <option>교사</option>
            </select>
          </div>
          <MoreHorizontal size={18} />
        </div>
      </aside>
      {sidebarOpen && <button className="backdrop" aria-label="메뉴 닫기" onClick={() => setSidebarOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setSidebarOpen(true)} aria-label="메뉴 열기"><Menu size={20} /></button>
          <div className="search"><Search size={17} /><input placeholder="주보, 행사, 담당자 검색" /></div>
          <div className="top-actions">
            <button className="icon-button"><CircleHelp size={19} /></button>
            <button className="icon-button notification"><Bell size={19} /><span /></button>
            <button className="role-chip">{role}<ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="content">
          {active === 'dashboard' && <Dashboard bulletin={bulletin} members={members} setActive={setActive} />}
          {active === 'members' && <Members members={members} setMembers={setMembers} />}
          {active === 'worship' && <Worship bulletin={bulletin} updateBulletin={updateBulletin} members={members} />}
          {active === 'ads' && <Ads bulletin={bulletin} updateBulletin={updateBulletin} />}
          {active === 'preview' && <Preview bulletin={bulletin} />}
          {active === 'accounts' && <Accounts />}
          {active === 'settings' && <SettingsPage bulletin={bulletin} updateBulletin={updateBulletin} />}
        </div>
      </main>
    </div>
  )
}

function PageHeader({ eyebrow, title, action }) {
  return (
    <div className="page-header">
      <div><span>{eyebrow}</span><h1>{title}</h1></div>
      {action}
    </div>
  )
}

function Dashboard({ bulletin, members, setActive }) {
  const date = new Date(bulletin.date)
  const weekLabel = `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${Math.ceil(date.getDate() / 7)}주차`
  return (
    <>
      <PageHeader eyebrow="청소년부 주보 관리" title="이번 주 주보 현황" action={
        <button className="primary" onClick={() => setActive('preview')}><FileText size={17} /> 주보 미리보기</button>
      } />
      <div className="status-banner">
        <div className="status-icon"><FileText size={22} /></div>
        <div><strong>{weekLabel} 주보 작성중</strong><span>마지막 저장: 오늘 오후 2:18</span></div>
        <span className="status-pill">임시 저장</span>
        <button className="outline" onClick={() => setActive('worship')}>계속 작성 <ChevronRight size={15} /></button>
      </div>
      <div className="stat-grid">
        <StatCard label="등록 명단" value={members.length} suffix="명" icon={Users} tone="blue" />
        <StatCard label="예배 담당자" value="12" suffix="명" icon={CalendarDays} tone="mint" />
        <StatCard label="이번 주 광고" value={bulletin.announcements.length} suffix="건" icon={Megaphone} tone="violet" />
        <StatCard label="지난 주보" value="38" suffix="개" icon={FileText} tone="amber" />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><span>이번 주 작성 현황</span><strong>주보 구성</strong></div><button className="text-button" onClick={() => setActive('preview')}>전체 보기</button></div>
          <div className="progress-list">
            <ProgressItem title="예배 순서 및 담당자" detail="9개 항목 중 7개 완료" percent={78} setActive={() => setActive('worship')} />
            <ProgressItem title="주간 말씀" detail="설교 제목과 본문 입력 완료" percent={100} setActive={() => setActive('worship')} />
            <ProgressItem title="광고 및 청소년부 소식" detail={`${bulletin.announcements.length}개 항목 관리중`} percent={65} setActive={() => setActive('ads')} />
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span>다가오는 일정</span><strong>주요 행사</strong></div><button className="text-button" onClick={() => setActive('ads')}>전체 일정</button></div>
          <div className="event-list">
            <Event date="06" month="12월" title="주일 예배" detail="오전 11시" />
            <Event date="13" month="12월" title="청소년부 성탄 연습" detail="오후 2시" />
            <Event date="20" month="12월" title="월간 주요 행사" detail={bulletin.monthlyEvent} />
          </div>
        </section>
      </div>
    </>
  )
}

function StatCard({ label, value, suffix, icon: Icon, tone }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={20} /></div><div><span>{label}</span><strong>{value}<small>{suffix}</small></strong></div></article>
}

function ProgressItem({ title, detail, percent, setActive }) {
  return <button className="progress-item" onClick={setActive}><div className="progress-copy"><strong>{title}</strong><span>{detail}</span></div><div className="progress-track"><i style={{ width: `${percent}%` }} /></div><b>{percent}%</b></button>
}

function Event({ date, month, title, detail }) {
  return <div className="event-row"><div className="event-date"><strong>{date}</strong><span>{month}</span></div><div><strong>{title}</strong><span>{detail}</span></div><ChevronRight size={16} /></div>
}

function Members({ members, setMembers }) {
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ name: '', grade: '중등부', type: '학생', roles: ['기도'] })
  const filtered = members.filter((m) => m.name.includes(query) || m.grade.includes(query))
  const addMember = () => {
    if (!form.name.trim()) return
    setMembers((prev) => [...prev, { id: Date.now(), ...form }])
    setForm({ name: '', grade: '중등부', type: '학생', roles: ['기도'] })
    setModal(false)
  }
  return (
    <>
      <PageHeader eyebrow="명단 관리" title="학생·교사 명단" action={<button className="primary" onClick={() => setModal(true)}><Plus size={17} /> 명단 추가</button>} />
      <div className="toolbar">
        <div className="search long"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="이름 또는 학년 검색" /></div>
        <button className="outline">전체 구분 <ChevronDown size={14} /></button>
        <button className="outline">역할별 보기 <ChevronDown size={14} /></button>
      </div>
      <section className="table-card">
        <table>
          <thead><tr><th>이름</th><th>학년</th><th>구분</th><th>담당 가능한 역할</th><th>상태</th><th /></tr></thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.id}>
                <td><div className="person"><span>{m.name[0]}</span><strong>{m.name}</strong></div></td>
                <td>{m.grade}</td><td><span className={`type-badge ${m.type === '교사' ? 'teacher' : ''}`}>{m.type}</span></td>
                <td><div className="role-tags">{m.roles.map((r) => <span key={r}>{r}</span>)}</div></td>
                <td><span className="active-status">활동중</span></td>
                <td><button className="row-more" onClick={() => setMembers((prev) => prev.filter((x) => x.id !== m.id))}><Trash2 size={16} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {modal && <Modal title="명단 추가" onClose={() => setModal(false)}>
        <label>이름<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <div className="form-grid"><label>구분<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>학생</option><option>교사</option></select></label><label>학년/직분<select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}><option>중등부</option><option>고등부 1학년</option><option>고등부 2학년</option><option>고등부 3학년</option><option>교사</option></select></label></div>
        <label>담당 역할<select value={form.roles[0]} onChange={(e) => setForm({ ...form, roles: [e.target.value] })}><option>기도</option><option>대표기도</option><option>성경봉독</option><option>헌금위원</option><option>안내</option></select></label>
        <div className="modal-actions"><button className="outline" onClick={() => setModal(false)}>취소</button><button className="primary" onClick={addMember}>추가하기</button></div>
      </Modal>}
    </>
  )
}

function Worship({ bulletin, updateBulletin, members }) {
  const [tab, setTab] = useState('order')
  const order = [
    ['사도신경', '다함께'], ['경배와 찬양', '찬양팀'],
    ['대표기도', '남민우'], ['말씀 및 기도', '담당 교역자'],
    ['헌금위원', '손하성 · 임예지'], ['헌금기도', '방하진'],
    ['광고', '담당 교역자'], ['주기도문', '박시한'],
    ['2부 순서', '찬양 인도자'],
  ]
  return (
    <>
      <PageHeader eyebrow="예배 관리" title="예배 순서·담당자" action={<button className="primary" onClick={() => updateBulletin({})}><Download size={17} /> 자동 배정 실행</button>} />
      <div className="tabs"><button className={tab === 'order' ? 'active' : ''} onClick={() => setTab('order')}>예배 순서</button><button className={tab === 'sermon' ? 'active' : ''} onClick={() => setTab('sermon')}>주간 말씀</button><button className={tab === 'committee' ? 'active' : ''} onClick={() => setTab('committee')}>월간 예배 위원</button></div>
      {tab === 'order' && <div className="order-layout">
        <section className="table-card order-table"><table><thead><tr><th>순서</th><th>예배 항목</th><th>담당자</th><th>배정 방식</th><th /></tr></thead><tbody>{order.map((row, i) => <tr key={row[0]}><td><span className="order-number">{i + 1}</span></td><td><strong>{row[0]}</strong></td><td><select defaultValue={row[1]}><option>{row[1]}</option>{members.map((m) => <option key={m.id}>{m.name}</option>)}</select></td><td><span className={`assignment ${i > 1 && i < 6 ? 'auto' : 'fixed'}`}>{i > 1 && i < 6 ? '자동 순환' : '고정'}</span></td><td><button className="row-more"><MoreHorizontal size={16} /></button></td></tr>)}</tbody></table></section>
        <aside className="panel rotation"><div className="panel-heading"><div><span>최근 배정 이력</span><strong>자동 순환 현황</strong></div></div>{['남민우', '손하성', '방하진', '김지우'].map((n, i) => <div className="rotation-row" key={n}><span>{n[0]}</span><div><strong>{n}</strong><small>{i === 0 ? '지난주 대표기도' : `${i + 1}주 전 배정`}</small></div></div>)}</aside>
      </div>}
      {tab === 'sermon' && <section className="form-card">
        <div className="form-grid"><label>설교 제목<input value={bulletin.sermonTitle} onChange={(e) => updateBulletin({ sermonTitle: e.target.value })} /></label><label>성경 본문<input value={bulletin.scripture} onChange={(e) => updateBulletin({ scripture: e.target.value })} /></label></div>
        <label>말씀 메모<textarea rows="4" value={bulletin.memo} onChange={(e) => updateBulletin({ memo: e.target.value })} /></label>
        <label>내 삶의 적용할 부분<textarea rows="4" value={bulletin.application} onChange={(e) => updateBulletin({ application: e.target.value })} /></label>
        <div className="modal-actions"><button className="primary">변경사항 저장</button></div>
      </section>}
      {tab === 'committee' && <Committee />}
    </>
  )
}

function Committee() {
  const rows = [
    ['12.06', '남민우', '손하성'], ['12.13', '방하진', '김지우'],
    ['12.20', '박시한', '나예진'], ['12.27', '임예지', '김하율'],
  ]
  return <section className="table-card"><table><thead><tr><th>날짜</th><th>대표기도</th><th>헌금위원</th></tr></thead><tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table></section>
}

function Ads({ bulletin, updateBulletin }) {
  const [dragged, setDragged] = useState(null)
  const move = (to) => {
    if (dragged === null || dragged === to) return
    const next = [...bulletin.announcements]
    const [item] = next.splice(dragged, 1)
    next.splice(to, 0, item)
    updateBulletin({ announcements: next })
    setDragged(null)
  }
  const remove = (id) => updateBulletin({ announcements: bulletin.announcements.filter((a) => a.id !== id) })
  const add = () => updateBulletin({ announcements: [...bulletin.announcements, { id: Date.now(), title: '새 광고', body: '내용을 입력하세요.', type: '공지' }] })
  return (
    <>
      <PageHeader eyebrow="소식 관리" title="광고·행사 관리" action={<button className="primary" onClick={add}><Plus size={17} /> 광고 추가</button>} />
      <div className="ads-layout">
        <section className="panel">
          <div className="panel-heading"><div><span>표시 순서</span><strong>주간 광고</strong></div><span className="count-badge">{bulletin.announcements.length}건</span></div>
          <div className="ad-list">
            {bulletin.announcements.map((ad, i) => <div className="ad-row" draggable onDragStart={() => setDragged(i)} onDragOver={(e) => e.preventDefault()} onDrop={() => move(i)}><GripVertical size={18} /><div className="ad-number">{i + 1}</div><div className="ad-copy"><strong>{ad.title}</strong><span>{ad.body}</span></div><span className="type-badge">{ad.type}</span><button className="row-more" onClick={() => remove(ad.id)}><Trash2 size={16} /></button></div>)}
          </div>
        </section>
        <section className="form-card ad-form">
          <h3>청소년부 기본 정보</h3>
          <label>연간 주제<input value={bulletin.theme} onChange={(e) => updateBulletin({ theme: e.target.value })} /></label>
          <label>캠페인 제목<input value={bulletin.campaign} onChange={(e) => updateBulletin({ campaign: e.target.value })} /></label>
          <label>다음 주 예정 행사<input value={bulletin.nextEvent} onChange={(e) => updateBulletin({ nextEvent: e.target.value })} /></label>
          <label>월간 주요 행사<input value={bulletin.monthlyEvent} onChange={(e) => updateBulletin({ monthlyEvent: e.target.value })} /></label>
        </section>
      </div>
    </>
  )
}

function Preview({ bulletin }) {
  const [page, setPage] = useState(1)
  const date = useMemo(() => new Date(`${bulletin.date}T00:00:00`), [bulletin.date])
  const dayLabel = date.toLocaleDateString('en-US', { month: 'long', day: '2-digit' }).replace(',', '').toUpperCase()
  return (
    <>
      <PageHeader eyebrow="출력 미리보기" title="주보 미리보기" action={<div className="preview-actions"><button className="outline"><Download size={16} /> PDF 저장</button><button className="primary" onClick={() => window.print()}><Printer size={16} /> 인쇄하기</button></div>} />
      <div className="preview-toolbar"><div className="tabs compact"><button className={page === 1 ? 'active' : ''} onClick={() => setPage(1)}>1페이지</button><button className={page === 2 ? 'active' : ''} onClick={() => setPage(2)}>2페이지</button></div><span>A4 세로 · 양면 인쇄 권장</span></div>
      <div className="print-area">
        {page === 1 ? <BulletinPageOne bulletin={bulletin} dayLabel={dayLabel} /> : <BulletinPageTwo bulletin={bulletin} dayLabel={dayLabel} />}
      </div>
    </>
  )
}

function BulletinPageOne({ bulletin, dayLabel }) {
  const order = [
    ['사도신경', '다함께'], ['경배와 찬양', '찬양팀'], ['대표기도', '남민우'],
    ['말씀 및 기도', '담당 교역자'], ['헌금위원', '손하성'], ['헌금기도', '방하진'],
    ['광고', '담당 교역자'], ['주기도문', '박시한'], ['2부 순서', '찬양 인도자'],
  ]
  return <article className="a4 bulletin-one">
    <div className="b-topline"><span>교장: 홍영수 목사님</span><span><i />{dayLabel}<i /></span><span>담당: 서성민 목사님 / 부장: 배소라 부장님</span></div>
    <header><span>기독교대한성결교회</span><strong>온땅이믿을교회</strong><b>청소년부 주보</b></header>
    <div className="b-main">
      <section className="b-order"><h2>예배 순서</h2>{order.map(([name, person]) => <div key={name}><strong>{name}</strong><i /><b>{person}</b></div>)}</section>
      <section className="b-committee"><h2>예배 위원</h2><table><thead><tr><th>날짜</th><th>대표기도</th><th>헌금위원</th></tr></thead><tbody>{[['12.06','남민우','손하성'],['12.13','방하진','김지우'],['12.20','박시한','나예진'],['12.27','임예지','김하율']].map((r)=><tr key={r[0]}>{r.map((c)=><td key={c}>{c}</td>)}</tr>)}</tbody></table></section>
    </div>
    <div className="b-section-title">이번 주 말씀 메모</div>
    <ul className="b-memo"><li>인상 깊었던 내용<br /><span>{bulletin.memo}</span></li><li>내 삶의 적용할 부분<br /><span>{bulletin.application}</span></li></ul>
    <div className="b-section-title">오늘의 말씀</div>
    <div className="b-scripture"><strong>{bulletin.sermonTitle}</strong><span>{bulletin.scripture}</span></div>
    <footer><strong>예배시간: 9:00입니다. 10분 일찍 와서 기도로 준비합시다.</strong><span>HP: 010 5654 4908 / 홈페이지 www.miral.kr</span></footer>
  </article>
}

function BulletinPageTwo({ bulletin, dayLabel }) {
  return <article className="a4 bulletin-two">
    <div className="b2-top"><i /><span>{dayLabel}</span><i /></div>
    <div className="b2-greeting">영과 진리로 예배하는 청소년부 친구들을 환영합니다!<br />"하나님께서 나를 사랑하시고, 나도 나를 축복해!"</div>
    <section className="b2-theme"><h2>청소년부 2026 주제</h2><strong>{bulletin.theme}</strong><span>(요한복음 4장 11절)</span><p>주님과 교제하는 청소년부가 됩시다.</p></section>
    <section className="b2-campaign"><h2>하반기 캠페인</h2><strong>{bulletin.campaign}</strong><div><span>첫째: 예배, 행사 적극적으로 참여하기</span><span>둘째: 설교 메모하기</span><span>셋째: 먼저 안부 묻기</span></div></section>
    <section className="b2-news"><h2>말씀 청소년부 소식</h2><p>크리스마스 전야제 연습을 매주 2부 순회로 진행합니다.<br />다함께 참여해 주시길 바랍니다.</p></section>
    <div className="qr-row">
      {[['청소년부 공식','instagram'],['찬양팀','instagram'],['청소년부 아지트','event']].map(([name,kind])=><div key={name}><strong>{name}</strong><div className={`qr ${kind}`}><b /><b /><b /><b /><b /><b /><b /><b /><b /></div></div>)}
    </div>
    <section className="b2-event"><h2>청소년부 12월 행사</h2><div>{bulletin.monthlyEvent}</div></section>
    <footer><strong>예배시간: 9:00입니다. 10분 일찍 와서 기도로 준비합시다.</strong><span>H.P: 010 5654 4908 / 홈페이지 www.miral.kr</span></footer>
  </article>
}

function Accounts() {
  const users = [['김담당','목사','총괄 관리자','승인완료'],['이순환','교역자','담당 교역자','승인완료'],['박선생','교사','교사','승인대기']]
  return <><PageHeader eyebrow="시스템 관리" title="계정·권한 관리" /><section className="table-card"><table><thead><tr><th>이름</th><th>직분</th><th>권한</th><th>상태</th><th /></tr></thead><tbody>{users.map((u)=><tr key={u[0]}>{u.map((c)=><td key={c}>{c}</td>)}</tr>)}</tbody></table></section></>
}

function SettingsPage({ bulletin, updateBulletin }) {
  return <><PageHeader eyebrow="주보 설정" title="기본 디자인 관리" /><section className="form-card"><div className="form-grid"><label>교회명<input value="기독교대한성결교회 온땅이믿을교회" readOnly /></label><label>주보 날짜<input type="date" value={bulletin.date} onChange={(e)=>updateBulletin({date:e.target.value})} /></label></div><div className="color-settings"><label>하늘색 계열 표시<i style={{background:'#a9c6df'}} /></label><label>본문 글꼴 표시<select><option>고딕 계열</option><option>명조 계열</option></select></label></div></section></>
}

function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop"><div className="modal"><div className="modal-header"><h3>{title}</h3><button className="row-more" onClick={onClose}><X size={18} /></button></div>{children}</div></div>
}

export default App
