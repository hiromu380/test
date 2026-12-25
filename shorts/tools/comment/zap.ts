import { defineDurable } from "@zapier/zapier-durable";
import { createZapierSdk } from "@zapier/zapier-sdk";
import { z } from "zod";

const sdk = createZapierSdk();
const CHANNEL_ID = "UCT7nChgnqU1fMmSPyOFHS8Q";
const API = "https://www.googleapis.com/youtube/v3/commentThreads";

// 回の番号 → 最初のコメント。No.043・E04 からは説明欄の【窓口からの質問】を使う
const SHORT: Record<string, string> = /*SHORT*/{};
// ロング：題名に入っている言葉 → 最初のコメント
const LONG: Record<string, string> = /*LONG*/{};
// 題名が日付のまま公開されたとき用：説明欄の言葉 → 回の番号
const BY_DESCRIPTION: Record<string, string> = {
  "本日の苦情：「空を飛べない。羽つけて」": "019",
  "本日の苦情：「地球が丸くて遠くが見えない」": "032",
  "本日のご注文：「雲に乗りたい」": "E02",
};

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
    const text = findQuestion(video.title ?? "", video.description ?? "");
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
    if (mine) return { skipped: true, reason: "already-commented", text };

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
