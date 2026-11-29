import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { sendChat } from "../lib/chat.functions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DataWatch — Data-plan coach" },
      { name: "description", content: "Send your cellular usage and DataWatch forecasts your overage and tells you exactly what to change." },
      { property: "og:title", content: "DataWatch — Data-plan coach" },
      { property: "og:description", content: "Forecast your data overage and get ranked fixes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Msg = { role: "user" | "assistant"; content: string; image?: string };

const SUGGESTIONS = [
  "It's Oct 23 and I've used 18 of 20 GB. Spotify 4.3, YouTube 2.0, Instagram 0.7, RideNow+SnackDash+Hopp 9.8",
  "data running out agian?? help",
  "Can you just turn off RideNow data for me?",
];

function Index() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | undefined>();
  const fileRef = useRef<HTMLInputElement>(null);
  const send = useServerFn(sendChat);
  const chat = useMutation({
    mutationFn: (msgs: Msg[]) => send({ data: { messages: msgs } }),
    onSuccess: (r) =>
      setMessages((m) => [...m, { role: "assistant", content: r.error ?? r.reply }]),
  });

  const submit = (t: string) => {
    if ((!t.trim() && !image) || chat.isPending) return;
    const next: Msg[] = [...messages, { role: "user", content: t.trim(), ...(image ? { image } : {}) }];
    setMessages(next);
    setText("");
    setImage(undefined);
    chat.mutate(next);
  };

  const onFile = (f: File | undefined) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setImage(String(r.result));
    r.readAsDataURL(f);
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-6">
      <header className="mb-4">
        <h1 className="text-2xl font-bold text-primary">📶 DataWatch</h1>
        <p className="text-sm text-muted-foreground">
          Your data-plan coach. Send a screenshot of Settings › Cellular or type your numbers.
        </p>
      </header>

      <main className="flex-1 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Try one:</p>
            {SUGGESTIONS.map((s) => (
              <button key={s} onClick={() => submit(s)} className="block w-full rounded-lg border bg-card p-3 text-left text-sm hover:bg-accent">
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl bg-primary px-4 py-2 text-primary-foreground" : "max-w-[90%] rounded-2xl border bg-card px-4 py-3"}>
            {m.image && <img src={m.image} alt="Uploaded screenshot" className="mb-2 max-h-48 rounded" />}
            {m.role === "assistant" ? (
              <div className="prose prose-sm max-w-none text-sm [&_li]:ml-4 [&_ul]:list-disc [&_ol]:list-decimal [&_p]:my-1">
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            ) : (
              <p className="whitespace-pre-wrap text-sm">{m.content}</p>
            )}
          </div>
        ))}
        {chat.isPending && <p className="text-sm text-muted-foreground">DataWatch is crunching numbers…</p>}
      </main>

      <form
        className="sticky bottom-0 mt-4 flex gap-2 bg-background py-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit(text);
        }}
      >
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
        <button type="button" onClick={() => fileRef.current?.click()} className="rounded-md border px-3 text-sm" aria-label="Attach screenshot">
          {image ? "🖼️✓" : "📎"}
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="How's my data looking?"
          aria-label="Message"
          className="flex-1 rounded-md border bg-background px-3 py-2 text-sm"
        />
        <button type="submit" disabled={chat.isPending} className="rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50">
          Send
        </button>
      </form>
    </div>
  );
}
