'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import KittyFace from '@/components/KittyFace';
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronLeft,
  ChevronRight, Clock3, Headphones, Mic, Pause, Play, RotateCcw,
  Save, Target, Volume2, PenLine, Trophy, XCircle, CalendarDays,
  GraduationCap, History, Flame, Library, Menu, Sparkles, Ear,
  Languages, CircleHelp, ShieldCheck
} from 'lucide-react';
import {
  listeningGroups, readingGroups, speakingTasks, vocabulary, writingTasks,
  type ChoiceQuestion, type ListeningGroup, type ReadingGroup
} from '@/lib/practice-data';

type Skill = 'lesen' | 'hoeren' | 'schreiben' | 'sprechen' | 'wortschatz';
type MainTab = Skill | 'uebersicht' | 'verlauf';
type Mode = 'practice' | 'exam';
type SavedResult = {
  id: string;
  skill: Skill;
  title: string;
  score: number;
  passed: boolean;
  correct?: number;
  total?: number;
  date: string;
  durationSeconds: number;
};
type SavedState = {
  results: SavedResult[];
  drafts: Record<string, string>;
  vocab: Record<string, { level: number; due: number; reviews: number }>;
  lastStudyDate: string;
  studyDays: string[];
};

const STORAGE_KEY = 'deutschb1_student_v2';
const EXAM_SECONDS: Record<Exclude<Skill, 'wortschatz'>, number> = {
  lesen: 65 * 60,
  hoeren: 40 * 60,
  schreiben: 60 * 60,
  sprechen: 15 * 60,
};
const skillTitle: Record<Skill, string> = {
  lesen: 'Lesen', hoeren: 'Hören', schreiben: 'Schreiben',
  sprechen: 'Sprechen', wortschatz: 'Wortschatz'
};
const emptySaved: SavedState = { results: [], drafts: {}, vocab: {}, lastStudyDate: '', studyDays: [] };

