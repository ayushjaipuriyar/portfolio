'use client';

import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import 'highlight.js/styles/github-dark.css';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`prose prose-slate dark:prose-invert max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight, rehypeRaw]}
        components={{
          a: ({ node, ...props }) => (
            <a
              {...props}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            />
          ),
          img: ({ node, ...props }) => (
            // biome-ignore lint/a11y/useAltText: alt text comes from the markdown source via props
            <img {...props} className="rounded-lg shadow-md" loading="lazy" />
          ),
          code: ({ node, inline, className, children, ...props }: any) =>
            inline ? (
              <code {...props} className="rounded bg-muted px-1 py-0.5 text-sm">
                {children}
              </code>
            ) : (
              <code {...props} className={className}>
                {children}
              </code>
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
