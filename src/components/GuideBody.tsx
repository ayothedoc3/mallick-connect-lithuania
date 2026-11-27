import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const SITE = "https://mallickassistservice.com";

/** Renders a guide's Markdown. HTML inside the Markdown is ignored. */
export function GuideBody({ body }: { body: string }) {
  return (
    <div className="text-[16px] leading-relaxed text-foreground/90 [&_a]:font-semibold [&_a]:text-primary-bright [&_a]:underline [&_blockquote]:mt-5 [&_blockquote]:rounded-2xl [&_blockquote]:bg-secondary/70 [&_blockquote]:p-4 [&_blockquote]:not-italic [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-primary [&_h3]:mt-7 [&_h3]:font-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-primary [&_li]:mt-1.5 [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_strong]:text-foreground [&_table]:mt-5 [&_table]:w-full [&_table]:text-sm [&_td]:border-b [&_td]:border-border [&_td]:py-2 [&_td]:pr-3 [&_th]:border-b-2 [&_th]:border-border [&_th]:py-2 [&_th]:pr-3 [&_th]:text-left [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
      <Markdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          // Our own pages open in the same tab; other sites in a new one.
          a: ({ href = "", children }) => {
            const internal = href.startsWith("/") || href.startsWith(SITE);
            return internal ? (
              <a href={href.replace(SITE, "")}>{children}</a>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          // Guides have one title (h1) on the page, so headings in the text start at h2.
          h1: ({ children }) => <h2>{children}</h2>,
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {body}
      </Markdown>
    </div>
  );
}
