// チャンネル素材と動画で共有する色とキャラクター
const P='#f3ead2',K='#17130f',R='#d7261e',G='#2f6f62',O='#ff8a1f',Y='#ffc94a';
// 係の者: ヘッドセットをつけた一つ目のブラックホール
const clerk=(look=0,open=false)=>`<ellipse rx="292" ry="74" fill="none" stroke="${O}" stroke-width="46" transform="rotate(-14)"/>
<circle r="190" fill="${K}"/><circle r="190" fill="none" stroke="${Y}" stroke-width="10"/>
<g transform="rotate(-14)"><path d="M-292 0A292 74 0 0 0 292 0" fill="none" stroke="${O}" stroke-width="46"/><path d="M-292 0A292 74 0 0 0 292 0" fill="none" stroke="${Y}" stroke-width="14"/></g>
<ellipse cy="-52" rx="98" ry="74" fill="#fff"/><circle cx="${look}" cy="-40" r="42" fill="${G}"/><circle cx="${look}" cy="-40" r="21" fill="${K}"/><circle cx="${look+13}" cy="-54" r="9" fill="#fff"/>
<path d="M-104 -58A104 82 0 0 1 104 -58Z" fill="${K}"/><path d="M-100 -58H100" stroke="${Y}" stroke-width="9" stroke-linecap="round"/>
<path d="M-196 -40A205 205 0 0 1 196 -40" fill="none" stroke="${P}" stroke-width="24"/><rect x="-232" y="-66" width="62" height="112" rx="28" fill="${R}" stroke="${K}" stroke-width="9"/><rect x="170" y="-66" width="62" height="112" rx="28" fill="${R}" stroke="${K}" stroke-width="9"/>
<path d="M-200 44Q-190 128 -62 128" fill="none" stroke="${P}" stroke-width="14"/><rect x="-74" y="110" width="52" height="34" rx="17" fill="${R}"/>
${open?`<ellipse cx="16" cy="134" rx="30" ry="22" fill="${R}" stroke="${P}" stroke-width="9"/>`:`<path d="M-14 132h60" stroke="${P}" stroke-width="10" stroke-linecap="round"/>`}
<path d="M-24 186h48l-12 34 32 92-44 42-44-42 32-92z" fill="${R}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`;
