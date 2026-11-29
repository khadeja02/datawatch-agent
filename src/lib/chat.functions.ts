import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { generateResponse } from "@lovable.dev/ai-gateway";
import { DATAWATCH_SYSTEM_PROMPT } from "./datawatch-prompt";

const msgSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().max(8000),
  image: z.string().max(8_000_000).optional(),
});

export const sendChat = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ messages: z.array(msgSchema).min(1).max(40) }).parse(d))
  .handler(async ({ data }) => {
    const today = new Date().toISOString().slice(0, 10);
    const input = data.messages.map((m) =>
      m.role === "assistant"
        ? { role: "assistant" as const, content: m.content }
        : {
            role: "user" as const,
            content: [
              { type: "input_text" as const, text: m.content || "(screenshot attached)" },
              ...(m.image ? [{ type: "input_image" as const, image_url: m.image, detail: "auto" as const }] : []),
            ],
          },
    );
    try {
      const res = await generateResponse({
        model: "openai/gpt-6-astra",
        instructions: `${DATAWATCH_SYSTEM_PROMPT}\n\nToday's date (use if Tyler gives none): ${today}.`,
        input,
      });
      let text = "";
      for (const item of res.output ?? []) {
        if (item.type === "message") {
          for (const c of item.content) if (c.type === "output_text") text += c.text;
        }
      }
      return { reply: text || "Sorry, I didn't catch that. Try again?" };
    } catch (e) {
      console.error(e);
      return { reply: "", error: "DataWatch is having trouble right now. Please try again." };
    }
  });
