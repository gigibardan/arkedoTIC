import React from 'react';

const INLINE_TOKEN_RE = /(`[^`\n]+`|\*\*[^*\n]+\*\*)/g;

/**
 * Safely renders inline markdown tokens (`code` and **bold**) as React elements
 * without using dangerouslySetInnerHTML.
 */
export function renderInlineText(text: string): React.ReactNode {
  if (!text || (!text.includes('`') && !text.includes('**'))) {
    return text;
  }

  const parts = text.split(INLINE_TOKEN_RE);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-slate-800/90 border border-cyan-500/25 text-cyan-200 break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Strips inline `code` backticks and **bold** markers for plain-text metadata or attributes.
 */
export function stripInlineMarkdown(text: string): string {
  if (!text) return text;
  return text
    .replace(/`([^`\n]+)`/g, '$1')
    .replace(/\*\*([^*\n]+)\*\*/g, '$1');
}
