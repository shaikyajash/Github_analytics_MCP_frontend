import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import type { Components } from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  const components: Components = {
    code({ className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      const isInline = !match;
      
      return isInline ? (
        <code className={className} {...props}>
          {children}
        </code>
      ) : (
        <SyntaxHighlighter
          style={oneDark as any}
          language={match[1]}
          PreTag="div"
          className="rounded-lg"
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      );
    },
    table({ children }) {
      return (
        <div className="overflow-x-auto my-4">
          <table className="min-w-full border-collapse border border-gray-300 bg-white shadow-sm rounded-lg">
            {children}
          </table>
        </div>
      );
    },
    thead({ children }) {
      return (
        <thead className="bg-gray-50">
          {children}
        </thead>
      );
    },
    tbody({ children }) {
      return (
        <tbody className="divide-y divide-gray-200">
          {children}
        </tbody>
      );
    },
    th({ children }) {
      return (
        <th className="border border-gray-300 px-4 py-3 bg-gray-100 font-semibold text-left text-gray-900 text-sm">
          {children}
        </th>
      );
    },
    td({ children }) {
      return (
        <td className="border border-gray-300 px-4 py-3 text-gray-700 text-sm">
          {children}
        </td>
      );
    },
    tr({ children }) {
      return (
        <tr className="hover:bg-gray-50 transition-colors duration-150">
          {children}
        </tr>
      );
    },
    blockquote({ children }) {
      return (
        <blockquote className="border-l-4 border-primary-500 pl-4 italic text-gray-600 my-3">
          {children}
        </blockquote>
      );
    },
    a({ href, children }) {
      return (
        <a 
          href={href} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-700 underline"
        >
          {children}
        </a>
      );
    },
  };

  return (
    <div className={`markdown-content ${className}`}>
      <ReactMarkdown 
        components={components}
        remarkPlugins={[remarkGfm]}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
