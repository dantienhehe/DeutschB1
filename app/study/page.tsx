'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import KittyFace from '@/components/KittyFace';
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Clock3, Flame, Headphones,
  History, Library, Mic, PenLine, Save, ShieldCheck, Target, Trophy,
  Languages, RotateCcw, Check
} from 'lucide-react';
import { vocabulary } from '@/lib/practice-data';

type ExamSkill = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen';
type Skill = ExamSkill | 'wortschatz';
type Tab = Skill | 'uebersicht' | 'verlauf';
type ScoreRecord = { id: string; skill: ExamSkill; score: number; date: string };
type SavedState = {
  results: ScoreRecord[];
  drafts: Record<string, string>;
  vocab: Record<string, { level: number; due: number; reviews: number }>;
  studyDays: string[];
};

const STORAGE_KEY = 'deutschb1_official_v1';
const LEGACY_KEY = 'deutschb1_student_v2';
const emptySaved: SavedState = { results: [], drafts: {}, vocab: {}, studyDays: [] };

const skillTitle: Record<Skill, string> = {
  lesen: 'Lesen',
  hoeren: 'Hören',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  wortschatz: 'Wortschatz'
};

const officialModules: Record<ExamSkill, {
  title: string;
  subtitle: string;
  time: string;
  officialUrl: string;
  purpose: string;
}> = {
  lesen: {
    title: 'Lesen · Đọc hiểu',
    subtitle: 'Bài thi mẫu tương tác chính thức của Goethe-Institut.',
    time: '65 phút',
    officialUrl: 'https://bfu.goethe.de/b1_mod/lesen.php',
    purpose: 'Làm trực tiếp trên hệ thống Goethe. Năm phần đọc và câu trả lời được xử lý ngay tại nguồn gốc.'
  },
  hoeren: {
    title: 'Hören · Nghe hiểu',
    subtitle: 'Dùng bản ghi âm gốc; không tạo giọng đọc bằng TTS.',
    time: '40 phút',
    officialUrl: 'https://bfu.goethe.de/b1_mod/hoeren.php',
    purpose: 'Bốn phần nghe trên hệ thống Goethe. Đề, câu hỏi và các đoạn âm thanh đều nằm trên nền tảng gốc.'
  },
  schreiben: {
    title: 'Schreiben · Viết',
    subtitle: 'Prompt, yêu cầu và tiêu chí đánh giá lấy từ đề mẫu Goethe.',
    time: '60 phút',
    officialUrl: 'https://bfu.goethe.de/b1_mod/schreiben.php',
    purpose: 'Đọc nhiệm vụ và tiêu chí chấm trên trang Goethe trước khi viết. Bản nháp trong app chỉ là ghi chú cá nhân.'
  },
  sprechen: {
    title: 'Sprechen · Nói',
    subtitle: 'Dùng nhiệm vụ và ví dụ nói chính thức của Goethe.',
    time: '15 phút thi · 15 phút chuẩn bị',
    officialUrl: 'https://bfu.goethe.de/b1_mod/sprechen.php',
    purpose: 'Xem đúng ba phần thi, các slide và yêu cầu chính thức. Nên luyện cùng một người khác vì đây là bài thi theo cặp.'
  }
};

const OFFICIAL = {
  modellsatzPdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf',
  uebungssatzPdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf',
  modellsatzAudio: 'https://goethemp4s.akamaized.net/resources/files/mp468/pruefungstraining_1_hoeren_b1_erwachsene.mp4',
  uebungssatzAudio: 'https://goethemp4s.akamaized.net/resources/files/mp468/pruefungstraining_2_hoeren_b1_erwachsene.mp4',
  wortlistePdf: 'https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf',
  overview: 'https://www.goethe.de/ins/de/de/prf/gzb1/ueb.html'
};

function dateKey() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function formatDate(value: string) {
  return new Date(value).toLocaleString('vi-VN');
}

