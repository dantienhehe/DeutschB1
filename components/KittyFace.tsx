type KittyFaceProps = { className?: string };

export default function KittyFace({ className = "" }: KittyFaceProps) {
  return (
    <svg className={className} viewBox="0 0 100 88" role="img" aria-label="Pink bow kitty mascot" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 30 10 9c-2-6 2-9 7-4l17 19c11-5 21-5 32 0L83 5c5-5 9-2 7 4l-8 21c7 8 10 17 8 29-3 18-18 25-40 25S13 77 10 59c-2-12 1-21 8-29Z" fill="#fffdfd" stroke="#b96587" strokeWidth="2.4" strokeLinejoin="round"/>
      <path d="m18 14 11 12-6 4Z" fill="#f8bfd3"/>
      <path d="m82 14-11 12 6 4Z" fill="#f8bfd3"/>
      <path d="M30 47c0-3 2-5 4-5s4 2 4 5-2 5-4 5-4-2-4-5Zm32 0c0-3 2-5 4-5s4 2 4 5-2 5-4 5-4-2-4-5Z" fill="#55414b"/>
      <path d="M47 54c2-2 4-2 6 0l-3 4Z" fill="#e8a94d"/>
      <path d="M50 58c-2 4-6 4-8 1m8-1c2 4 6 4 8 1" fill="none" stroke="#b96587" strokeWidth="1.7" strokeLinecap="round"/>
      <path d="M28 57 14 54m15 8-13 2m56-7 14-3m-15 8 13 2" fill="none" stroke="#b96587" strokeWidth="1.4" strokeLinecap="round"/>
      <ellipse cx="24" cy="59" rx="6" ry="3.5" fill="#f7c2d6" opacity=".85"/>
      <ellipse cx="76" cy="59" rx="6" ry="3.5" fill="#f7c2d6" opacity=".85"/>
      <path d="M70 8c-4-5-13-4-15 2-2 6 6 11 15 14 9-3 17-8 15-14-2-6-11-7-15-2Z" fill="#ed78a3" stroke="#b96587" strokeWidth="1.6"/>
      <path d="M70 8c-1 5-1 10 0 16" stroke="#b96587" strokeWidth="1.4" fill="none"/>
      <circle cx="70" cy="17" r="3" fill="#ffe8a7"/>
    </svg>
  );
}