function scoreFrom30(correct: number) {
  return Math.round(correct * 3.33);
}
function dateKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h ? `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}` : `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}
function countWords(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

export default function StudyPage() {
  const [tab, setTab] = useState<MainTab>('uebersicht');
  const [saved, setSaved] = useState<SavedState>(emptySaved);
  const [hydrated, setHydrated] = useState(false);
  const [skill, setSkill] = useState<Skill>('lesen');
  const [mode, setMode] = useState<Mode>('practice');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [examRunning, setExamRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [result, setResult] = useState<SavedResult | null>(null);
  const [showTranscript, setShowTranscript] = useState<Record<string, boolean>>({});
  const [listeningPlayed, setListeningPlayed] = useState<Record<string, boolean>>({});
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [speechRate, setSpeechRate] = useState(0.88);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [writingDrafts, setWritingDrafts] = useState<Record<string, string>>({});
  const [writingRubric, setWritingRubric] = useState<Record<string, number[]>>({});
  const [speakingIndex, setSpeakingIndex] = useState(0);
  const [speakingRubric, setSpeakingRubric] = useState<number[]>([2,2,2,2]);
  const [speakingPhase, setSpeakingPhase] = useState<'prep'|'oral'>('prep');
  const [speakingDrafts, setSpeakingDrafts] = useState<Record<string, string>>({});
  const [recognitionActive, setRecognitionActive] = useState(false);
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabRevealed, setVocabRevealed] = useState(false);
  const [vocabFilter, setVocabFilter] = useState<'due' | 'all'>('due');
  const [notice, setNotice] = useState('');
  const recognitionRef = useRef<any>(null);
  const examStartedAt = useRef<number>(0);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved({ ...emptySaved, ...JSON.parse(raw) });
      const voice = localStorage.getItem('deutschb1_voice_uri');
      const rate = Number(localStorage.getItem('deutschb1_speech_rate'));
      if (voice) setSelectedVoiceURI(voice);
      if (Number.isFinite(rate) && rate >= 0.5 && rate <= 1.5) setSpeechRate(rate);
      const d = localStorage.getItem(STORAGE_KEY + '_writing');
      if (d) setWritingDrafts(JSON.parse(d));
      const s = localStorage.getItem(STORAGE_KEY + '_speaking');
      if (s) setSpeakingDrafts(JSON.parse(s));
    } catch {
      setNotice('Không đọc được dữ liệu đã lưu. Bạn vẫn có thể học trong phiên này.');
    }
    const requested = new URLSearchParams(window.location.search).get('skill');
    if (requested && ['lesen','hoeren','schreiben','sprechen','wortschatz'].includes(requested)) {
      setSkill(requested as Skill);
      setTab(requested as Skill);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }, [saved, hydrated]);

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const refreshVoices = () => {
      const german = window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('de'));
      setAvailableVoices(german);
    };
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('deutschb1_voice_uri', selectedVoiceURI);
      localStorage.setItem('deutschb1_speech_rate', String(speechRate));
    } catch {
      // Voice preferences are optional when browser storage is unavailable.
    }
  }, [selectedVoiceURI, speechRate, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY + '_writing', JSON.stringify(writingDrafts));
  }, [writingDrafts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY + '_speaking', JSON.stringify(speakingDrafts));
  }, [speakingDrafts, hydrated]);

  useEffect(() => {
    if (!examRunning) return;
    const timer = window.setInterval(() => setTimeLeft((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [examRunning]);

  useEffect(() => {
    if (examRunning && timeLeft === 0) {
      if (skill === 'lesen' || skill === 'hoeren') finishChoiceExam(true);
      else if (skill === 'schreiben') {
        setExamRunning(false);
        const values = writingRubric['writing'] || [2,2,2,2];
        saveSelfScore('schreiben','Schreiben · Zeitprüfung und Selbstbewertung',Math.round(values.reduce((a,b)=>a+b,0)/16*100));
        setNotice('Hết giờ Schreiben. Bản nháp đã được giữ lại; kết quả tự đánh giá đã lưu.');
      } else if (skill === 'sprechen' && speakingPhase === 'prep') {
        setSpeakingPhase('oral');
        setTimeLeft(15 * 60);
        setNotice('Đã hết 15 phút chuẩn bị. Bắt đầu phần thi nói 15 phút.');
      } else if (skill === 'sprechen') {
        setExamRunning(false);
        setNotice('Hết giờ Sprechen. Bản nhận diện đã được giữ lại; hãy lưu tự đánh giá khi sẵn sàng.');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, examRunning]);

  useEffect(() => () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
  }, []);

  const questionItems = useMemo(() => {
    if (skill === 'lesen') {
      return readingGroups.flatMap((group) => group.questions.map((question) => ({ group, question })));
    }
    if (skill === 'hoeren') {
      return listeningGroups.flatMap((group) => group.questions.map((question) => ({ group, question })));
    }
    return [];
  }, [skill]);

  const currentItem = questionItems[questionIndex];
  const currentGroup = currentItem?.group as ReadingGroup | ListeningGroup | undefined;
  const currentQuestion = currentItem?.question;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questionItems.reduce((sum, item) => sum + (answers[item.question.id] === item.question.answer ? 1 : 0), 0);
  const dueVocab = vocabulary.filter((v) => !saved.vocab[v[0]] || saved.vocab[v[0]].due <= Date.now()).length;
  const knownVocab = Object.values(saved.vocab).filter((v) => v.level > 0).length;
  const lastResult = saved.results[0];
  const averageScore = saved.results.length ? Math.round(saved.results.reduce((s,r)=>s+r.score,0)/saved.results.length) : 0;

  function markStudyDay() {
    const today = dateKey();
    setSaved((s) => ({
      ...s,
      lastStudyDate: today,
      studyDays: s.studyDays.includes(today) ? s.studyDays : [...s.studyDays, today].slice(-90)
    }));
  }

  function startSkill(nextSkill: Skill, nextMode: Mode = 'practice') {
    stopGerman();
    setSkill(nextSkill);
    setTab(nextSkill);
    setMode(nextMode);
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
    setShowTranscript({});
    setListeningPlayed({});
    setExamRunning(false);
    setSpeakingPhase('prep');
    setTimeLeft(nextMode === 'exam' && nextSkill !== 'wortschatz' ? EXAM_SECONDS[nextSkill] : 0);
    examStartedAt.current = Date.now();
    if (nextMode === 'exam' && nextSkill !== 'wortschatz') {
      setExamRunning(true);
      markStudyDay();
    }
  }

  function finishChoiceExam(auto = false) {
    if (result || !['lesen','hoeren'].includes(skill)) {
      setExamRunning(false);
      return;
    }
    setExamRunning(false);
    const total = questionItems.length;
    const points = scoreFrom30(correctCount);
    const elapsed = Math.max(0, Math.round((Date.now() - examStartedAt.current) / 1000));
    const next: SavedResult = {
      id: `${Date.now()}`, skill, title: `${skillTitle[skill]} · ${mode === 'exam' ? 'Prüfungssimulation' : 'Übung'}`,
      score: points, passed: points >= 60, correct: correctCount, total,
      date: new Date().toISOString(), durationSeconds: elapsed
    };
    setResult(next);
    setSaved((s) => ({ ...s, results: [next, ...s.results].slice(0, 100) }));
    markStudyDay();
    if (auto) setNotice('Hết giờ. Hệ thống đã tự nộp bài và lưu kết quả.');
  }

  function answerQuestion(question: ChoiceQuestion, choice: number) {
    if (mode === 'exam' && !examRunning) return;
    setAnswers((prev) => ({ ...prev, [question.id]: choice }));
    markStudyDay();
  }

  function playGerman(text: string, groupId: string) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setNotice('Trình duyệt này chưa hỗ trợ đọc văn bản. Mở audio Goethe trong Thư viện đề để nghe bản gốc.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const germanVoices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.toLowerCase().startsWith('de'));
      const selectedVoice = germanVoices.find((voice) => voice.voiceURI === selectedVoiceURI)
        || germanVoices.find((voice) => voice.lang.toLowerCase() === 'de-de')
        || germanVoices[0];
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedVoice?.lang || 'de-DE';
      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.rate = speechRate;
      utterance.onstart = () => setAudioPlaying(true);
      utterance.onend = () => setAudioPlaying(false);
      utterance.onerror = () => {
        setAudioPlaying(false);
        setNotice('Không phát được voice này. Hãy chọn Tự động hoặc một giọng tiếng Đức khác.');
      };
      synthRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setListeningPlayed((p) => ({ ...p, [groupId]: true }));
      if (!selectedVoice) setNotice('Thiết bị chưa cung cấp danh sách German voice. Trình duyệt vẫn đang được yêu cầu đọc bằng de-DE; chất lượng tùy thiết bị.');
    } catch {
      setAudioPlaying(false);
      setNotice('Không thể phát giọng đọc trên thiết bị này. Hãy thử mở trang bằng Chrome hoặc dùng audio gốc trong Thư viện đề.');
    }
  }

  function stopGerman() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setAudioPlaying(false);
  }

  function saveWriting() {
    setNotice('Bản nháp đã được lưu tự động trên trình duyệt này.');
    markStudyDay();
  }

  function startSpeakingRecognition(id: string) {
    const w = window as any;
    const Recognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Recognition) {
      setNotice('Trình duyệt chưa hỗ trợ nhận diện giọng nói. Bạn vẫn có thể nhập câu trả lời bằng bàn phím.');
      return;
    }
    try {
      const rec = new Recognition();
      rec.lang = 'de-DE';
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) transcript += event.results[i][0].transcript + ' ';
        setSpeakingDrafts((p) => ({ ...p, [id]: transcript.trim() }));
      };
      rec.onerror = () => {
        setRecognitionActive(false);
        setNotice('Nhận diện giọng nói bị gián đoạn. Kiểm tra quyền microphone hoặc nhập nội dung thủ công.');
      };
      rec.onend = () => setRecognitionActive(false);
      rec.start();
      recognitionRef.current = rec;
      setRecognitionActive(true);
      setNotice('Đang nhận diện tiếng Đức. Hãy nói rõ từng câu.');
    } catch {
      setNotice('Không thể bật microphone trong trình duyệt này.');
    }
  }

  function stopSpeakingRecognition() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setRecognitionActive(false);
    setNotice('Đã dừng nhận diện. Bản nói được lưu trên trình duyệt.');
    markStudyDay();
  }

  function gradeSelfAssessment(key: string, values: number[]) {
    setWritingRubric((p) => ({ ...p, [key]: values }));
  }

  function saveSelfScore(nextSkill: 'schreiben' | 'sprechen', title: string, value: number) {
    const next: SavedResult = {
      id: `${Date.now()}`, skill: nextSkill, title: `${skillTitle[nextSkill]} · Selbstbewertung`,
      score: value, passed: value >= 60, date: new Date().toISOString(), durationSeconds: 0
    };
    setSaved((s) => ({ ...s, results: [next, ...s.results].slice(0, 100) }));
    setResult(next);
    markStudyDay();
  }

  function reviewVocab(known: boolean) {
    const word = vocabulary[vocabIndex][0];
    const prev = saved.vocab[word];
    const level = known ? Math.min((prev?.level || 0) + 1, 6) : 0;
    const days = known ? [0, 1, 2, 4, 7, 14, 30][level] : 0;
    setSaved((s) => ({
      ...s,
      vocab: {
        ...s.vocab,
        [word]: { level, due: Date.now() + days * 86400000, reviews: (prev?.reviews || 0) + 1 }
      }
    }));
    setVocabRevealed(false);
    setVocabIndex((i) => (i + 1) % vocabulary.length);
    markStudyDay();
  }

  function goTo(nextTab: MainTab) {
    setTab(nextTab);
    setExamRunning(false);
    setResult(null);
    if (['lesen','hoeren','schreiben','sprechen','wortschatz'].includes(nextTab)) setSkill(nextTab as Skill);
  }

  function renderChoiceExercise() {
    const total = questionItems.length;
    const group = currentGroup;
    const isListening = skill === 'hoeren';
    const groupText = isListening ? (group as ListeningGroup)?.script : (group as ReadingGroup)?.text;
    const checked = mode === 'practice' && currentQuestion && answers[currentQuestion.id] !== undefined;
    return (
      <div className="study-layout">
        <section className="study-main-card">
          <div className="exercise-topline">
            <span className="exercise-kicker">{skillTitle[skill]} · {currentGroup?.part}</span>
            <span className="exercise-count">Frage {Math.min(questionIndex+1,total)} / {total}</span>
          </div>
          {mode === 'exam' && (
            <div className={`exam-clock ${timeLeft < 300 ? 'warning' : ''}`}>
              <Clock3 size={18}/><b>{formatTime(timeLeft)}</b><span>Zeit übrig</span>
              <button onClick={() => finishChoiceExam(false)}>Nộp bài</button>
            </div>
          )}
          <div className="exercise-group-title">
            <div><span>{currentGroup?.part}</span><h2>{currentGroup?.title}</h2><p>{currentGroup?.instructions}</p></div>

          </div>
          {isListening ? (
            <div className="listening-box">
              <div className="audio-wave"><span/><span/><span/><span/><span/><span/><span/></div>
              <div className="listening-copy"><b>Hörtext · Deutsch (de-DE)</b><p>{audioPlaying ? 'Đang phát giọng đọc…' : listeningPlayed[currentGroup?.id || ''] ? 'Đã phát đoạn này trong phiên hiện tại. Có thể nghe lại ở chế độ luyện tập.' : 'TTS dùng giọng Đức có sẵn trên trình duyệt hoặc thiết bị; không phải audio thi chính thức.'}</p></div>
              <div className="listening-tools">
                <label className="listen-setting">Giọng đọc
                  <select value={availableVoices.some((voice) => voice.voiceURI === selectedVoiceURI) ? selectedVoiceURI : ''} onChange={(event) => setSelectedVoiceURI(event.target.value)}>
                    <option value="">Tự động · ưu tiên de-DE</option>
                    {availableVoices.map((voice) => <option key={voice.voiceURI} value={voice.voiceURI}>{voice.name} ({voice.lang})</option>)}
                  </select>
                </label>
                <label className="listen-setting">Tốc độ
                  <select value={speechRate} onChange={(event) => setSpeechRate(Number(event.target.value))}>
                    <option value={0.7}>0.70× · chậm</option>
                    <option value={0.8}>0.80×</option>
                    <option value={0.88}>0.88× · mặc định</option>
                    <option value={1}>1.00× · bình thường</option>
                    <option value={1.1}>1.10×</option>
                  </select>
                </label>
                <div className="listening-player-actions">
                  <button className="listen-button" onClick={() => playGerman(groupText || '', currentGroup?.id || '')}><Play size={15}/> {audioPlaying ? 'Phát lại' : 'Phát audio'}</button>
                  <button className="listen-stop-button" onClick={stopGerman} disabled={!audioPlaying && !listeningPlayed[currentGroup?.id || '']}><Pause size={15}/> Dừng</button>
                </div>
              </div>
              <small className="listening-voice-note">{availableVoices.length ? `${availableVoices.length} giọng tiếng Đức có sẵn trên thiết bị.` : 'Chưa nhận được danh sách giọng Đức từ trình duyệt. Tùy thiết bị, có thể cần cài German text-to-speech voice.'}</small>
            </div>
          ) : (
            <div className="reading-text"><p>{groupText}</p></div>
          )}
          {isListening && mode === 'practice' && (
            <div className="transcript-control">
              <button onClick={() => setShowTranscript((p)=>({...p,[currentGroup?.id || '']:!p[currentGroup?.id || '']}))}>
                {showTranscript[currentGroup?.id || ''] ? 'Ẩn transcript' : 'Hiện transcript tiếng Đức'}
              </button>
              {showTranscript[currentGroup?.id || ''] && <p>{groupText}</p>}
            </div>
          )}
          {currentQuestion && (
            <div className="question-area">
              <div className="question-label">CÂU HỎI {questionIndex+1}</div>
              <h3>{currentQuestion.prompt}</h3>
              <div className="answer-options">
                {currentQuestion.options.map((option,index) => {
                  const chosen = answers[currentQuestion.id] === index;
                  const showCorrect = result && index === currentQuestion.answer;
                  const showWrong = result && chosen && index !== currentQuestion.answer;
                  return (
                    <button key={option} disabled={mode === 'exam' && !examRunning} onClick={() => answerQuestion(currentQuestion,index)}
                      className={`answer-option ${chosen?'chosen':''} ${showCorrect?'correct':''} ${showWrong?'wrong':''}`}>
                      <span>{String.fromCharCode(65+index)}</span>{option}
                      {showCorrect && <Check size={16}/>}
                      {showWrong && <XCircle size={16}/>}
                    </button>
                  );
                })}
              </div>
              {checked && <div className={`answer-feedback ${answers[currentQuestion.id]===currentQuestion.answer?'right':'incorrect'}`}>
                <b>{answers[currentQuestion.id]===currentQuestion.answer?'Richtig!':'Noch nicht richtig.'}</b>
                <p>{currentQuestion.explanation}</p>
              </div>}
              {result && <div className="answer-feedback review"><b>Đáp án: {String.fromCharCode(65+currentQuestion.answer)}.</b><p>{currentQuestion.explanation}</p></div>}
            </div>
          )}
          <div className="exercise-footer">
            <button className="outline-button" onClick={()=>setQuestionIndex((i)=>Math.max(0,i-1))} disabled={questionIndex===0}><ChevronLeft size={16}/> Câu trước</button>
            <div className="question-dots">{questionItems.map((item,index)=><button key={item.question.id} aria-label={`Question ${index+1}`} onClick={()=>setQuestionIndex(index)} className={`${index===questionIndex?'active':''} ${answers[item.question.id]!==undefined?'answered':''}`}/>)}</div>
            {questionIndex < total-1 ? <button className="solid-button" onClick={()=>setQuestionIndex((i)=>Math.min(total-1,i+1))}>Câu tiếp <ChevronRight size={16}/></button> : <button className="solid-button" onClick={()=>finishChoiceExam(false)}>Nộp và xem kết quả <CheckCircle2 size={16}/></button>}
          </div>
          <div className="exercise-coverage"><span>Đã trả lời {answeredCount}/{total}</span><div><i style={{width:`${total?answeredCount/total*100:0}%`}}/></div></div>
        </section>
        <aside className="study-side-card">
          <span className="side-card-eyebrow">LEARNING MODE</span>
          <h3>{mode==='exam'?'Prüfungssimulation':'Übungsmodus'}</h3>
          <p>{mode==='exam'?'Làm trong giới hạn thời gian. Không xem đáp án cho tới khi nộp bài.':'Luyện từng câu, xem giải thích ngay sau khi chọn đáp án.'}</p>
          <div className="side-stat"><span>Điểm tạm tính</span><b>{scoreFrom30(correctCount)}/100</b></div>
          <div className="side-stat"><span>Đáp án đúng</span><b>{correctCount}/{total}</b></div>
          <div className="score-threshold"><div><span>Ngưỡng đỗ Goethe</span><b>60/100</b></div><div className="threshold-track"><i/></div></div>
          <button className="outline-button full" onClick={()=>startSkill(skill,mode==='exam'?'practice':'exam')}><RotateCcw size={15}/> {mode==='exam'?'Chuyển sang luyện tập':'Bắt đầu thi có giờ'}</button>
          <p className="side-small">Kết quả luyện Lesen/Hören là ước tính theo thang 100 từ số câu đúng; mỗi module Goethe có 30 items, tối đa 100 điểm.</p>
        </aside>
      </div>
    );
  }

  function renderWriting() {
    const allWordCount = writingTasks.reduce((sum,t)=>sum+countWords(writingDrafts[t.id]||''),0);
      const rubric = writingRubric['writing'] || [2,2,2,2];
    const score = Math.round(rubric.reduce((a,b)=>a+b,0)/16*100);
    return (
      <div className="study-layout writing-layout">
        <section className="study-main-card">
          <div className="exercise-topline"><span className="exercise-kicker">SCHREIBEN · 3 AUFGABEN</span><span className="exercise-count">Mục tiêu: 60 phút</span></div>
          {mode==='exam' && <div className="exam-clock"><Clock3 size={18}/><b>{formatTime(timeLeft)}</b><span>Zeit übrig</span><button onClick={()=>{setExamRunning(false);saveSelfScore('schreiben','Schreiben · Selbstbewertung',score);}}>Kết thúc</button></div>}
          <h2 className="writing-title">Schreiben – luyện đủ 3 phần</h2>
          <p className="writing-intro">Làm ba nhiệm vụ theo thứ tự. Bản nháp tự lưu vào trình duyệt. Phần tự đánh giá bên dưới giúp bạn rà soát; đây không phải chấm điểm chính thức của Goethe.</p>
          <div className="writing-task-list">
            {writingTasks.map((task,index)=>{
              const draft = writingDrafts[task.id] || '';
              const words = countWords(draft);
              return <article className="writing-task" key={task.id}>
                <div className="writing-task-heading"><div><span>{task.part} · {task.time}</span><h3>{task.title}</h3></div><span className={`word-count ${words>=task.minWords?'in-range':''}`}>{words} / {task.minWords}–{task.maxWords} Wörter</span></div>
                <div className="writing-prompt"><b>Aufgabe</b><p>{task.prompt}</p><ul>{task.points.map(p=><li key={p}>{p}</li>)}</ul></div>
                <textarea value={draft} onChange={(e)=>setWritingDrafts((p)=>({...p,[task.id]:e.target.value}))} placeholder="Schreiben Sie hier Ihren Text auf Deutsch…" rows={7}/>
                <div className="writing-actions"><span>{words<task.minWords?'Cần viết thêm để đạt độ dài gợi ý.':words>task.maxWords?'Đã vượt quá độ dài gợi ý.':'Độ dài phù hợp.'}</span><button onClick={saveWriting}><Save size={14}/> Lưu bản nháp</button></div>
                <details className="sample-answer"><summary>Xem bài mẫu và các ý cần có</summary><p>{task.sample}</p><ul>{task.rubric.map(x=><li key={x}>{x}</li>)}</ul></details>
              </article>;
            })}
          </div>
          <div className="self-assessment">
            <div><span className="exercise-kicker">SELBSTKONTROLLE</span><h3>Tự đánh giá bài viết</h3><p>Chấm mỗi tiêu chí từ 0 đến 4. Đây là thang tự luyện, không thay thế đánh giá giám khảo.</p></div>
            {['Đáp ứng đúng yêu cầu và đủ ý','Bố cục, liên kết và mạch lạc','Từ vựng phù hợp, đa dạng','Ngữ pháp, chính tả và cấu trúc câu'].map((label,i)=><label className="rubric-row" key={label}><span>{label}</span><select value={rubric[i]} onChange={(e)=>gradeSelfAssessment('writing',rubric.map((v,j)=>j===i?Number(e.target.value):v))}>{[0,1,2,3,4].map(v=><option key={v} value={v}>{v}/4</option>)}</select></label>)}
            <div className="self-score"><div><span>Điểm tự ước tính</span><b>{score}/100</b></div><span className={score>=60?'pass-label':'fail-label'}>{score>=60?'Mục tiêu đạt 60+':'Cần luyện thêm'}</span></div>
            <button className="solid-button" onClick={()=>saveSelfScore('schreiben','Schreiben · Selbstbewertung',score)}>Lưu kết quả tự đánh giá <CheckCircle2 size={15}/></button>
          </div>
        </section>
        <aside className="study-side-card"><span className="side-card-eyebrow">FORTSCHRITT</span><h3>Ba nhiệm vụ viết</h3><div className="side-stat"><span>Tổng số từ</span><b>{allWordCount}</b></div>{writingTasks.map(t=><div className="side-stat" key={t.id}><span>{t.part}</span><b>{countWords(writingDrafts[t.id]||'')} Wörter</b></div>)}<div className="score-threshold"><div><span>Thời gian trong đề</span><b>60 phút</b></div></div><button className="outline-button full" onClick={()=>startSkill('schreiben',mode==='exam'?'practice':'exam')}><Clock3 size={15}/>{mode==='exam'?'Làm luyện tập':'Bắt đầu 60 phút có giờ'}</button><p className="side-small">Gợi ý: phân bổ khoảng 20 + 25 + 15 phút cho ba phần. Không dành quá nhiều thời gian cho một nhiệm vụ.</p></aside>
      </div>
    );
  }

  function renderSpeaking() {
    const task = speakingTasks[speakingIndex];
    const text = speakingDrafts[task.id] || '';
    return (
      <div className="study-layout">
        <section className="study-main-card">
          <div className="exercise-topline"><span className="exercise-kicker">SPRECHEN · {task.part}</span><span className="exercise-count">15 phút · Paarprüfung</span></div>
          {mode==='exam' && <div className={'exam-clock ' + (timeLeft<180?'warning':'')}><Clock3 size={18}/><b>{formatTime(timeLeft)}</b><span>{speakingPhase==='prep'?'Vorbereitung':'Prüfung'}</span>{speakingPhase==='prep' ? <button onClick={()=>{setSpeakingPhase('oral');setTimeLeft(15*60);setNotice('Đã bắt đầu phần thi nói.');}}>Bắt đầu phần thi</button> : <button onClick={()=>{setExamRunning(false);saveSelfScore('sprechen','Sprechen · Selbstbewertung',Math.round(speakingRubric.reduce((a,b)=>a+b,0)/16*100));}}>Nộp phần thi</button>}</div>}
          <div className="speaking-progress">{speakingTasks.map((t,i)=><button key={t.id} className={i===speakingIndex?'active':''} onClick={()=>setSpeakingIndex(i)}><span>0{i+1}</span>{t.part}</button>)}</div>
          <h2 className="speaking-title">{task.title}</h2>
          {mode==='exam' && speakingPhase==='prep' && <div className="prep-banner"><Clock3 size={16}/><span>15 phút chuẩn bị: đọc yêu cầu, ghi ý chính và chọn ví dụ. Bạn có thể bắt đầu phần nói sớm bằng nút trên đồng hồ.</span></div>}<div className="speaking-prompt"><span>AUFGABE</span><p>{task.prompt}</p></div>
          <div className="speaking-cues"><h3>Gợi ý triển khai</h3><ul>{task.cues.map(x=><li key={x}>{x}</li>)}</ul></div>
          <div className="phrase-bank"><h3>Redemittel – Cụm từ hữu ích</h3><div>{task.useful.map(x=><button key={x} onClick={()=>setSpeakingDrafts(p=>({...p,[task.id]:(p[task.id]?p[task.id]+' ':'')+x}))}>{x}</button>)}</div></div>
          <div className="speaking-capture">
            <div className="speaking-capture-head"><div><h3>Luyện nói bằng microphone</h3><p>Nhận diện giọng nói tiếng Đức (de-DE) trên trình duyệt hỗ trợ.</p></div><span className={recognitionActive?'recording-dot':''}>{recognitionActive?'ĐANG THU':'VOICE PRACTICE'}</span></div>
            <textarea value={text} onChange={(e)=>setSpeakingDrafts(p=>({...p,[task.id]:e.target.value}))} rows={6} placeholder="Bản nhận diện giọng nói sẽ xuất hiện ở đây. Bạn cũng có thể tự gõ câu trả lời…"/>
            <div className="speaking-actions">
              {!recognitionActive ? <button className="solid-button" onClick={()=>startSpeakingRecognition(task.id)}><Mic size={16}/> Bắt đầu nói tiếng Đức</button> : <button className="danger-button" onClick={stopSpeakingRecognition}><Pause size={16}/> Dừng microphone</button>}
              <button className="outline-button" onClick={()=>setSpeakingDrafts(p=>({...p,[task.id]:''}))}>Xóa bản nháp</button>
            </div>
            <p className="side-small">Nhận diện giọng nói phụ thuộc trình duyệt và quyền microphone. Nội dung nhận diện không phải điểm phát âm chính thức.</p>
          </div>
          <div className="self-assessment speaking-self-assessment"><div><span className="exercise-kicker">SELBSTKONTROLLE</span><h3>Tự đánh giá phần nói</h3><p>Chấm khả năng giao tiếp, trình bày, từ vựng và độ chính xác. Không phải điểm phát âm tự động.</p></div>{['Hoàn thành yêu cầu của nhiệm vụ','Tương tác và phản hồi người cùng thi','Từ vựng, diễn đạt và tính mạch lạc','Ngữ pháp, phát âm và độ dễ hiểu'].map((label,i)=><label className="rubric-row" key={label}><span>{label}</span><select value={speakingRubric[i]} onChange={(e)=>setSpeakingRubric(p=>p.map((v,j)=>j===i?Number(e.target.value):v))}>{[0,1,2,3,4].map(v=><option key={v} value={v}>{v}/4</option>)}</select></label>)}<div className="self-score"><div><span>Điểm tự ước tính</span><b>{Math.round(speakingRubric.reduce((a,b)=>a+b,0)/16*100)}/100</b></div></div><button className="solid-button" onClick={()=>saveSelfScore('sprechen','Sprechen · Selbstbewertung',Math.round(speakingRubric.reduce((a,b)=>a+b,0)/16*100))}>Lưu điểm tự đánh giá <CheckCircle2 size={15}/></button></div>
          <div className="exercise-footer"><button className="outline-button" disabled={speakingIndex===0} onClick={()=>setSpeakingIndex(i=>i-1)}><ChevronLeft size={16}/> Trước</button><button className="solid-button" onClick={()=>{setSpeakingIndex(i=>(i+1)%speakingTasks.length);markStudyDay();}}>Phần tiếp theo <ChevronRight size={16}/></button></div>
        </section>
        <aside className="study-side-card"><span className="side-card-eyebrow">MÜNDLICHE PRÜFUNG</span><h3>Cấu trúc phần nói</h3><div className="side-stat"><span>Teil 1</span><b>2–3 phút</b></div><div className="side-stat"><span>Teil 2</span><b>3–4 phút</b></div><div className="side-stat"><span>Teil 3</span><b>1–2 phút</b></div><div className="side-stat"><span>Chuẩn bị</span><b>15 phút</b></div><div className="score-threshold"><div><span>Gợi ý</span><b>Partnerarbeit</b></div></div><p className="side-small">Goethe thường tổ chức phần nói theo cặp. Phần mô phỏng này dùng prompt và speech-to-text để tự luyện; chưa có AI examiner chấm điểm.</p><button className="outline-button full" onClick={()=>startSkill('sprechen',mode==='exam'?'practice':'exam')}><Clock3 size={15}/>{mode==='exam'?'Luyện tập không giới hạn':'Bắt đầu mô phỏng nói (15 + 15 phút)'}</button><button className="outline-button full" onClick={()=>{setTab('verlauf');setSkill('sprechen')}}><History size={15}/> Xem lịch sử luyện nói</button></aside>
      </div>
    );
  }

  function renderVocabulary() {
    const current = vocabulary[vocabIndex];
    const due = vocabulary.map((v,i)=>({v,i})).filter(({v})=>!saved.vocab[v[0]]||saved.vocab[v[0]].due<=Date.now());
    const all = vocabulary.map((v,i)=>({v,i}));
    const cards = vocabFilter==='due'?due:all;
    const shown = cards.find(x=>x.i===vocabIndex) || cards[0];
    const item = shown?.v || current;
    const currentState = saved.vocab[item[0]];
    return (
      <div className="vocab-layout">
        <section className="study-main-card vocab-main">
          <div className="exercise-topline"><span className="exercise-kicker">WORTSCHATZ B1</span><span className="exercise-count">{dueVocab} từ đến hạn ôn</span></div>
          <div className="vocab-filter"><button className={vocabFilter==='due'?'active':''} onClick={()=>{setVocabFilter('due');setVocabRevealed(false);}}>Cần ôn ({dueVocab})</button><button className={vocabFilter==='all'?'active':''} onClick={()=>{setVocabFilter('all');setVocabRevealed(false);}}>Tất cả ({vocabulary.length})</button></div>
          <button className="flashcard" onClick={()=>setVocabRevealed(!vocabRevealed)}>
            <span>{item[0].startsWith('der ')?'MASKULIN':item[0].startsWith('die ')?'FEMININ':item[0].startsWith('das ')?'NEUTRUM':'WORT / AUSDRUCK'}</span>
            <strong>{item[0]}</strong>
            {vocabRevealed ? <><b className="flash-meaning">{item[1]}</b><p>{item[2]}</p></> : <small>Chạm để hiện nghĩa tiếng Việt và ví dụ</small>}
          </button>
          <div className="vocab-review-actions"><button className="again-button" onClick={()=>reviewVocab(false)}><RotateCcw size={16}/> Ôn lại sớm</button><button className="know-button" onClick={()=>reviewVocab(true)}><Check size={16}/> Đã nhớ</button></div>
          <div className="exercise-footer"><button className="outline-button" onClick={()=>{setVocabIndex(i=>(i-1+vocabulary.length)%vocabulary.length);setVocabRevealed(false);}}><ChevronLeft size={16}/> Trước</button><span>{vocabIndex+1} / {vocabulary.length}</span><button className="solid-button" onClick={()=>{setVocabIndex(i=>(i+1)%vocabulary.length);setVocabRevealed(false);}}>Tiếp <ChevronRight size={16}/></button></div>
        </section>
        <aside className="study-side-card"><span className="side-card-eyebrow">SPACED REPETITION</span><h3>Ôn tập ngắt quãng</h3><div className="side-stat"><span>Đến hạn hôm nay</span><b>{dueVocab}</b></div><div className="side-stat"><span>Đã từng ôn</span><b>{Object.keys(saved.vocab).length}</b></div><div className="side-stat"><span>Đã nhớ ít nhất một lần</span><b>{knownVocab}</b></div><p className="side-small">Từ được đánh dấu “Đã nhớ” sẽ quay lại sau 1, 2, 4, 7, 14 hoặc 30 ngày tùy mức độ ôn tập. “Ôn lại sớm” đưa từ về hàng cần ôn ngay.</p></aside>
      </div>
    );
  }

  function renderOverview() {
    const last7 = saved.studyDays.filter(d=>Date.now()-new Date(d).getTime()<7*86400000).length;
    const passed = saved.results.filter(r=>r.passed).length;
    const bySkill = (['lesen','hoeren','schreiben','sprechen'] as const).map(s=>{
      const results=saved.results.filter(r=>r.skill===s);
      return {skill:s,score:results[0]?.score??0,count:results.length};
    });
    return (
      <div className="overview-content">
        <div className="overview-hero">
          <div><span>DEUTSCH LERNEN · GOETHE B1</span><h1>Dein B1-Training.<br/>Học có chiến lược.</h1><p>Luyện bốn kỹ năng, làm bài có giờ và lưu kết quả ngay trên thiết bị.</p></div>
          <div className="overview-seal"><KittyFace className="overview-kitty"/><b>GOETHE</b><strong>B1</strong><small>TRAINING</small></div>
        </div>
        <div className="overview-stats">
          <div><span><Target size={16}/> Bài đã hoàn thành</span><b>{saved.results.length}</b><small>Các lần luyện đã lưu</small></div>
          <div><span><Trophy size={16}/> Module đạt 60+</span><b>{passed}</b><small>Theo kết quả luyện gần đây</small></div>
          <div><span><Flame size={16}/> Ngày học tuần này</span><b>{last7}</b><small>Trong 7 ngày qua</small></div>
          <div><span><BookOpen size={16}/> Từ đã học</span><b>{knownVocab}</b><small>Trong bộ từ vựng B1</small></div>
        </div>
        <div className="skill-grid">
          {(['lesen','hoeren','schreiben','sprechen'] as const).map((s,i)=>{
            const Icon=[BookOpen,Headphones,PenLine,Mic][i];
            const r=saved.results.find(x=>x.skill===s);
            const desc=['Luyện 30 câu qua 5 dạng đọc.','30 câu qua 4 phần nghe, dùng giọng đọc de-DE.','Ba nhiệm vụ viết, bản nháp và tự đánh giá.','Ba phần thi nói, speech-to-text và Redemittel.'][i];
            return <article className="skill-launch-card" key={s}><div className={`skill-icon skill-${s}`}><Icon size={20}/></div><span>{['MODUL 01','MODUL 02','MODUL 03','MODUL 04'][i]}</span><h3>{skillTitle[s]}</h3><p>{desc}</p><div className="skill-last-result">{r?<><b>{r.score}/100</b><small>Gần nhất · {r.passed?'Đạt':'Chưa đạt'}</small></>:<><b>Chưa có kết quả</b><small>Bắt đầu luyện ngay</small></>}</div><div className="skill-launch-actions"><button onClick={()=>startSkill(s,'practice')}>Luyện tập</button><button onClick={()=>startSkill(s,'exam')}>Thi có giờ <ArrowRight size={14}/></button></div></article>;
          })}
        </div>
        <div className="overview-lower">
          <section className="study-main-card">
            <div className="section-heading"><div><span className="exercise-kicker">LEISTUNG</span><h2>Kết quả theo kỹ năng</h2><p>Điểm gần nhất của mỗi module.</p></div><button className="text-link" onClick={()=>setTab('verlauf')}>Xem lịch sử <ArrowRight size={14}/></button></div>
            {bySkill.map(x=><div className="skill-score-row" key={x.skill}><b>{skillTitle[x.skill]}</b><div className="score-bar"><i style={{width:x.score+'%'}}/></div><strong>{x.count?x.score+'/100':'—'}</strong><span>{x.count?x.count+' lần':'Chưa luyện'}</span></div>)}
          </section>
          <section className="study-side-card"><span className="side-card-eyebrow">GOETHE B1 FORMAT</span><h3>Thời gian thi chính thức</h3><div className="side-stat"><span>Lesen</span><b>65 phút</b></div><div className="side-stat"><span>Hören</span><b>~40 phút</b></div><div className="side-stat"><span>Schreiben</span><b>60 phút</b></div><div className="side-stat"><span>Sprechen</span><b>~15 phút</b></div><div className="score-threshold"><div><span>Ngưỡng đỗ từng module</span><b>60/100</b></div></div><p className="side-small">Bốn module có thể thi riêng lẻ. Mỗi module cần đạt ít nhất 60 điểm để đỗ.</p></section>
        </div>
        <div className="overview-footer-links"><Link href="/library"><Library size={16}/> Thư viện đề Goethe và audio</Link><a href="https://www.goethe.de/ins/de/en/prf/gzb1.cfm" target="_blank" rel="noreferrer"><ShieldCheck size={16}/> Cấu trúc thi chính thức</a></div>
      </div>
    );
  }

  function exportProgress() {
    const backup = { saved, writingDrafts, speakingDrafts, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'deutschb1-study-backup.json';
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function renderHistory() {
    return (
      <section className="study-main-card history-card">
        <div className="section-heading"><div><span className="exercise-kicker">LERNVERLAUF</span><h2>Lịch sử học tập</h2><p>Kết quả và tiến độ được lưu trên trình duyệt này.</p></div><div className="history-actions"><button className="outline-button" onClick={exportProgress}><Save size={14}/> Sao lưu dữ liệu</button><button className="outline-button" onClick={()=>{if(confirm('Xóa toàn bộ lịch sử kết quả trên thiết bị này?'))setSaved(s=>({...s,results:[]}));}}>Xóa lịch sử</button></div></div>
        {saved.results.length===0 ? <div className="empty-state"><History size={28}/><b>Chưa có kết quả</b><p>Hoàn thành một bài luyện hoặc bài thi có giờ để xem lịch sử tại đây.</p></div> : <div className="history-table">{saved.results.map(r=><article className="history-row" key={r.id}><div><b>{r.title}</b><span>{new Date(r.date).toLocaleString('vi-VN')} · {r.durationSeconds?formatTime(r.durationSeconds):'Tự đánh giá'}</span></div><strong>{r.score}/100</strong><span className={r.passed?'history-pass':'history-fail'}>{r.passed?'ĐẠT ≥60':'CHƯA ĐẠT'}</span></article>)}</div>}
        <div className="storage-note"><ShieldCheck size={16}/><p>Dữ liệu được lưu cục bộ bằng trình duyệt (localStorage). Hiện tại không có tài khoản hoặc đồng bộ nhiều thiết bị; xóa dữ liệu trình duyệt có thể xóa tiến độ.</p></div>
      </section>
    );
  }

  function renderResult() {
    if (!result) return null;
    const items = questionItems;
    return (
      <div className="result-overlay">
        <section className="result-card">
          <div className={`result-icon ${result.passed?'passed':'failed'}`}>{result.passed?<Trophy size={34}/>:<Target size={34}/>}</div>
          <span className="exercise-kicker">ERGEBNIS · {skillTitle[skill].toUpperCase()}</span>
          <h2>{result.passed?'Gut gemacht!':'Weiter üben!'}</h2>
          <div className="result-score">{result.score}<small>/100</small></div>
          <span className={result.passed?'pass-label':'fail-label'}>{result.passed?'ĐẠT MỤC TIÊU 60 ĐIỂM':'CHƯA ĐẠT 60 ĐIỂM'}</span>
          {result.total!==undefined && <p>{result.correct}/{result.total} câu đúng · {formatTime(result.durationSeconds)} đã sử dụng</p>}
          <div className="result-explain">{result.score>=60?'Bạn đã đạt ngưỡng 60/100 của module trong bài mô phỏng này.':'Hãy đọc lại giải thích các câu sai, ôn từ vựng liên quan rồi thử lại.'}<small>Điểm Lesen/Hören được tính theo số checkpoint đúng × 3,33 và làm tròn; bài viết/nói là điểm tự đánh giá.</small></div>
          <div className="result-actions"><button className="outline-button" onClick={()=>{setResult(null);setTab('verlauf');}}>Xem lịch sử</button><button className="solid-button" onClick={()=>startSkill(skill,'practice')}><RotateCcw size={15}/> Luyện lại</button></div>
        </section>
      </div>
    );
  }

  const navItems: {id:MainTab;label:string;icon:any}[] = [
    {id:'uebersicht',label:'Tổng quan',icon:Target},
    {id:'lesen',label:'Lesen',icon:BookOpen},
    {id:'hoeren',label:'Hören',icon:Headphones},
    {id:'schreiben',label:'Schreiben',icon:PenLine},
    {id:'sprechen',label:'Sprechen',icon:Mic},
    {id:'wortschatz',label:'Từ vựng B1',icon:Languages},
    {id:'verlauf',label:'Lịch sử',icon:History}
  ];

  return (
    <main className="study-app">
      <aside className="study-sidebar">
        <Link href="/study" className="study-brand"><span className="study-brand-mark"><KittyFace className="study-brand-kitty"/></span><b>deutsch<span>b1</span></b><small>GOETHE EXAM PREP</small></Link>
        <div className="study-nav-label">HỌC VÀ ÔN THI</div>
        <nav>{navItems.map((n)=>{const Icon=n.icon;return <button key={n.id} onClick={()=>goTo(n.id)} className={tab===n.id?'active':''}><Icon size={17}/>{n.label}{n.id==='verlauf'&&saved.results.length>0&&<i>{saved.results.length}</i>}</button>;})}</nav>
        <div className="study-sidebar-bottom">
          <div className="local-save"><ShieldCheck size={16}/><div><b>Đã bật lưu tự động</b><small>Dữ liệu giữ trên thiết bị này</small></div></div>
          <Link href="/library"><Library size={16}/> Thư viện đề và nguồn audio <ArrowRight size={14}/></Link>
          <Link href="/study"><ArrowLeft size={16}/> Về tổng quan</Link>
        </div>
      </aside>
      <section className="study-workspace">
        <header className="study-topbar"><div><span>DeutschB1</span><ChevronRight size={14}/><b>{navItems.find(n=>n.id===tab)?.label}</b></div><div className="topbar-right"><span><CalendarDays size={15}/> {new Date().toLocaleDateString('vi-VN')}</span><span className="save-status"><CheckCircle2 size={15}/> {hydrated?'Đã lưu':'Đang tải dữ liệu'}</span></div></header>
        {notice && <button className="study-notice" onClick={()=>setNotice('')}>{notice}<XCircle size={15}/></button>}
        <div className="study-content">
          {tab==='uebersicht' && renderOverview()}
          {tab==='verlauf' && renderHistory()}
          {tab==='lesen' && (result?renderResult():renderChoiceExercise())}
          {tab==='hoeren' && (result?renderResult():renderChoiceExercise())}
          {tab==='schreiben' && (result?renderResult():renderWriting())}
          {tab==='sprechen' && (result?renderResult():renderSpeaking())}
          {tab==='wortschatz' && renderVocabulary()}
        </div>
      </section>
    </main>
  );
}
