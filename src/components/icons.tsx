export function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m9 5 11 7-11 7V5Z" fill="currentColor" />
    </svg>
  );
}

export function CollectionIcon({ category, className = "" }: { category: string; className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.5">
      {category === "youtube" ? (
        <><rect x="3" y="6" width="26" height="20" rx="5" /><path d="m13 11 8 5-8 5V11Z" strokeLinejoin="round" /></>
      ) : category === "esports" ? (
        <><path d="M11 8h10c4 0 6 3 7 8l1 5c1 5-3 7-6 3l-3-3h-8l-3 3c-3 4-7 2-6-3l1-5c1-5 3-8 7-8Z" /><path d="M8 15h6m-3-3v6" strokeLinecap="round" /><circle cx="22" cy="13" r="1" fill="currentColor" stroke="none" /><circle cx="25" cy="17" r="1" fill="currentColor" stroke="none" /></>
      ) : (
        <><ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(-40 16 16)" /><ellipse cx="16" cy="16" rx="14" ry="6" transform="rotate(40 16 16)" /><circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" /></>
      )}
    </svg>
  );
}
