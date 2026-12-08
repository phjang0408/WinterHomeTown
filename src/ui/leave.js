// '이동해서 나가기' 안내 (2026-12-08): 앉거나 탄 동안(벤치 · 그네 · 시소 · 오리 · 뺑뺑이 · 매달리기 등) 화면 가운데 조금 아래에 띄운다.
//   이동 입력이 들어오면 내리는 곳(player.js movePlayer: me.st !== 0 && me.onStand)과 같은 조건이라, 탈것마다 따로 넣지 않아도 된다.
//   이동은 WASD(방향키는 시점)라 PC는 'WASD로 나가기', 터치 화면은 조이스틱(왼쪽을 끌기)으로 적는다.
//   그네 게이지(#gauge, 아래 가운데)가 떠 있으면 짧은 화면에서 겹치지 않게 게이지 위로 올린다.
import { S } from '../core/state.js';
import { me } from '../entities/player.js';

let el = null, shown = false;
function make(){
  const st = document.createElement('style');
  st.textContent = '#leave{position:fixed;left:50%;top:62%;transform:translate(-50%,-50%);z-index:20;pointer-events:none;white-space:nowrap;' +
    'background:rgba(16,18,20,.6);color:#eceae4;border:1px solid rgba(255,255,255,.18);padding:6px 12px;font:600 14px var(--body, sans-serif);letter-spacing:.02em}' +
    '#leave kbd{margin-right:3px;padding:0 6px;border:1px solid rgba(255,255,255,.5);font:700 13px var(--display, sans-serif)}' +
    '#gauge:not([hidden]) ~ #leave{top:min(62%, calc(100% - 290px))}';
  document.head.appendChild(st);
  el = document.createElement('div'); el.id = 'leave'; el.hidden = true;
  el.innerHTML = matchMedia('(pointer:coarse)').matches ? '왼쪽을 끌어 나가기' : '<kbd>WASD</kbd>로 나가기';
  const g = document.getElementById('gauge'); if (g) g.after(el); else document.body.appendChild(el);   // 게이지 뒤에 둬야 위 ~ 규칙이 먹는다
}
export function updateLeave(){
  if (!el) make();
  const on = S.mode === 'walk' && me.st !== 0 && !!me.onStand;
  if (on !== shown) { shown = on; el.hidden = !on; }
}
