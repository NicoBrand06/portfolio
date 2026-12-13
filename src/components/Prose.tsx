import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders a case study. Blockquotes are used only for "to fill in" notes,
// so they're styled as an obvious amber callout.
export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="prose-case">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
              {children}
            </a>
          ),
          blockquote: ({ children }) => (
            <aside className="my-6 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-5 py-4 text-[15px] text-amber-900 dark:text-amber-200 [&_p]:my-0">
              {children}
            </aside>
          ),
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-2xl border border-line">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
