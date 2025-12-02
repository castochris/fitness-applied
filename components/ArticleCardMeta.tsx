type Ref = { title: string; url: string };
export function ArticleCardMeta(props: {
  title: string; author: string; publishedAt: string; updatedAt?: string;
  claims: string[]; references: Ref[]; version: string;
}) {
  const d = (s?: string) => s ? new Date(s).toLocaleDateString() : null;
  return (
    <header className="mb-8 border-b pb-6">
      <h1 className="text-3xl font-bold">{props.title}</h1>
      <p className="text-sm text-gray-600">
        By {props.author} • Published {d(props.publishedAt)} {props.updatedAt ? `• Updated ${d(props.updatedAt)}` : ''} • {props.version}
      </p>
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Key claims</h4>
        <ul className="list-disc pl-5">
          {props.claims.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>
      <div className="mt-4">
        <h4 className="font-semibold mb-2">References</h4>
        <ul className="list-disc pl-5">
          {props.references.map((r, i) => <li key={i}><a href={r.url}>{r.title}</a></li>)}
        </ul>
      </div>
    </header>
  );
}
