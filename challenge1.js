/*****************
 * QUICK CONFIG
 *****************/
const NAME = "Huỳnh Minh Tâm";
const SCHOOL = "Sinh viên năm 2 • Swinburne";
const HASHTAGS =
  "#TeamGoogle #GoogleStudentAmbassador #DaiSuSinhVienGoogle #TeamGeminiVietnam";

/*****************
 * DATA
 *****************/
const weeks = [
  {
    id: "w1",
    label: "WEEK 1",
    title: "Reset Mood",
    color: "var(--c3)",
    nodeLabel: "After Tết",
    nodeIcon: iconFlag(),
    nodePos: { x: "9%", y: "83%" },
    sub: "Reset lại nhịp — bắt đầu bằng việc nhỏ nhất.",
    tasks: [
      { t: "Dọn góc học tập 10 phút", d: "Không gian sạch → đầu óc nhẹ." },
      {
        t: "Chọn 1 mục tiêu nhỏ nhất",
        d: "Chỉ cần bắt đầu, chưa cần hoàn hảo.",
      },
      { t: "Viết 3 dòng: vì sao mình muốn glow-up", d: "Tạo động lực bền." },
    ],
  },
  {
    id: "w2",
    label: "WEEK 2",
    title: "Build Habit",
    color: "var(--c1)",
    nodeLabel: "Đảo Kỷ Luật",
    nodeIcon: iconIsland(),
    nodePos: { x: "40%", y: "72%" },
    sub: "Đánh boss Trì hoãn bằng Pomodoro + task nhỏ.",
    tasks: [
      { t: "Pomodoro 25’ x 5 ngày", d: "Mỗi ngày 1 phiên thôi cũng được." },
      { t: "Chia 1 việc lớn thành 3 bước nhỏ", d: "Gemini giúp breakdown." },
      { t: "Tự thưởng nhỏ sau khi xong", d: "Brain thích reward." },
    ],
  },
  {
    id: "w3",
    label: "WEEK 3",
    title: "Show Up",
    color: "var(--c4)",
    nodeLabel: "Rừng Deadline",
    nodeIcon: iconForest(),
    nodePos: { x: "63%", y: "56%" },
    sub: "Đánh boss Deadline bằng time block và chốt ưu tiên",
    tasks: [
      {
        t: "Phân loại nhiệm vụ theo mức độ ưu tiên",
        d: "Tập trung giải quyết các hạng mục quan trọng nhất vào đầu ngày.",
      },
      {
        t: "Phân chia mục tiêu lớn thành từng phần nhỏ",
        d: "Hoàn thành từng bước để kiểm soát tốt tiến độ tổng thể.",
      },
      {
        t: "Thiết lập thời điểm hoàn tất sớm hơn thực tế",
        d: "Tạo khoảng cách an toàn trước khi đến thời hạn nộp cuối cùng.",
      },
    ],
  },
  {
    id: "w4",
    label: "WEEK 4",
    title: "Glow Up",
    color: "var(--c2)",
    nodeLabel: "Hang Tự Tin → GSA Glow-up",
    nodeIcon: iconTrophy(),
    nodePos: { x: "93%", y: "26%" },
    sub: "Đánh boss Tự ti: Công khai thành quả và tiếp nhận đóng góp.",
    tasks: [
      {
        t: "Công bố bài viết tổng kết quá trình rèn luyện",
        d: "Ghi lại những thay đổi tích cực và các bài học kinh nghiệm.",
      },
      {
        t: "Gửi thông điệp tới ba người để xin ý kiến đánh giá",
        d: "Tiếp nhận nhận xét giúp bản thân trở nên tự tin hơn.",
      },
      {
        t: "Soạn thảo năm dòng tổng kết và kế hoạch tiếp theo",
        d: "Giữ vững quyết tâm cho những dự định tương lai.",
      },
    ],
  },
];

/*****************
 * STATE (localStorage)
 *****************/
