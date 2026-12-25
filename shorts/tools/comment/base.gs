/**
 * 物理法則お客様相談室：動画が公開されたら、チャンネル本人の「最初のコメント」を1つ書く。
 * 使い方：左の「サービス ＋」で YouTube Data API v3 を追加 → 上の一覧で関数を選んで「実行」
 *   kakunin … 見るだけ。チャンネル名と、これから書くコメントを表示する（何も書かない）
 *   hajimeru … 1時間ごとの自動コメントを始める
 *   tomeru … 自動コメントを止める
 * していること：自分の公開動画を読む／コメントを1つ書く。それ以外（動画やコメントの変更・削除）はしない。
 */
const CHANNEL_NAME = '物理法則お客様相談室';
const MAX_PER_RUN = 3;      // 1回（1時間）に書く数の上限
const QUESTIONS = {
/*QUESTIONS*/
};
// 番号のない動画（ロング）は、題名に入っている言葉で見分ける
const LONG_QUESTIONS = {
  '月をもっと近づけてもらったら': '月、どこまで近づけたいですか？　①いまのまま　②半分　③手がとどくまで',
/*LONG*/
};

function kakunin() { run_(false); }
function hajimeru() {
  tomeru();
  myChannel_();   // 別のチャンネルなら、ここで止まる
  ScriptApp.newTrigger('jidou').timeBased().everyHours(1).create();
  console.log('自動コメントを始めました。1時間ごとに確認します。');
  jidou();
}
function tomeru() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'jidou').forEach(t => ScriptApp.deleteTrigger(t));
  console.log('自動コメントは止まっています。');
}
function jidou() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try { run_(true); } finally { lock.releaseLock(); }
}

function myChannel_() {
  const items = YouTube.Channels.list('snippet,contentDetails', { mine: true }).items || [];
  const names = items.map(c => c.snippet.title).join('、') || 'なし';
  const me = items.find(c => c.snippet.title.indexOf(CHANNEL_NAME) >= 0);
  if (!me) throw new Error('チャンネルがちがうので止めました。いま選ばれているチャンネル：' + names);
  return me;
}
function question_(v) {
  const d = (v.snippet.description || '').match(/【窓口からの質問】\s*(\S.*)/);   // 新しい回は、説明欄の質問をそのまま使う
  if (d) return d[1].trim();
  const t = v.snippet.title, m = t.match(/No\.(\d{3,4})】/) || t.match(/お見積り課 (E\d+)】/);
  if (m) return QUESTIONS[m[1]] || '';
  const k = Object.keys(LONG_QUESTIONS).find(k => t.indexOf(k) >= 0);
  return k ? LONG_QUESTIONS[k] : '';
}
function run_(write) {
  const me = myChannel_(), props = PropertiesService.getScriptProperties();
  console.log('チャンネル：' + me.snippet.title);
  const list = YouTube.PlaylistItems.list('contentDetails', { playlistId: me.contentDetails.relatedPlaylists.uploads, maxResults: 50 }).items || [];
  const ids = list.map(i => i.contentDetails.videoId).filter(id => !props.getProperty(id));
  if (!ids.length) { console.log('新しい動画はありません。'); return; }
  const videos = (YouTube.Videos.list('snippet,status', { id: ids.join(',') }).items || []).filter(v => v.status.privacyStatus === 'public');
  let n = 0;
  for (const v of videos) {
    const q = question_(v);
    if (!q) { console.log('質問が未登録なので書きません：' + v.snippet.title); continue; }
    if (write && n >= MAX_PER_RUN) { console.log('のこりは次の1時間で書きます。'); break; }
    try {
      const th = YouTube.CommentThreads.list('snippet', { videoId: v.id, maxResults: 100 }).items || [];
      const mine = th.some(x => { const a = x.snippet.topLevelComment.snippet.authorChannelId; return a && a.value === me.id; });
      if (mine) { if (write) props.setProperty(v.id, 'もうある'); console.log('もうコメントがあります：' + v.snippet.title); continue; }
      if (write) {
        YouTube.CommentThreads.insert({ snippet: { videoId: v.id, topLevelComment: { snippet: { textOriginal: q } } } }, 'snippet');
        props.setProperty(v.id, '書いた');
      }
      n++;
      console.log((write ? '書きました：' : 'これから書く：') + v.snippet.title + '\n　→ ' + q);
    } catch (e) { console.log('書けませんでした：' + v.snippet.title + '\n　' + e.message); }
  }
  console.log(write ? n + '本に書きました。' : '確認だけです。何も書いていません（' + n + '本が対象）。');
}
