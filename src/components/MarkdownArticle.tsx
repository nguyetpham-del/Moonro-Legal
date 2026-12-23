import type { ReactNode } from 'react';

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0B1628]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function MarkdownArticle({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);

  return (
    <div className="space-y-4 text-[15px] leading-[1.75] text-[#2D3748]">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="pt-2 text-lg font-semibold text-[#0B1628]">
              {trimmed.slice(4)}
            </h3>
          );
        }

        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={idx} className="font-editorial pt-4 text-2xl font-bold text-[#0B1628]">
              {trimmed.slice(3)}
            </h2>
          );
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={idx}
              className="rounded-md border border-[#9A7B3E]/35 bg-[#FAF9F6] px-5 py-4 text-[15px] italic text-[#13233B]"
            >
              {renderInline(trimmed.replace(/^>\s?/gm, ''))}
            </blockquote>
          );
        }

        const lines = trimmed.split('\n');
        if (lines.every((line) => line.trim().startsWith('- ') || line.trim().startsWith('* '))) {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-6 text-[#2D3748]">
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="whitespace-pre-line">
            {renderInline(trimmed)}
          </p>
        );
      })}
    </div>
  );
}
