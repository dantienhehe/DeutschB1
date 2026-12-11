'use client';

import { useMemo, useState } from 'react';
import {
  ArrowRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, Clock3,
  Flame, Headphones, LayoutDashboard, Menu, Mic2, PenLine, Play, Sparkles,
  Target, Trophy, X, ClipboardCheck, LockKeyhole
} from 'lucide-react';
import KittyFace from '@/components/KittyFace';

type ModuleId = 'Lesen' | 'Hören' | 'Schreiben' | 'Sprechen' | 'Thi thử Goethe' | 'Từ vựng' | 'Ngữ pháp' | 'Lộ trình' | 'Tổng quan';

const modules = [
  { id: 'Lesen' as const, title: 'Lesen', vi: 'Đọc hiểu', desc: 'Đọc email, thông báo, bài báo và chọn đáp án.', icon: BookOpen, color: 'blue', count: '12 bài luyện' },
  { id: 'Hören' as const, title: 'Hören', vi: 'Nghe hiểu', desc: 'Nghe hội thoại đời sống và nắm ý chính, chi tiết.', icon: Headphones, color: 'violet', count: '10 bài luyện' },
  { id: 'Schreiben' as const, title: 'Schreiben', vi: 'Viết', desc: 'Viết email, thư và nêu ý kiến theo tiêu chí B1.', icon: PenLine, color: 'orange', count: '8 chủ đề' },
  { id: 'Sprechen' as const, title: 'Sprechen', vi: 'Nói', desc: 'Luyện trình bày, thảo luận và lập kế hoạch.', icon: Mic2, color: 'green', count: '6 tình huống' },
];

const tasks = [
  { time: '10 phút', title: 'Đọc email mời sinh nhật', type: 'Lesen · Teil 1', level: 'Cơ bản' },
  { time: '15 phút', title: 'Nghe thông báo tại nhà ga', type: 'Hören · Teil 2', level: 'Trung bình' },
  { time: '20 phút', title: 'Viết email xin đổi lịch hẹn', type: 'Schreiben · Aufgabe 1', level: 'Trung bình' },
];

const vocabulary = [
  { word: 'die Bewerbung', meaning: 'đơn xin việc / hồ sơ ứng tuyển', example: 'Ich schreibe eine Bewerbung.' },
  { word: 'die Erfahrung', meaning: 'kinh nghiệm', example: 'Ich habe zwei Jahre Erfahrung.' },
  { word: 'vereinbaren', meaning: 'thỏa thuận, sắp xếp (lịch hẹn)', example: 'Wir vereinbaren einen Termin.' },
  { word: 'die Möglichkeit', meaning: 'khả năng, cơ hội', example: 'Gibt es eine andere Möglichkeit?' },
  { word: 'sich entscheiden', meaning: 'quyết định', example: 'Ich muss mich heute entscheiden.' },
];