const Store = {
  key: "gsa_map_split_v1",
  load() {
    try {
      return JSON.parse(localStorage.getItem(this.key) || "{}");
    } catch (e) {
      return {};
    }
  },
  save(s) {
    localStorage.setItem(this.key, JSON.stringify(s));
  },
};

const state = {
  doneWeeks: {},
  doneTasks: {},
  activeWeek: null,
  ...Store.load(),
};

/*****************
 * DOM
 *****************/
const nodesEl = document.getElementById("nodes");
const weeksEl = document.getElementById("weeks");

const panelTitle = document.getElementById("panelTitle");
const panelDesc = document.getElementById("panelDesc");
const weekTitle = document.getElementById("weekTitle");
const weekSub = document.getElementById("weekSub");
const weekBadge = document.getElementById("weekBadge");
const taskList = document.getElementById("taskList");

const barFill = document.getElementById("barFill");
const barText = document.getElementById("barText");

const trailProg = document.getElementById("trailProg");
let trailLen = 1000;

const toast = document.getElementById("toast");

const goMapBtn = document.getElementById("goMapBtn");
const playAllBtn = document.getElementById("playAllBtn");
const copyCaptionBtn = document.getElementById("copyCaptionBtn");
const resetBtn = document.getElementById("resetBtn");

const markWeekDoneBtn = document.getElementById("markWeekDoneBtn");
const copyPromptBtn = document.getElementById("copyPromptBtn");

/*****************
 * WELCOME GATE
 *****************/
const welcome = document.getElementById("welcome");
const readyBtn = document.getElementById("readyBtn");
const peekBtn = document.getElementById("peekBtn");

function closeWelcome({ jumpToQuest = true } = {}) {
  if (!welcome) return;
  welcome.classList.add("hide");
  localStorage.setItem("gsa_welcome_done_v1", "1");

  // nhẹ nhàng spark + confetti
  setTimeout(() => {
    try {
      confettiWin?.();
    } catch {}
  }, 120);

  if (jumpToQuest) {
    setTimeout(() => {
      document
        .getElementById("intro")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 160);
  }
}

// show welcome only first time (or when you want always show, comment this if)
(function initWelcome() {
  if (!welcome) return;

  // cập nhật stats (nếu mảng weeks có sẵn)
  try {
    const wStatWeeks = document.getElementById("wStatWeeks");
    const wStatTasks = document.getElementById("wStatTasks");
    if (wStatWeeks) wStatWeeks.textContent = String(weeks.length);
    if (wStatTasks) wStatTasks.textContent = String(totalTasks());
  } catch {}
  // luôn hiện welcome mỗi lần load
  welcome.classList.remove("hide");

  readyBtn?.addEventListener("click", () =>
    closeWelcome({ jumpToQuest: false }),
  );

  peekBtn?.addEventListener("click", () => {
    closeWelcome({ jumpToQuest: true });
    setTimeout(() => {
      document
        .getElementById("quest")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);
  });
})();
/*****************
 * Effects
 *****************/
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 1400);
}
async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t);
    showToast("Copied ✨");
  } catch (e) {
    showToast("Không copy được — copy thủ công nha 😅");
  }
}
function sparkAt(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("div");
    s.className = "spark";
    s.style.left = x + "px";
    s.style.top = y + "px";
    const a = Math.random() * Math.PI * 2;
    const r = 40 + Math.random() * 55;
    s.style.setProperty("--dx", Math.cos(a) * r + "px");
    s.style.setProperty("--dy", Math.sin(a) * r + "px");
    if (color) {
      s.style.background = `radial-gradient(circle at 30% 30%, rgba(255,255,255,.95), ${color})`;
      s.style.boxShadow = `0 0 22px ${color}`;
    }
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}
function confettiWin() {
  if (typeof confetti !== "function") return;
  confetti({ particleCount: 140, spread: 80, origin: { y: 0.75 } });
}

