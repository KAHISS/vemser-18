type CodeBlockProps = {
  codigo: string;
  arquivo?: string;
};

export default function CodeBlock({ codigo, arquivo }: CodeBlockProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-blue-200 bg-white">
      {arquivo && (
        <figcaption className="border-b border-blue-200 bg-blue-100 px-4 py-2 font-mono text-xs text-slate-600">
          {arquivo}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-6 text-blue-900">
        <code>{codigo.trim()}</code>
      </pre>
    </figure>
  );
}
