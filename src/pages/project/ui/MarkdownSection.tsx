'use client';
import { Project } from 'entities/project';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export const MarkdownSection = ({ data }: { data: Project }) => {
  return (
    <section className="prose prose-slate text-fg-secondary prose-headings:text-fg-secondary prose-strong:text-fg-secondary prose-headings:font-bold overflow-wrap-anywhere prose-a:text-white prose-blockquote:text-white prose-blockquote:border-white w-full max-w-none text-base/6 font-medium wrap-break-word sm:text-xl/8">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{data.body}</ReactMarkdown>
    </section>
  );
};