/*****************
 * Progress
 *****************/
function totalTasks() {
  return weeks.reduce((acc, w) => acc + w.tasks.length, 0);
}
function doneTasksCount() {
  let c = 0;
  for (const w of weeks) {
    for (let i = 0; i < w.tasks.length; i++) {
      if (state.doneTasks[`${w.id}:${i}`]) c++;
    }
  }
  return c;
}
function updateProgressUI() {
  const done = doneTasksCount();
  const total = totalTasks();
  const pct = total ? Math.round((done / total) * 100) : 0;
  barFill.style.width = pct + "%";
  barText.textContent = pct + "%";
}

/*****************
 * Path progress (0..1 by week index)
 *****************/
function setPathProgress(p) {
  trailProg.style.strokeDasharray = trailLen;
  trailProg.style.strokeDashoffset = trailLen * (1 - p);
}

/*****************
 * Render
 *****************/
function renderNodes() {
  nodesEl.innerHTML = "";
  weeks.forEach((w) => {
    const btn = document.createElement("button");
    btn.className = "node";
    btn.style.setProperty("--x", w.nodePos.x);
    btn.style.setProperty("--y", w.nodePos.y);
    btn.type = "button";
    btn.setAttribute("aria-label", w.nodeLabel);
    btn.innerHTML = `
      <div class="icon" aria-hidden="true">${w.nodeIcon}</div>
      <div class="label">${w.nodeLabel}</div>
    `;

    if (state.activeWeek === w.id) btn.classList.add("active");
    if (state.doneWeeks[w.id]) btn.classList.add("done");

    btn.addEventListener("click", (e) => {
      sparkAt(e.clientX, e.clientY, "rgba(124,58,237,.22)");
      showWeek(w.id, { fromNode: true });
      scrollToQuestIfNeeded();
    });

    nodesEl.appendChild(btn);
  });
}

function renderWeekPills() {
  weeksEl.innerHTML = "";
  weeks.forEach((w) => {
    const pill = document.createElement("button");
    pill.className = "week";
    pill.style.setProperty("--w", w.color);
    pill.type = "button";
    pill.setAttribute("aria-label", `Play from ${w.label}`);
    pill.innerHTML = `
      <span class="dot"></span>
      <div>
        <b>${w.label}</b>
        <span>${w.title}</span>
      </div>
    `;
    if (state.activeWeek === w.id) pill.classList.add("active");

    pill.addEventListener("click", (e) => {
      sparkAt(e.clientX, e.clientY, "rgba(96,165,250,.18)");
      playFrom(w.id);
    });

    weeksEl.appendChild(pill);
  });
}

function showWeek(id, opts = {}) {
  const w = weeks.find((x) => x.id === id);
  if (!w) return;

  state.activeWeek = id;
  Store.save(state);

  panelTitle.textContent = `Now Playing • ${w.label} (${w.title})`;
  panelDesc.textContent = w.sub;
  weekTitle.textContent = `${w.label} • ${w.title}`;
  weekSub.textContent = w.sub;

  const done = !!state.doneWeeks[w.id];
  weekBadge.textContent = done ? "DONE" : "IN PROGRESS";
  weekBadge.style.background = done
    ? "rgba(34,197,94,.18)"
    : "rgba(255,255,255,.06)";
  weekBadge.style.borderColor = done
    ? "rgba(34,197,94,.35)"
    : "rgba(255,255,255,.10)";

  taskList.innerHTML = "";
  w.tasks.forEach((t, i) => {
    const row = document.createElement("label");
    row.className = "task";
    const key = `${w.id}:${i}`;
    const checked = !!state.doneTasks[key];

    row.innerHTML = `
      <input type="checkbox" ${checked ? "checked" : ""} aria-label="done"/>
      <div>
        <b>${t.t}</b>
        <span>${t.d}</span>
      </div>
    `;

    const cb = row.querySelector("input");
    cb.addEventListener("change", () => {
      state.doneTasks[key] = cb.checked;
      Store.save(state);
      updateProgressUI();
      if (cb.checked) showToast("Task done ✅");
    });

    taskList.appendChild(row);
  });

  const idx = weeks.findIndex((x) => x.id === id);
  const p = idx / (weeks.length - 1);
  setPathProgress(p);

  renderNodes();
  renderWeekPills();

  if (opts.fromNode) showToast("Opened from map ✨");
}

