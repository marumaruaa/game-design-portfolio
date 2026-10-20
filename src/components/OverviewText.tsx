// 문장 구분을 유지하고 공통 본문 크기로 표시합니다.
export function OverviewText({ text }: { text: string }) {
  return <p className="prose overview-text">{text.split('\n').map((line, index) => <span key={index}>{line}</span>)}</p>;
}