function OfficialModule({
  skill,
  draft,
  onDraftChange,
  onStudy
}: {
  skill: ExamSkill;
  draft: string;
  onDraftChange: (value: string) => void;
  onStudy: () => void;
}) {
  const item = officialModules[skill];
  const [paperSet, setPaperSet] = useState<'modell' | 'uebung'>('modell');
  const pdfUrl = paperSet === 'modell' ? OFFICIAL.modellsatzPdf : OFFICIAL.uebungssatzPdf;
  const pdfStartPage: Record<ExamSkill, number> = { lesen: 8, hoeren: 17, schreiben: 23, sprechen: 25 };
  const audioUrl = paperSet === 'modell' ? OFFICIAL.modellsatzAudio : OFFICIAL.uebungssatzAudio;
  const audioDuration = paperSet === 'modell' ? '37:21' : '39:13';
  const paperName = paperSet === 'modell' ? 'B1-Modellsatz Erwachsene' : 'B1-Übungssatz Erwachsene';

  function selectPaper(next: 'modell' | 'uebung') {
    setPaperSet(next);
    onStudy();
  }

  return (
    <div className="official-layout">
      <section className="study-main-card official-main-card">
        <div className="official-kicker"><ShieldCheck size={15}/> NGUỒN CHÍNH THỨC · GOETHE-INSTITUT</div>
        <div className="official-heading">
          <div>
            <h1>{item.title}</h1>
            <p>{item.subtitle}</p>
          </div>
          <span className="official-time"><Clock3 size={15}/>{item.time}</span>
        </div>

        <section className="official-live-section">
          <div className="section-heading">
            <div>
              <span className="official-source-label">GOETHE DIGITAL · ORIGINAL EXAM</span>
              <h2>Làm bài thi gốc ngay trong DeutschB1</h2>
              <p>Toàn bộ nội dung bên dưới được tải trực tiếp từ nền tảng tương tác của Goethe-Institut.</p>
            </div>
            <span className="official-origin-tag">LIVE SOURCE</span>
          </div>
          <div className="official-frame-shell">
            <iframe
              src={item.officialUrl}
              title={'Goethe-Zertifikat B1 · ' + item.title}
              className="official-interactive-frame"
              loading="lazy"
              allow="autoplay; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="official-frame-footer">
            <span>Đề, ô trả lời, hướng dẫn và phản hồi vẫn do Goethe cung cấp.</span>
            <a href={item.officialUrl} target="_blank" rel="noreferrer" onClick={onStudy}>Mở bản nguồn nếu khung không hiển thị <ArrowUpRight size={13}/></a>
          </div>
        </section>

        {skill === 'hoeren' && (
          <section className="official-audio-section">
            <div className="section-heading">
              <div>
                <h2>Audio thi gốc · phát trong app</h2>
                <p>Hai bản ghi âm nguyên bản do Goethe-Institut phát hành; không qua TTS hoặc xử lý giọng.</p>
              </div>
              <span className="official-origin-tag">ORIGINAL MP4</span>
            </div>
            <div className="official-set-switcher">
              <button className={paperSet === 'modell' ? 'active' : ''} onClick={() => selectPaper('modell')}>Modellsatz · Bộ 1</button>
              <button className={paperSet === 'uebung' ? 'active' : ''} onClick={() => selectPaper('uebung')}>Übungssatz · Bộ 2</button>
            </div>
            <article className="official-audio-card">
              <div className="official-audio-title">
                <div><b>{paperName}</b><small>Hören · {audioDuration} · Audio MP4 nguyên bản</small></div>
                <span className="official-origin-tag">GOETHE</span>
              </div>
              <audio controls preload="metadata" src={audioUrl}>
                Trình duyệt không hỗ trợ phát file audio gốc này.
              </audio>
              <a className="official-text-link" href={audioUrl} target="_blank" rel="noreferrer">Mở file gốc làm phương án dự phòng</a>
            </article>
            <p className="official-integrity-note">Khi làm bài tương tác ở trên, nên phát các đoạn âm thanh ngay trong đề Goethe để bám đúng trình tự. Trình phát này dành cho trường hợp muốn nghe toàn bộ bản thu gốc.</p>
          </section>
        )}

        <section className="official-pdf-section">
          <div className="section-heading">
            <div>
              <span className="official-source-label">ORIGINAL PDF · VIEWER</span>
              <h2>Xem đề gốc ngay trong app</h2>
              <p>PDF đầy đủ của Goethe; có cả Kandidatenblätter và Prüferblätter, đáp án/transcript và tiêu chí chấm.</p>
            </div>
          </div>
          <div className="official-set-switcher">
            <button className={paperSet === 'modell' ? 'active' : ''} onClick={() => selectPaper('modell')}>B1-Modellsatz Erwachsene</button>
            <button className={paperSet === 'uebung' ? 'active' : ''} onClick={() => selectPaper('uebung')}>B1-Übungssatz Erwachsene</button>
          </div>
          <div className="official-pdf-viewer">
            <iframe
              src={pdfUrl + '#page=' + pdfStartPage[skill] + '&toolbar=1&navpanes=0'}
              title={paperName + ' · ' + item.title + ' · PDF gốc Goethe'}
              loading="lazy"
              className="official-pdf-frame"
            />
          </div>
          <div className="official-frame-footer">
            <span>Đang mở trang bắt đầu của module {skillTitle[skill]}; có thể cuộn hoặc đổi trang trong trình xem PDF.</span>
            <a href={pdfUrl} target="_blank" rel="noreferrer">Mở PDF gốc nếu trình duyệt không nhúng được <ArrowUpRight size={13}/></a>
          </div>
        </section>

        {(skill === 'schreiben' || skill === 'sprechen') && (
          <section className="official-notes-section">
            <div className="section-heading">
              <div>
                <h2>{skill === 'schreiben' ? 'Bản nháp cá nhân' : 'Ghi chú chuẩn bị phần nói'}</h2>
                <p>Viết tại đây sau khi xem nhiệm vụ gốc ở khung bên trên. Đây chỉ là ghi chú riêng, không thay thế phiếu thi.</p>
              </div>
              <span className="local-draft-label"><CheckCircle2 size={13}/> Tự lưu trên thiết bị</span>
            </div>
            <textarea
              value={draft}
              onChange={(event) => onDraftChange(event.target.value)}
              placeholder={skill === 'schreiben'
                ? 'Viết bài trả lời theo nhiệm vụ đang hiển thị ở trên…'
                : 'Ghi các ý cần trình bày theo Folien trong đề gốc…'}
              rows={8}
            />
            <div className="official-note-footer"><span>{draft.trim() ? draft.trim().split(/\s+/).length + ' từ' : 'Chưa có ghi chú'}</span><span>Nội dung tự lưu, không được AI chấm điểm.</span></div>
          </section>
        )}
      </section>

      <aside className="study-side-card official-side-card">
        <span className="side-card-eyebrow">NGUỒN VÀ QUY TRÌNH</span>
        <h3>Không rời workspace</h3>
        <div className="official-check-row"><CheckCircle2 size={16}/><span>Đề tương tác Goethe nhúng trong app</span></div>
        <div className="official-check-row"><CheckCircle2 size={16}/><span>PDF gốc có thể xem trong app</span></div>
        <div className="official-check-row"><CheckCircle2 size={16}/><span>Hören dùng audio MP4 gốc</span></div>
        <div className="official-check-row"><CheckCircle2 size={16}/><span>Không tạo đề hoặc TTS thay thế</span></div>
        <div className="official-side-note">
          <b>Về khung nội dung</b>
          <p>DeutschB1 chỉ nhúng tài liệu do Goethe đang lưu trữ. Nếu trình duyệt hoặc máy chủ nguồn chặn nhúng, dùng nút mở nguồn dự phòng ngay cạnh khung đó.</p>
        </div>
        <a className="outline-button full official-side-button" href={OFFICIAL.overview} target="_blank" rel="noreferrer">Thông tin nguồn Goethe <ArrowRight size={14}/></a>
      </aside>
    </div>
  );
}