/*****************
 * Autoplay
 *****************/
let autoTimer = null;
let isAuto = false;

function stopAuto() {
  isAuto = false;
  if (autoTimer) clearTimeout(autoTimer);
  autoTimer = null;
  showToast("Stopped ⏸️");
}

function playFrom(startId) {
  stopAuto();
  isAuto = true;

  const startIndex = weeks.findIndex((w) => w.id === startId);
  if (startIndex < 0) return;

  showToast(`Autoplay from ${weeks[startIndex].label} ▶️`);
  const seq = weeks.slice(startIndex);

  let i = 0;
  const step = () => {
    if (!isAuto) return;

    const w = seq[i];
    showWeek(w.id);

    const wrap = document.getElementById("mapWrap").getBoundingClientRect();
    sparkAt(
      wrap.left + wrap.width * 0.5,
      wrap.top + wrap.height * 0.68,
      "rgba(251,113,133,.14)",
    );

    i++;
    if (i < seq.length) {
      autoTimer = setTimeout(step, 1200);
    } else {
      isAuto = false;
      showToast("Sequence finished ✅");
      confettiWin();
    }
  };
  step();
}

/*****************
 * Buttons
 *****************/
function scrollToQuestIfNeeded() {
  const quest = document.getElementById("quest");
  if (!quest) return;
  // only scroll on smaller screens if user is on intro
  // but safe to keep minimal: do nothing
}

goMapBtn?.addEventListener("click", () => {
  document
    .getElementById("quest")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(
    () =>
      sparkAt(
        window.innerWidth / 2,
        window.innerHeight * 0.72,
        "rgba(124,58,237,.16)",
      ),
    250,
  );
});

playAllBtn?.addEventListener("click", () => {
  document
    .getElementById("quest")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
  setTimeout(() => playFrom(weeks[0].id), 450);
});

copyCaptionBtn?.addEventListener("click", () => {
  const caption = `Mission 3: New Year Resolution ✨
Mình là ${NAME} (${SCHOOL}).
Mình biến mục tiêu thành Treasure Map (After Tết → GSA Glow-up).
Mỗi week mình có 3 việc thật để vượt boss (trì hoãn / deadline / tự ti).
Progress: ${barText.textContent}.
${HASHTAGS}`;
  copyText(caption);
});

resetBtn?.addEventListener("click", () => {
  if (!confirm("Reset toàn bộ tick tasks & week?")) return;
  state.doneWeeks = {};
  state.doneTasks = {};
  state.activeWeek = null;
  Store.save(state);

  updateProgressUI();
  renderNodes();
  renderWeekPills();

  panelTitle.textContent = "Chọn 1 WEEK để bắt đầu ✨";
  panelDesc.textContent =
    "Web sẽ autoplay highlight các week tiếp theo và hiển thị việc bạn cần làm cho từng week.";
  weekTitle.textContent = "—";
  weekSub.textContent = "—";
  weekBadge.textContent = "READY";
  taskList.innerHTML = "";

  setPathProgress(0);
  showToast("Reset xong ✅");
});

markWeekDoneBtn?.addEventListener("click", () => {
  if (!state.activeWeek) {
    showToast("Chọn 1 week trước đã 😄");
    return;
  }
  state.doneWeeks[state.activeWeek] = true;
  Store.save(state);
  renderNodes();
  renderWeekPills();
  showToast("Week marked DONE ✅");
  confettiWin();
});