const grammar = [
  { title: 'weil + động từ cuối câu', rule: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', note: 'Sau weil, động từ đã chia đứng cuối mệnh đề phụ.' },
  { title: 'obwohl + động từ cuối câu', rule: 'Obwohl ich müde bin, lerne ich heute.', note: 'Dùng để diễn tả sự nhượng bộ: mặc dù… nhưng…' },
  { title: 'Konjunktiv II: würde', rule: 'Ich würde gern einen Termin vereinbaren.', note: 'Dùng để diễn đạt mong muốn hoặc đề nghị lịch sự.' },
];

function PracticePanel({ module }: { module: ModuleId }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const options = ['weil ich Deutsch lernen möchte.', 'weil möchte ich Deutsch lernen.', 'weil ich möchte Deutsch lernen.'];
  const answer = 0;

  if (module === 'Từ vựng') {
    return <section className="study-panel"><div className="section-heading"><div><h3>Từ vựng B1 theo ngữ cảnh</h3><p>Luôn học danh từ cùng mạo từ der, die hoặc das.</p></div></div>{vocabulary.map((v) => <article className="vocab-row" key={v.word}><div><b>{v.word}</b><p>{v.meaning}</p><small>{v.example}</small></div><span className="tag">B1</span></article>)}</section>;
  }
  if (module === 'Ngữ pháp') {
    return <section className="study-panel"><div className="section-heading"><div><h3>Ngữ pháp trọng tâm B1</h3><p>Giải thích ngắn bằng tiếng Việt và ví dụ tiếng Đức.</p></div></div>{grammar.map((g) => <article className="grammar-row" key={g.title}><b>{g.title}</b><div className="grammar-example">{g.rule}</div><p>{g.note}</p></article>)}</section>;
  }
  if (module === 'Lesen' || module === 'Hören') {
    return <section className="study-panel"><div className="section-heading"><div><h3>{module === 'Lesen' ? 'Bài luyện đọc hiểu' : 'Bài luyện nghe hiểu'}</h3><p>Bài tập mẫu tự biên soạn theo dạng năng lực B1, không phải đề thi chính thức.</p></div><span className="tag">Musteraufgabe</span></div>
      <div className="passage"><b>{module === 'Lesen' ? 'Eine Einladung zum Sommerfest' : 'Ansage am Bahnhof'}</b><p>{module === 'Lesen' ? 'Liebe Mai,\n\nam kommenden Samstag feiern wir unser Sommerfest im Garten. Wir beginnen um 15 Uhr. Kannst du einen Salat mitbringen? Bitte sag mir bis Mittwoch Bescheid.\n\nViele Grüße\nAnna' : 'Achtung auf Gleis drei: Der Regionalzug nach München hat heute ungefähr fünfzehn Minuten Verspätung. Bitte bleiben Sie hinter der gelben Linie. Wir bitten um Ihr Verständnis.'}</p></div>
      {module === 'Hören' && <p className="helper-note">Bản MVP hiện hiển thị transcript mẫu; audio sẽ được bổ sung ở giai đoạn tiếp theo.</p>}
      <b className="question">Was soll Mai machen?</b>
      {['Sie soll einen Salat mitbringen.', 'Sie soll um 10 Uhr kommen.', 'Sie soll Anna anrufen.'].map((o,i)=><button key={o} className={`option ${selected===i?'chosen':''} ${checked&&i===0?'correct':''}`} onClick={()=>{setSelected(i);setChecked(false)}}>{String.fromCharCode(65+i)}. {o}</button>)}
      <button className="primary-btn" disabled={selected===null} onClick={()=>setChecked(true)}>Kiểm tra đáp án <ArrowRight size={16}/></button>
      {checked && <p className={`feedback ${selected===answer?'good':'bad'}`}>{selected===answer?'Chính xác!':'Chưa đúng. Hãy đọc lại thông tin trong lời mời.'} Đáp án: A.</p>}
    </section>;
  }
  if (module === 'Schreiben') {
    return <WritingExercise />;
  }
  if (module === 'Sprechen') {
    return <SpeakingExercise />;
  }
  return <ExamPanel />;
}

function WritingExercise() {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const count = value.trim() ? value.trim().split(/\s+/).length : 0;
  return <section className="study-panel"><div className="section-heading"><div><h3>Schreiben · Aufgabe 1</h3><p>Viết email khoảng 80 từ theo tình huống mẫu B1.</p></div><span className="tag">80 Wörter</span></div>
    <div className="prompt-box">Bạn không thể tham gia buổi tiệc sinh nhật của người bạn Đức. Hãy viết email để xin lỗi, giải thích lý do và đề xuất một ngày gặp khác.</div>
    <textarea className="writing-area" value={value} onChange={e=>{setValue(e.target.value);setSubmitted(false)}} placeholder="Liebe Anna,\n\n..." />
    <div className="writing-meta"><span>{count} từ</span><span>Mục tiêu: khoảng 80 từ</span></div>
    <button className="primary-btn" disabled={count===0} onClick={()=>setSubmitted(true)}>Lưu bài viết <ArrowRight size={16}/></button>
    {submitted && <p className="feedback good">Đã ghi nhận bản nháp trên phiên học hiện tại. Chấm điểm AI sẽ được tích hợp khi cấu hình API.</p>}
  </section>;
}

function SpeakingExercise() {
  const [notes, setNotes] = useState('');
  const [started, setStarted] = useState(false);
  return <section className="study-panel"><div className="section-heading"><div><h3>Sprechen · Gemeinsam etwas planen</h3><p>Lập kế hoạch cùng bạn thi trong tình huống mẫu.</p></div><span className="tag">Teil 2</span></div>
    <div className="prompt-box">Bạn và người cùng thi muốn tổ chức một buổi dã ngoại cho lớp tiếng Đức. Hãy thảo luận: ngày giờ, địa điểm, đồ ăn thức uống, phương tiện và phân công chuẩn bị.</div>
    <div className="speaking-cues"><span>Wann?</span><span>Wo?</span><span>Was mitbringen?</span><span>Wer macht was?</span></div>
    <textarea className="writing-area short" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Ghi ý tưởng bằng tiếng Đức tại đây…" />
    <button className="primary-btn" onClick={()=>setStarted(true)}><Mic2 size={16}/> {started?'Đang ở chế độ luyện tập':'Bắt đầu luyện nói'}</button>
    <p className="helper-note">Bản hiện tại hỗ trợ chuẩn bị ý tưởng; thu âm, nhận diện giọng nói và phản hồi AI chưa được kết nối.</p>
  </section>;
}

function ExamPanel() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const questions = [
    {q:'Ich interessiere mich ___ Musik.', a:['für','mit','bei'], correct:0},
    {q:'Wenn ich mehr Zeit hätte, ___ ich öfter Sport machen.', a:['werde','würde','bin'], correct:1},
    {q:'Wir bleiben zu Hause, ___ es stark regnet.', a:['weil','obwohl','deshalb'], correct:0},
  ];
  const score = questions.reduce((s,q,i)=>s+(answers[i]===q.correct?1:0),0);
  return <section className="study-panel"><div className="section-heading"><div><h3>Goethe B1 · Mini-Probetest</h3><p>Bài kiểm tra ngắn mô phỏng kỹ năng ngôn ngữ; chưa phải đề thi hoàn chỉnh.</p></div><span className="tag">3 Fragen</span></div>
    {questions.map((q,i)=><div className="quiz-question" key={q.q}><b>{i+1}. {q.q}</b>{q.a.map((a,j)=><button key={a} className={`option ${answers[i]===j?'chosen':''} ${submitted&&q.correct===j?'correct':''}`} onClick={()=>{setAnswers(prev=>({...prev,[i]:j}));setSubmitted(false)}}>{a}</button>)}</div>)}
    <button className="primary-btn" disabled={Object.keys(answers).length!==questions.length} onClick={()=>setSubmitted(true)}>Nộp bài và xem kết quả</button>
    {submitted&&<p className="feedback good">Bạn trả lời đúng {score}/{questions.length} câu. Đây chỉ là bài kiểm tra ngắn, không đại diện điểm Goethe B1.</p>}
  </section>;
}

