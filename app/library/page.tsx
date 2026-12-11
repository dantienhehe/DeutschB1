'use client';

import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowUpRight, BookOpen, CheckCircle2, ClipboardList,
  Download, ExternalLink, FileAudio, FileText, Headphones, Search,
  ShieldCheck, Volume2
} from 'lucide-react';
import Link from 'next/link';
import KittyFace from '@/components/KittyFace';

type Resource = {
  title: string;
  source: string;
  badge: string;
  description: string;
  category: 'Goethe chính thức' | 'Hueber bổ sung' | 'telc bổ sung' | 'Từ vựng';
  pdf?: string;
  online?: string;
  audio?: { url: string; label: string; type: string };
  note?: string;
};

const resources: Resource[] = [
  {
    title: 'B1 Modellsatz Erwachsene',
    source: 'Goethe-Institut · Goethe/ÖSD B1',
    badge: 'Đề mẫu chính thức',
    description: 'Bộ đề người lớn gồm Lesen, Hören, Schreiben, Sprechen; có phần dành cho thí sinh, đáp án, transcript và tiêu chí đánh giá.',
    category: 'Goethe chính thức',
    pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_erwachsene.pdf',
    audio: {
      url: 'https://goethemp4s.akamaized.net/resources/files/mp468/pruefungstraining_1_hoeren_b1_erwachsene.mp4',
      label: 'Audio Hören · 37 phút',
      type: 'audio/mp4'
    },
    note: 'Nên làm như một bài thi hoàn chỉnh, bấm giờ trước khi xem đáp án.'
  },
  {
    title: 'B1-Übungssatz Erwachsene',
    source: 'Goethe-Institut · Goethe/ÖSD B1',
    badge: 'Bộ luyện tập chính thức',
    description: 'Bộ bài luyện thứ hai dành cho người lớn, có các nhiệm vụ của bốn kỹ năng để luyện thêm sau Modellsatz.',
    category: 'Goethe chính thức',
    pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Erwachsene.pdf',
    audio: {
      url: 'https://goethemp4s.akamaized.net/resources/files/mp468/pruefungstraining_2_hoeren_b1_erwachsene.mp4',
      label: 'Audio Hören · 39 phút',
      type: 'audio/mp4'
    }
  },
  {
    title: 'B1 Modellsatz Jugendliche',
    source: 'Goethe-Institut · Goethe/ÖSD B1',
    badge: 'Đề mẫu chính thức · thanh thiếu niên',
    description: 'Bộ đề đầy đủ bốn kỹ năng cho nhóm thí sinh trẻ. Cấu trúc bài thi gần với bộ người lớn; chủ đề và ngữ cảnh hướng tới thanh thiếu niên.',
    category: 'Goethe chính thức',
    pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/b1_modellsatz_jugend.pdf',
    audio: {
      url: 'https://goethemp4s.akamaized.net/resources/files/mp468/pruefungstraining_1_hoeren_b1_jugendliche.mp4',
      label: 'Audio Hören · 36 phút',
      type: 'audio/mp4'
    },
    note: 'Dùng như nguồn luyện thêm; ưu tiên hai bộ người lớn trước.'
  },
  {
    title: 'B1-Übungssatz Jugendliche',
    source: 'Goethe-Institut · Goethe/ÖSD B1',
    badge: 'Bộ luyện tập chính thức · thanh thiếu niên',
    description: 'Bộ luyện tập thứ hai cho thanh thiếu niên, gồm nhiệm vụ theo bốn kỹ năng.',
    category: 'Goethe chính thức',
    pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/B1/B1_Uebungssatz_Jugendliche.pdf',
    audio: {
      url: 'https://goethemp4s.akamaized.net/resources/files/mp310/pruefungstraining_2_hoeren_b1_jugendliche.mp3',
      label: 'Audio Hören · MP3',
      type: 'audio/mpeg'
    },
    note: 'Audio MP3 có dung lượng lớn; nên dùng Wi-Fi khi nghe hoặc tải.'
  },
  {
    title: 'Goethe-Zertifikat B1 Wortliste',
    source: 'Goethe-Institut · danh mục từ vựng B1',
    badge: 'Tài liệu chuẩn',
    description: 'Danh mục từ vựng theo chủ đề và bảng chữ cái để ôn vốn từ cần thiết cho Goethe-Zertifikat B1.',
    category: 'Từ vựng',
    pdf: 'https://www.goethe.de/pro/relaunch/prf/de/Goethe-Zertifikat_B1_Wortliste.pdf',
    note: 'Dùng để rà soát vốn từ theo chủ đề; học danh từ kèm mạo từ der/die/das.'
  },
  {
    title: 'Goethe B1 · Barrierefreies Prüfungstraining',
    source: 'Goethe-Institut · bài thi thử tương tác',
    badge: 'Làm bài trực tuyến',
    description: 'Bài thi thử trực tuyến của Goethe. Hệ thống phản hồi câu trả lời đúng hoặc sai ngay trong quá trình làm.',
    category: 'Goethe chính thức',
    online: 'https://bfu.goethe.de/b1_mod/index.php',
    note: 'Phù hợp để luyện tương tác trên trình duyệt; không cần tải PDF.'
  },
  {
    title: 'Modelltest 1 · Zertifikat B1',
    source: 'Hueber Verlag · Goethe/ÖSD B1',
    badge: 'Đề bổ sung',
    description: 'Bài mẫu do Hueber cung cấp, có các phần đọc, nghe, viết và nói theo dạng Zertifikat B1.',
    category: 'Hueber bổ sung',
    pdf: 'https://edit.hueber.de/media/36/Zertifikat_B1_Modelltest%201_Hueber.pdf',
    online: 'https://www.hueber.de/audioservice',
    note: 'PDF được liên kết từ máy chủ Hueber. Tra cứu audio theo tên tài liệu tại Hueber Audioservice.'
  },
  {
    title: 'Modelltest 2 · Zertifikat B1',
    source: 'Hueber Verlag · Goethe/ÖSD B1',
    badge: 'Đề bổ sung',
    description: 'Bài mẫu thứ hai của Hueber, bổ sung thêm tình huống nghe, đọc và các dạng câu hỏi B1.',
    category: 'Hueber bổ sung',
    pdf: 'https://edit.hueber.de/media/36/Zertifikat_B1_Modelltest%202_Hueber.pdf',
    online: 'https://www.hueber.de/audioservice',
    note: 'Tra cứu audio theo tên tài liệu tại Hueber Audioservice.'
  },
  {
    title: 'Zertifikat Deutsch / telc Deutsch B1 · Übungstest 1',
    source: 'telc gGmbH · định dạng telc B1',
    badge: 'Đề bổ sung · khác format Goethe',
    description: 'Một bộ đề telc B1 hoàn chỉnh để luyện năng lực B1 tổng quát. Cấu trúc có Sprachbausteine và khác đề Goethe, vì vậy không dùng để mô phỏng điểm Goethe.',
    category: 'telc bổ sung',
    pdf: 'https://shop.telc.net/media/catalog/product/file/2/0/20240321_5060-b00-010102_web_1_.pdf',
    online: 'https://shop.telc.net/de_DE/zertifikat-deutsch-b1-ubungstest-version-1-mp3-audio-datei.html',
    note: 'telc cung cấp audio Übungstest 1 miễn phí trên trang sản phẩm; có thể cần đăng nhập/tạo tài khoản để lấy file.'
  }
];

