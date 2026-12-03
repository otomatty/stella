import ReactMarkdown, { type Components } from "react-markdown";
import { cn } from "@/lib/utils";

const components: Components = {
  ul: ({ children }) => <ul className="list-disc space-y-0.5 pl-5">{children}</ul>,
  ol: ({ children, start }) => (
    <ol start={start} className="list-decimal space-y-0.5 pl-5">
      {children}
    </ol>
  ),
  code: ({ children }) => (
    <code className="rounded-[3px] bg-muted px-[5px] py-px font-mono text-[0.9em]">{children}</code>
  ),
};

export function ExplanationMarkdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <ReactMarkdown
        allowedElements={["p", "ul", "ol", "li", "code", "strong", "em"]}
        unwrapDisallowed
        components={components}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