copyPromptBtn?.addEventListener("click", () => {
  if (!state.activeWeek) {
    showToast("Chọn 1 week trước đã 😄");
    return;
  }
  const w = weeks.find((x) => x.id === state.activeWeek);
  const prompt = `Bạn là Gemini, hãy đóng vai mentor năng suất + GSA coach.
Week: ${w.label} - ${w.title}
Mục tiêu: ${w.sub}
Danh sách việc cần làm:
${w.tasks.map((t) => `- ${t.t} (${t.d})`).join("\n")}
Hãy:
1) Chia từng việc thành 2 bước nhỏ (<=10 phút/bước)
2) Đề xuất lịch 7 ngày hợp lý
3) Viết 1 caption Gen Z ngắn để mình đăng public kể về week này.`;
  copyText(prompt);
});

// background click sparks (optional, nhẹ)
document.addEventListener("click", (e) => {
  if (e.target.closest("button,input,label,a")) return;
  sparkAt(e.clientX, e.clientY, "rgba(255,255,255,.08)");
});

/*****************
 * Init
 *****************/
(function init() {
  try {
    trailLen = trailProg.getTotalLength();
    trailProg.style.strokeDasharray = trailLen;
    trailProg.style.strokeDashoffset = trailLen;
  } catch (e) {
    trailLen = 1000;
  }

  updateProgressUI();
  renderNodes();
  renderWeekPills();

  if (state.activeWeek) {
    showWeek(state.activeWeek);
  } else {
    setPathProgress(0);
  }

  // small type animation (super light)
  typePulse();
})();

/*****************
 * Tiny type pulse (no heavy typing)
 *****************/
function typePulse() {
  const el = document.getElementById("typeLine");
  if (!el) return;
  el.animate(
    [
      { opacity: 0.75, transform: "translateY(0px)" },
      { opacity: 1, transform: "translateY(-1px)" },
      { opacity: 0.75, transform: "translateY(0px)" },
    ],
    { duration: 1800, iterations: Infinity, easing: "ease-in-out" },
  );
}

/*****************
 * ICONS (inline SVG)
 *****************/
function iconFlag() {
  return `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 3v18" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
    <path d="M6 4h10l-2 4 2 4H6" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linejoin="round"/>
  </svg>`;
}
function iconIsland() {
  return `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 18c2.5-3 5.5-4 8-4s5.5 1 8 4" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
    <path d="M12 6c2.5 0 4.5 2 4.5 4.5S14.5 15 12 15s-4.5-2-4.5-4.5S9.5 6 12 6Z" stroke="rgba(255,255,255,.9)" stroke-width="2"/>
    <path d="M3 20h18" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
function iconForest() {
  return `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 3l4 7H8l4-7Z" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 10l5 8H7l5-8Z" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 18v3" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
function iconTrophy() {
  return `
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 4h8v3a4 4 0 0 1-8 0V4Z" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M9 20h6" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
    <path d="M10 16h4v4h-4v-4Z" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M6 6H4v2a4 4 0 0 0 4 4" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
    <path d="M18 6h2v2a4 4 0 0 1-4 4" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}
/*****************
 * BGM: insomnia.mp3 (autoplay)
 *****************/
const bgm = document.getElementById("bgm");

async function tryPlayBgm() {
  if (!bgm) return;
  try {
    bgm.volume = 0.6; // 0.0 -> 1.0
    await bgm.play();
  } catch (e) {
    // Autoplay có thể bị chặn cho tới khi user tương tác
  }
}

// thử autoplay khi load
window.addEventListener("load", tryPlayBgm);

// đảm bảo play sau click/tap/keydown đầu tiên
window.addEventListener("pointerdown", tryPlayBgm, { once: true });
window.addEventListener("keydown", tryPlayBgm, { once: true });

// dùng nút Stop sẵn có để tắt nhạc