const categories = ['Tất cả', 'Goethe chính thức', 'Hueber bổ sung', 'telc bổ sung', 'Từ vựng'] as const;

function ResourceCard({ item }: { item: Resource }) {
  return (
    <article className="library-card">
      <div className="library-card-top">
        <span className="library-source">{item.source}</span>
        <span className="library-badge">{item.badge}</span>
      </div>
      <h3>{item.title}</h3>
      <p className="library-description">{item.description}</p>
      <div className="library-actions">
        {item.pdf && (
          <a href={item.pdf} target="_blank" rel="noreferrer" className="library-action primary">
            <FileText size={16} /> Mở PDF <ArrowUpRight size={14} />
          </a>
        )}
        {item.online && (
          <a href={item.online} target="_blank" rel="noreferrer" className="library-action">
            <ExternalLink size={15} /> {item.category === 'telc bổ sung' ? 'Trang audio telc' : item.category === 'Hueber bổ sung' ? 'Hueber Audioservice' : 'Mở tài liệu online'}
          </a>
        )}
      </div>
      {item.audio && (
        <details className="library-audio">
          <summary><Volume2 size={16} /> {item.audio.label}</summary>
          <audio controls preload="none">
            <source src={item.audio.url} type={item.audio.type} />
            Trình duyệt của bạn không hỗ trợ audio.
          </audio>
          <a href={item.audio.url} target="_blank" rel="noreferrer" className="audio-download">
            <Download size={14} /> Mở hoặc tải file audio
          </a>
        </details>
      )}
      {item.note && <p className="library-note"><CheckCircle2 size={14} /> {item.note}</p>}
    </article>
  );
}

