import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";
import { SHORT, LONG, BY_DESCRIPTION } from "./lib/questions.ts";
import { findCredits, CREDITS_SHA } from "./lib/credits.ts";

const sdk = createZapierSdk();
const CHANNEL_ID = "UCT7nChgnqU1fMmSPyOFHS8Q";
const API = "https://www.googleapis.com/youtube/v3/commentThreads";

const InputSchema = z.object({
  id: z.string(),
  channelId: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
}).loose();

function findQuestion(title: string, description: string): string {
  const fromDescription = description.match(/【窓口からの質問】\s*(\S.*)/);
  if (fromDescription) return fromDescription[1].trim();
  const no = title.match(/No\.(\d{3,4})】/) ?? title.match(/お見積り課 (E\d+)】/);
  if (no) return SHORT[no[1]] ?? "";
  const longKey = Object.keys(LONG).find((k) => title.includes(k));
  if (longKey) return LONG[longKey];
  const descKey = Object.keys(BY_DESCRIPTION).find((k) => description.includes(k));
  return descKey ? (SHORT[BY_DESCRIPTION[descKey]] ?? "") : "";
}

// 日本語をそのまま送ると Zapier で「'snippet'」という失敗になる（2026-12-25 17:01）。\uXXXX に直して送る
function asciiJson(value: unknown): string {
  return JSON.stringify(value).replace(
    /[\u007f-\uffff]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

const workflow = defineDurable({
  name: "youtube-first-comment",
  inputSchema: InputSchema,
  run: async (ctx, rawInput) => {
    const video = InputSchema.parse(rawInput);
    if (video.channelId !== CHANNEL_ID) return { skipped: true, reason: "other-channel" };
    const question = findQuestion(video.title ?? "", video.description ?? "");
    // 説明欄に入りきらないロングだけ、質問の下に写真の元ページを足す
    const text = [question, findCredits(video.title ?? "")].filter(Boolean).join("\n\n");
    if (!text) return { skipped: true, reason: "no-question", title: video.title ?? "" };

    const existing = await ctx.step("read-video-comments", async () =>
      sdk.runAction({
        appKey: "YouTubeV4CLIAPI",
        actionType: "write",
        actionKey: "_zap_raw_request",
        connection: "youtube_channel",
        inputs: {
          fail_on_errors: true,
          method: "GET",
          url: API,
          querystring: { part: "snippet", videoId: video.id, maxResults: "100" },
        },
      }),
    );
    const items = (existing.data[0] as any)?.response?.data?.items;
    if (!Array.isArray(items)) throw new Error("コメント一覧を読めなかったので、書かずに止めました");
    const mine = items.some(
      (t: any) => t?.snippet?.topLevelComment?.snippet?.authorChannelId?.value === CHANNEL_ID,
    );
    if (mine) return { skipped: true, reason: "already-commented", text, creditsSha: CREDITS_SHA };

    await ctx.step({
      name: "post-first-comment",
      maxAttempts: 1,
      run: async () =>
        sdk.runAction({
          appKey: "YouTubeV4CLIAPI",
          actionType: "write",
          actionKey: "_zap_raw_request",
          connection: "youtube_channel",
          inputs: {
            fail_on_errors: true,
            method: "POST",
            url: API,
            querystring: { part: "snippet" },
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: asciiJson({
              snippet: { videoId: video.id, topLevelComment: { snippet: { textOriginal: text } } },
            }),
          },
        }),
    });
    return { posted: true, videoId: video.id, text };
  },
});

export default workflow;