export default function StudyPage() {
  const [tab, setTab] = useState<Tab>('uebersicht');
  const [saved, setSaved] = useState<SavedState>(emptySaved);
  const [hydrated, setHydrated] = useState(false);
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabRevealed, setVocabRevealed] = useState(false);
  const [scoreSkill, setScoreSkill] = useState<ExamSkill>('lesen');
  const [scoreValue, setScoreValue] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      const legacy = localStorage.getItem(LEGACY_KEY);
      const parsed = current ? JSON.parse(current) : {};
      const previous = legacy ? JSON.parse(legacy) : {};
      setSaved({
        ...emptySaved,
        ...parsed,
        results: Array.isArray(parsed.results) ? parsed.results : [],
        vocab: parsed.vocab || previous.vocab || {},
        studyDays: Array.isArray(parsed.studyDays) ? parsed.studyDays : (previous.studyDays || [])
      });
    } catch {
      setNotice('Không đọc được dữ liệu cũ. Bạn vẫn có thể sử dụng nguồn đề chính thức.');
    }
    const requested = new URLSearchParams(window.location.search).get('skill');
    if (requested && ['lesen','hoeren','schreiben','sprechen','wortschatz'].includes(requested)) {
      setTab(requested as Skill);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved, hydrated]);

  function markStudyDay() {
    const today = dateKey();
    setSaved((previous) => ({
      ...previous,
      studyDays: previous.studyDays.includes(today) ? previous.studyDays : [...previous.studyDays, today].slice(-90)
    }));
  }

  function saveDraft(key: string, value: string) {
    setSaved((previous) => ({ ...previous, drafts: { ...previous.drafts, [key]: value } }));
    markStudyDay();
  }

  function recordScore() {
    const value = Number(scoreValue);
    if (!Number.isInteger(value) || value < 0 || value > 100) {
      setNotice('Nhập điểm từ 0 đến 100.');
      return;
    }
    const next: ScoreRecord = {
      id: String(Date.now()),
      skill: scoreSkill,
      score: value,
      date: new Date().toISOString()
    };
    setSaved((previous) => ({ ...previous, results: [next, ...previous.results].slice(0, 100) }));
    setScoreValue('');
    markStudyDay();
    setNotice('Đã lưu điểm bạn tự nhập từ bài luyện nguồn gốc. DeutschB1 không tự chấm đề Goethe.');
  }

  function reviewVocab(known: boolean) {
    const word = vocabulary[vocabIndex][0];
    const previous = saved.vocab[word];
    const level = known ? Math.min((previous?.level || 0) + 1, 6) : 0;
    const days = known ? [0, 1, 2, 4, 7, 14, 30][level] : 0;
    setSaved((state) => ({
      ...state,
      vocab: {
        ...state.vocab,
        [word]: { level, due: Date.now() + days * 86400000, reviews: (previous?.reviews || 0) + 1 }
      }
    }));
    setVocabRevealed(false);
    setVocabIndex((index) => (index + 1) % vocabulary.length);
    markStudyDay();
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify({ saved, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'deutschb1-official-study-backup.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function renderOverview() {
    const last7 = saved.studyDays.filter((day) => Date.now() - new Date(day).getTime() < 7 * 86400000).length;
    const known = Object.values(saved.vocab).filter((item) => item.level > 0).length;
    const modules: { id: ExamSkill; title: string; desc: string; time: string; icon: typeof BookOpen }[] = [
      { id: 'lesen', title: 'Lesen', desc: 'Bài thi mẫu đọc hiểu trên nền tảng Goethe.', time: '65 phút', icon: BookOpen },
      { id: 'hoeren', title: 'Hören', desc: 'Audio gốc Goethe, không dùng TTS.', time: '40 phút', icon: Headphones },
      { id: 'schreiben', title: 'Schreiben', desc: 'Nhiệm vụ và tiêu chí đánh giá từ đề gốc.', time: '60 phút', icon: PenLine },
      { id: 'sprechen', title: 'Sprechen', desc: 'Mẫu nói gốc; luyện theo đúng bài thi cặp.', time: '15 + 15 phút', icon: Mic }
    ];
    return (
      <div className="overview-content">
        <div className="overview-hero">
          <div><span>GOETHE-INSTITUT · B1 ORIGINAL MATERIALS</span><h1>Dein B1-Training.<br/>Luyện bằng đề gốc.</h1><p>Ưu tiên bài thi, PDF và audio chính thức. Không tự tạo đề hoặc thay thế giọng nghe.</p></div>
          <div className="overview-seal"><KittyFace className="overview-kitty"/><b>GOETHE</b><strong>B1</strong><small>ORIGINAL</small></div>
        </div>
        <div className="overview-stats">
          <div><span><ShieldCheck size={16}/> Nguồn đề</span><b>Goethe</b><small>Tài liệu chính thức</small></div>
          <div><span><Headphones size={16}/> Audio nghe</span><b>Gốc</b><small>Không TTS</small></div>
          <div><span><Flame size={16}/> Ngày học tuần này</span><b>{last7}</b><small>Trong 7 ngày gần đây</small></div>
          <div><span><Languages size={16}/> Từ đã ôn</span><b>{known}</b><small>Bộ thẻ bổ trợ riêng</small></div>
        </div>
        <div className="skill-grid">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <article className="skill-launch-card" key={module.id}>
                <div className={'skill-icon skill-' + module.id}><Icon size={20}/></div>
                <span>GOETHE ORIGINAL · {module.time}</span>
                <h3>{module.title}</h3><p>{module.desc}</p>
                <div className="skill-launch-actions">
                  <button onClick={() => setTab(module.id)}>Mở nguồn gốc</button>
                  <a href={officialModules[module.id].officialUrl} target="_blank" rel="noreferrer">Mở Goethe <ArrowRight size={14}/></a>
                </div>
              </article>
            );
          })}
        </div>
        <div className="overview-lower">
          <section className="study-main-card">
            <div className="section-heading"><div><span className="exercise-kicker">SOURCE FIRST</span><h2>Thứ tự luyện đề</h2><p>Ưu tiên nguồn gốc trước, tài liệu khác chỉ bổ sung.</p></div></div>
            <div className="official-step"><b>01</b><span><strong>B1-Modellsatz Erwachsene</strong><small>Làm một lượt đủ bốn kỹ năng bằng PDF/website Goethe.</small></span><a href={OFFICIAL.modellsatzPdf} target="_blank" rel="noreferrer">Mở PDF</a></div>
            <div className="official-step"><b>02</b><span><strong>B1-Übungssatz Erwachsene</strong><small>Làm bộ thứ hai và đối chiếu đáp án, transcript trong tài liệu gốc.</small></span><a href={OFFICIAL.uebungssatzPdf} target="_blank" rel="noreferrer">Mở PDF</a></div>
            <div className="official-step"><b>03</b><span><strong>Wortliste Goethe-Zertifikat B1</strong><small>Ôn danh mục từ vựng chính thức.</small></span><a href={OFFICIAL.wortlistePdf} target="_blank" rel="noreferrer">Mở PDF</a></div>
          </section>
          <section className="study-side-card">
            <span className="side-card-eyebrow">OFFICIAL SOURCE</span><h3>Trang Goethe-Institut</h3>
            <p className="side-small">Đề mẫu, audio, video và tài liệu tải về vẫn nằm trên nền tảng của nhà phát hành.</p>
            <a className="outline-button full official-side-button" href={OFFICIAL.overview} target="_blank" rel="noreferrer">Mở thư viện Goethe <ArrowRight size={14}/></a>
            <Link className="outline-button full official-side-button" href="/library"><Library size={15}/> Thư viện DeutschB1</Link>
          </section>
        </div>
      </div>
    );
  }

  function renderVocabulary() {
    const item = vocabulary[vocabIndex];
    const due = vocabulary.filter((word) => !saved.vocab[word[0]] || saved.vocab[word[0]].due <= Date.now()).length;
    const known = Object.values(saved.vocab).filter((word) => word.level > 0).length;
    return (
      <div className="vocab-layout">
        <section className="study-main-card vocab-main">
          <div className="exercise-topline"><span className="exercise-kicker">TỪ VỰNG BỔ TRỢ · KHÔNG PHẢI DANH MỤC ĐẦY ĐỦ</span><span className="exercise-count">{due} từ đến hạn ôn</span></div>
          <button className="flashcard" onClick={() => setVocabRevealed((value) => !value)}>
            <span>WORTSCHATZ B1 · FLASHCARD</span><strong>{item[0]}</strong>
            {vocabRevealed ? <><b className="flash-meaning">{item[1]}</b><p>{item[2]}</p></> : <small>Chạm để hiện nghĩa và ví dụ bổ trợ</small>}
          </button>
          <div className="vocab-review-actions">
            <button className="again-button" onClick={() => reviewVocab(false)}><RotateCcw size={16}/> Ôn lại sớm</button>
            <button className="know-button" onClick={() => reviewVocab(true)}><Check size={16}/> Đã nhớ</button>
          </div>
          <div className="exercise-footer">
            <button className="outline-button" onClick={() => { setVocabIndex((index) => (index - 1 + vocabulary.length) % vocabulary.length); setVocabRevealed(false); }}><ArrowLeft size={16}/> Trước</button>
            <span>{vocabIndex + 1} / {vocabulary.length}</span>
            <button className="solid-button" onClick={() => { setVocabIndex((index) => (index + 1) % vocabulary.length); setVocabRevealed(false); }}>Tiếp <ArrowRight size={16}/></button>
          </div>
        </section>
        <aside className="study-side-card"><span className="side-card-eyebrow">SPACED REPETITION</span><h3>Ôn tập ngắt quãng</h3><div className="side-stat"><span>Đến hạn hôm nay</span><b>{due}</b></div><div className="side-stat"><span>Đã nhớ ít nhất một lần</span><b>{known}</b></div><a className="outline-button full official-side-button" href={OFFICIAL.wortlistePdf} target="_blank" rel="noreferrer">Mở Wortliste chính thức <ArrowRight size={14}/></a><p className="side-small">Các flashcard này chỉ là công cụ ôn phụ. Dùng PDF Wortliste để đối chiếu danh mục từ Goethe đầy đủ.</p></aside>
      </div>
    );
  }

  function renderHistory() {
    return (
      <section className="study-main-card history-card">
        <div className="section-heading"><div><span className="exercise-kicker">LERNVERLAUF</span><h2>Lịch sử học tập</h2><p>Điểm bên dưới là số bạn tự ghi lại sau khi làm bài gốc, không phải điểm app tự chấm.</p></div><button className="outline-button" onClick={exportProgress}><Save size={14}/> Sao lưu dữ liệu</button></div>
        <div className="manual-score-entry">
          <label>Kỹ năng<select value={scoreSkill} onChange={(event) => setScoreSkill(event.target.value as ExamSkill)}><option value="lesen">Lesen</option><option value="hoeren">Hören</option><option value="schreiben">Schreiben</option><option value="sprechen">Sprechen</option></select></label>
          <label>Điểm tự ghi (0–100)<input type="number" min="0" max="100" value={scoreValue} onChange={(event) => setScoreValue(event.target.value)} placeholder="Ví dụ: 72"/></label>
          <button className="solid-button" onClick={recordScore}>Lưu điểm <CheckCircle2 size={15}/></button>
        </div>
        {saved.results.length === 0 ? <div className="empty-state"><History size={28}/><b>Chưa có điểm được ghi lại</b><p>Làm bài trên nguồn Goethe rồi tự nhập điểm vào đây.</p></div> : <div className="history-table">{saved.results.map((result) => <article className="history-row" key={result.id}><div><b>{skillTitle[result.skill]} · Điểm do bạn nhập</b><span>{formatDate(result.date)}</span></div><strong>{result.score}/100</strong><span className={result.score >= 60 ? 'history-pass' : 'history-fail'}>{result.score >= 60 ? '60+' : 'DƯỚI 60'}</span></article>)}</div>}
        <div className="storage-note"><ShieldCheck size={16}/><p>Tiến độ, ghi chú và điểm tự nhập được lưu trong trình duyệt trên thiết bị này; chưa có tài khoản hoặc đồng bộ cloud.</p></div>
      </section>
    );
  }

  const nav: { id: Tab; label: string; icon: typeof BookOpen }[] = [
    { id: 'uebersicht', label: 'Tổng quan', icon: Target },
    { id: 'lesen', label: 'Lesen', icon: BookOpen },
    { id: 'hoeren', label: 'Hören', icon: Headphones },
    { id: 'schreiben', label: 'Schreiben', icon: PenLine },
    { id: 'sprechen', label: 'Sprechen', icon: Mic },
    { id: 'wortschatz', label: 'Từ vựng', icon: Languages },
    { id: 'verlauf', label: 'Lịch sử', icon: History }
  ];

  return (
    <main className="study-app">
      <aside className="study-sidebar">
        <Link href="/study" className="study-brand"><span className="study-brand-mark"><KittyFace className="study-brand-kitty"/></span><b>deutsch<span>b1</span></b><small>GOETHE EXAM PREP</small></Link>
        <div className="study-nav-label">HỌC BẰNG NGUỒN GỐC</div>
        <nav>{nav.map((item) => { const Icon = item.icon; return <button key={item.id} onClick={() => { setTab(item.id); if (item.id !== 'uebersicht' && item.id !== 'verlauf') markStudyDay(); }} className={tab === item.id ? 'active' : ''}><Icon size={17}/>{item.label}</button>; })}</nav>
        <div className="study-sidebar-bottom">
          <div className="local-save"><ShieldCheck size={16}/><div><b>Nguồn đề chính thức</b><small>Goethe-Institut · không TTS</small></div></div>
          <Link href="/library"><Library size={16}/> Thư viện tài liệu <ArrowRight size={14}/></Link>
          <Link href="/"><ArrowLeft size={16}/> Về trang chủ</Link>
        </div>
      </aside>
      <section className="study-workspace">
        <header className="study-topbar"><div><span>DeutschB1</span><ArrowRight size={14}/><b>{nav.find((item) => item.id === tab)?.label}</b></div><div className="topbar-right"><span><Clock3 size={15}/> {new Date().toLocaleDateString('vi-VN')}</span><span className="save-status"><CheckCircle2 size={15}/> {hydrated ? 'Đã lưu' : 'Đang tải dữ liệu'}</span></div></header>
        {notice && <button className="study-notice" onClick={() => setNotice('')}>{notice}<CheckCircle2 size={15}/></button>}
        <div className="study-content">
          {tab === 'uebersicht' && renderOverview()}
          {tab === 'verlauf' && renderHistory()}
          {tab === 'wortschatz' && renderVocabulary()}
          {tab !== 'uebersicht' && tab !== 'verlauf' && tab !== 'wortschatz' && (
            <OfficialModule
              skill={tab}
              draft={saved.drafts[tab] || ''}
              onDraftChange={(value) => saveDraft(tab, value)}
              onStudy={markStudyDay}
            />
          )}
        </div>
      </section>
    </main>
  );
}