export default function Home() {
  const [active, setActive] = useState<ModuleId>('Tổng quan');
  const [menu, setMenu] = useState(false);
  const [done, setDone] = useState<string[]>([]);
  const nav = [
    ['Tổng quan', LayoutDashboard], ['Lesen', BookOpen], ['Hören', Headphones],
    ['Schreiben', PenLine], ['Sprechen', Mic2], ['Thi thử Goethe', ClipboardCheck],
  ] as const;
  const start = (id: ModuleId) => {
    setMenu(false);
    if (id === 'Lesen' || id === 'Hören' || id === 'Schreiben' || id === 'Sprechen') {
      const skill = id === 'Lesen' ? 'lesen' : id === 'Hören' ? 'hoeren' : id === 'Schreiben' ? 'schreiben' : 'sprechen';
      window.location.href = '/study?skill=' + skill;
      return;
    }
    if (id === 'Từ vựng') { window.location.href = '/study?skill=wortschatz'; return; }
    if (id === 'Thi thử Goethe') { window.location.href = '/study'; return; }
    setActive(id);
  };
  const progress = useMemo(() => Math.min(100, 35 + done.length * 5), [done]);

  return <main className="shell">
    <aside className={`sidebar ${menu?'show':''}`}>
      <div className="brand"><div className="brand-mark"><KittyFace className="brand-kitty"/></div><div><b>deutsch<span>b1</span></b><small>GOETHE EXAM PREP</small></div><button className="close-menu" onClick={()=>setMenu(false)}><X size={18}/></button></div>
      <div className="side-label">HỌC TẬP</div>
      <nav>{nav.map(([label,Icon])=><button key={label} onClick={()=>start(label)} className={`nav-item ${active===label?'active':''}`}><Icon size={18}/><span>{label}</span>{label==='Thi thử Goethe'&&<span className="new-pill">NEW</span>}</button>)}</nav>
      <a className="nav-item library-nav-link" href="/library"><BookOpen size={18}/><span>Thư viện đề</span><span className="new-pill">9 NGUỒN</span></a>
      <a className="nav-item library-nav-link" href="/study"><Target size={18}/><span>Phòng luyện thi</span><span className="new-pill">FULL</span></a>
      <a className="nav-item library-nav-link" href="/library"><BookOpen size={18}/><span>Thư viện đề</span></a>
      <div className="side-label tools-label">CÔNG CỤ</div>
      <button className={`nav-item ${active==='Từ vựng'?'active':''}`} onClick={()=>start('Từ vựng')}><BookOpen size={18}/><span>Từ vựng B1</span></button>
      <button className={`nav-item ${active==='Ngữ pháp'?'active':''}`} onClick={()=>start('Ngữ pháp')}><Target size={18}/><span>Ngữ pháp B1</span></button>
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><b>Học tập có lộ trình</b><p>Theo dõi tiến độ và biết mình cần cải thiện kỹ năng nào.</p><button onClick={()=>start('Lộ trình')}>Xem lộ trình <ArrowRight size={14}/></button></div><div className="profile"><div className="avatar">DT</div><div><b>Học viên</b><small>Chưa đăng nhập</small></div><span className="dots">•••</span></div></div>
    </aside>
    {menu&&<div className="scrim" onClick={()=>setMenu(false)}/>}
    <section className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenu(true)}><Menu/></button><div className="breadcrumb">Không gian học tập <ChevronRight size={14}/> <b>{active}</b></div><div className="top-actions"><div className="streak"><Flame size={16} fill="#f59e0b"/> <b>3</b><span>ngày liên tiếp</span></div><div className="avatar small-avatar">DB</div></div></header>
      <div className="content">
        {active==='Tổng quan' ? <>
          <div className="welcome-row"><div><div className="eyebrow">DEUTSCH LERNEN · GOETHE B1</div><h1>Guten Tag! Sẵn sàng học chưa?</h1><p>Mỗi ngày một chút, tiến gần hơn tới chứng chỉ Goethe B1.</p></div><div className="level-chip"><span className="level-dot"/> MỤC TIÊU <b>B1</b></div></div>
          <div className="hero-card"><div className="hero-copy"><div className="hero-kicker"><Sparkles size={14}/> LỘ TRÌNH CỦA BẠN</div><h2>Chinh phục Goethe B1<br/>bắt đầu từ hôm nay.</h2><p>Luyện đúng dạng bài thi. Hiểu lỗi sai bằng tiếng Việt. Tự tin bước vào phòng thi.</p><button className="primary-btn" onClick={()=>start('Lộ trình')}>Tiếp tục học <ArrowRight size={17}/></button><div className="hero-meta"><span><CheckCircle2 size={14}/> Theo chuẩn CEFR</span><span><Clock3 size={14}/> 30 phút mỗi ngày</span></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="book-illustration"><div className="book-spine"/><div className="book-page"><span>DEUTSCH</span><b>B1</b><i>GOETHE</i></div></div><div className="kitty-float"><KittyFace className="hero-kitty"/></div><div className="floating-note note-top">Hallo!</div><div className="floating-note note-bottom">Ich schaffe das!</div><div className="star star-a">✳</div><div className="star star-b">✦</div></div></div>
          <div className="section-heading"><div><h3>Luyện tập theo kỹ năng</h3><p>Chọn kỹ năng bạn muốn cải thiện hôm nay.</p></div><button className="text-link" onClick={()=>start('Thi thử Goethe')}>Xem tất cả <ArrowRight size={15}/></button></div>
          <div className="module-grid">{modules.map(m=>{const Icon=m.icon;return <button className="module-card" key={m.id} onClick={()=>start(m.id)}><div className={`module-icon ${m.color}`}><Icon size={21}/></div><div className="module-title"><b>{m.title}</b><span>{m.vi}</span></div><p>{m.desc}</p><div className="module-foot"><span>{m.count}</span><span className="round-arrow"><ArrowRight size={15}/></span></div></button>})}</div>
          <div className="lower-grid"><section className="practice-panel"><div className="section-heading compact"><div><h3>Bài học đề xuất</h3><p>Được chọn theo lộ trình B1.</p></div><button className="text-link" onClick={()=>start('Lộ trình')}>Tất cả <ArrowRight size={14}/></button></div>{tasks.map((t,i)=><div className="task-row" key={t.title}><div className={`task-number n${i+1}`}>0{i+1}</div><div className="task-info"><b>{t.title}</b><span>{t.type} · {t.time}</span></div><span className="task-level">{t.level}</span><button className="task-play" onClick={()=>setDone(v=>v.includes(t.title)?v.filter(x=>x!==t.title):[...v,t.title])}>{done.includes(t.title)?<CheckCircle2 size={17}/>:<Play size={15} fill="currentColor"/>}</button></div>)}</section>
            <aside className="progress-panel"><div className="section-heading compact"><div><h3>Tiến độ học tập</h3><p>Tổng quan tuần này.</p></div><CalendarDays size={18} className="muted-icon"/></div><div className="progress-ring-wrap"><div className="progress-ring" style={{background:`conic-gradient(#315de8 0 ${progress}%,#edf0f6 ${progress}% 100%)`}}><div><b>{progress}%</b><span>hoàn thành</span></div></div><div className="progress-copy"><b>Khởi đầu tốt!</b><p>Bài học được đánh dấu hoàn thành trong phiên này.</p></div></div><div className="progress-stats"><div><span>Thời gian học</span><b>—</b></div><div><span>Bài đã hoàn thành</span><b>{done.length}</b></div></div></aside></div>
          <div className="exam-banner"><div className="exam-icon"><Trophy size={22}/></div><div><b>Thử sức với đề thi Goethe B1</b><p>Làm quen cấu trúc đề thi và kiểm tra trình độ hiện tại.</p></div><button onClick={()=>start('Thi thử Goethe')}>Vào phòng thi <ArrowRight size={16}/></button></div>
        </> : active==='Lộ trình' ? <LearningPath onSelect={start}/> : <PracticePanel module={active}/>}
        <footer><span>DeutschB1</span><span>Học tiếng Đức có chiến lược.</span><span className="footer-right"><LockKeyhole size={12}/> Dữ liệu học tập trên thiết bị trong phiên này</span></footer>
      </div>
    </section>
  </main>;
}

function LearningPath({ onSelect }: { onSelect: (id: ModuleId)=>void }) {
  return <section className="study-panel"><div className="section-heading"><div><h3>Lộ trình chinh phục B1</h3><p>Ôn tập theo kỹ năng và chủ đề thường gặp ở trình độ B1.</p></div></div>{[
    ['Giai đoạn 1','Củng cố ngữ pháp và từ vựng','Từ loại, mệnh đề phụ, giới từ, liên từ.','Ngữ pháp'],
    ['Giai đoạn 2','Luyện bốn kỹ năng','Đọc, nghe, viết và nói theo dạng nhiệm vụ.','Lesen'],
    ['Giai đoạn 3','Luyện đề có giới hạn thời gian','Làm bài, phân tích câu sai, ôn điểm yếu.','Thi thử Goethe'],
  ].map(([phase,title,desc,action],i)=><article className="path-row" key={phase}><div className="task-number">{i+1}</div><div><small>{phase}</small><b>{title}</b><p>{desc}</p><button className="text-link" onClick={()=>onSelect(action as ModuleId)}>Bắt đầu <ArrowRight size={14}/></button></div></article>)}</section>;
}
