/* 電腦預覽時，用滑鼠模擬手指操作平板：
   - 游標變成半透明圓點，按下時縮小變深（像手指按下去）
   - 按住拖曳＝滑動畫面（上下捲頁面；橫向可捲的區塊會左右滑），放開有慣性
   - 拖曳過就不算點擊；滾輪照常可用
   只在平板外框裡（?app）啟用；真的平板上不會載入這段。 */
(function () {
  if (!window.IN_FRAME) return;
  const root = document.documentElement;
  root.classList.add("touchsim");
  const f = document.createElement("div");
  f.id = "finger";
  document.addEventListener("DOMContentLoaded", () => document.body.appendChild(f));
  if (document.body) document.body.appendChild(f);

  let down = false, dragging = false, axis = null, sx = 0, sy = 0, lx = 0, ly = 0, lt = 0, vx = 0, vy = 0;
  let hTarget = null, suppressClick = false, raf = 0;
  const page = () => document.scrollingElement || root;

  function hScroller(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1) return el;
    }
    return null;
  }
  function vScroller(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
    }
    return page();
  }
  let vTarget = null;

  addEventListener("mousemove", e => {
    f.style.transform = "";
    f.style.left = e.clientX + "px"; f.style.top = e.clientY + "px";
    f.classList.add("on");
    if (!down) return;
    const dx = e.clientX - lx, dy = e.clientY - ly, now = performance.now(), dt = Math.max(1, now - lt);
    if (!dragging && Math.hypot(e.clientX - sx, e.clientY - sy) > 6) {
      dragging = true;
      axis = Math.abs(e.clientX - sx) > Math.abs(e.clientY - sy) && hTarget ? "x" : "y";
    }
    if (dragging) {
      if (axis === "x") { hTarget.scrollLeft -= dx; vx = dx / dt; vy = 0; }
      else { vTarget.scrollTop -= dy; vy = dy / dt; vx = 0; }
    }
    lx = e.clientX; ly = e.clientY; lt = now;
  });
  addEventListener("mousedown", e => {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf);
    down = true; dragging = false; axis = null;
    sx = lx = e.clientX; sy = ly = e.clientY; lt = performance.now(); vx = vy = 0;
    hTarget = hScroller(e.target); vTarget = vScroller(e.target);
    f.classList.add("down");
  });
  addEventListener("mouseup", () => {
    if (!down) return;
    down = false; f.classList.remove("down");
    if (!dragging) return;
    suppressClick = true; setTimeout(() => suppressClick = false, 0);
    if (performance.now() - lt > 80) return; // 停住才放開：沒有慣性
    const el = axis === "x" ? hTarget : vTarget;
    let v = (axis === "x" ? vx : vy) * 16;
    (function glide() {
      if (Math.abs(v) < .4) return;
      if (axis === "x") el.scrollLeft -= v; else el.scrollTop -= v;
      v *= .94; raf = requestAnimationFrame(glide);
    })();
  });
  addEventListener("click", e => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener("dragstart", e => e.preventDefault());
  document.addEventListener("mouseleave", () => { f.classList.remove("on"); down = false; f.classList.remove("down"); });
})();