export default function LibraryPage() {
  const [active, setActive] = useState<(typeof categories)[number]>('Tất cả');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => resources.filter((item) => {
    const matchCategory = active === 'Tất cả' || item.category === active;
    const haystack = `${item.title} ${item.source} ${item.description}`.toLowerCase();
    return matchCategory && haystack.includes(query.trim().toLowerCase());
  }), [active, query]);

  const goetheCount = resources.filter((r) => r.category === 'Goethe chính thức').length;
  const pdfCount = resources.filter((r) => r.pdf).length;
  const audioCount = resources.filter((r) => r.audio).length;

  return (
    <main className="library-shell">
      <header className="library-header">
        <Link href="/study" className="library-back"><ArrowLeft size={17} /> DeutschB1</Link>
        <span className="library-header-label">GOETHE-ZERTIFIKAT B1 · SELF-STUDY LIBRARY</span>
      </header>

      <section className="library-hero">
        <div className="library-eyebrow"><BookOpen size={15} /> THƯ VIỆN ÔN THI</div>
        <h1>Kho đề Goethe B1</h1>
        <p>Một nơi tập trung đề mẫu, audio, từ vựng và nguồn luyện thi đáng tin cậy. Tài liệu gốc vẫn mở từ website của nhà phát hành.</p>
        <div className="library-stats">
          <div><b>{goetheCount}</b><span>nguồn Goethe</span></div>
          <div><b>{pdfCount}</b><span>tài liệu PDF/liên kết</span></div>
          <div><b>{audioCount}</b><span>audio nhúng</span></div>
        </div>
        <div className="library-kitty"><KittyFace className="library-kitty-face"/><span>Hallo!</span></div>
      </section>

      <section className="library-notice">
        <ShieldCheck size={18} />
        <div><b>Liên kết tới tài liệu gốc</b><p>DeutschB1 không sao chép hoặc phát lại tệp PDF có bản quyền trên máy chủ riêng. Các nút PDF/audio mở tài liệu do Goethe-Institut, Hueber hoặc telc cung cấp; dùng cho việc tự học và tuân thủ điều kiện của từng nguồn.</p></div>
      </section>

      <section className="library-controls">
        <div className="library-search"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm Modellsatz, Hören, Wortliste..." /></div>
        <div className="library-filters">
          {categories.map((category) => (
            <button key={category} className={active === category ? 'selected' : ''} onClick={() => setActive(category)}>{category}</button>
          ))}
        </div>
      </section>

      <section className="library-section">
        <div className="library-section-heading">
          <div><span>01 / OFFICIAL</span><h2>Tài liệu Goethe-Institut</h2><p>Ưu tiên luyện hai bộ dành cho người lớn trước.</p></div>
          <a href="https://www.goethe.de/de/m/spr/prf/ueb/pb1.html" target="_blank" rel="noreferrer">Trang nguồn Goethe <ArrowUpRight size={15} /></a>
        </div>
        <div className="library-grid">
          {filtered.filter((r) => r.category === 'Goethe chính thức' || r.category === 'Từ vựng').map((item) => <ResourceCard item={item} key={item.title} />)}
        </div>
      </section>

      <section className="library-section">
        <div className="library-section-heading">
          <div><span>02 / EXTRA PRACTICE</span><h2>Nguồn luyện tập bổ sung</h2><p>Hueber cùng telc có thêm nội dung để luyện năng lực B1; chú ý format thi khác nhau.</p></div>
        </div>
        <div className="library-grid">
          {filtered.filter((r) => r.category === 'Hueber bổ sung' || r.category === 'telc bổ sung').map((item) => <ResourceCard item={item} key={item.title} />)}
        </div>
      </section>

      {filtered.length === 0 && <div className="library-empty"><ClipboardList size={25} /><b>Không tìm thấy tài liệu</b><span>Thử từ khóa khác hoặc chọn “Tất cả”.</span></div>}

      <section className="library-howto">
        <h2>Thứ tự luyện đề gợi ý</h2>
        <ol>
          <li><b>Goethe Modellsatz Erwachsene:</b> làm một lần đủ bốn kỹ năng, bấm giờ và không xem đáp án trước.</li>
          <li><b>Goethe Übungssatz Erwachsene:</b> làm bộ thứ hai, ghi lại lỗi sai theo kỹ năng.</li>
          <li><b>Wortliste B1:</b> ôn từ vựng còn yếu theo chủ đề; ghi danh từ kèm mạo từ.</li>
          <li><b>Hueber Modeltest 1–2:</b> dùng để luyện thêm, sau khi hoàn thành đề Goethe chính thức.</li>
          <li><b>telc B1:</b> chỉ dùng luyện năng lực B1 bổ sung, không quy đổi điểm sang Goethe.</li>
        </ol>
      </section>

      <footer className="library-footer">
        <span>DeutschB1 · Thư viện học tập cá nhân</span>
        <span>Nguồn tài liệu thuộc quyền sở hữu của các nhà phát hành tương ứng.</span>
      </footer>
    </main>
  );
}
