'use strict';
// ===== 設定（外部連携で上書き可能） =====
const defaultConfig = {
                    main_title: "エルメ機能紹介",
                    subtitle: "LINEマーケティングを自動化する10の機能",
                    summary_title: "まとめ",
                    cta_text: "詳細を見る",
                    background_color: "#667eea",
                    surface_color: "#ffffff",
                    text_color: "#333333",
                    primary_action_color: "#667eea",
                    accent_color: "#764ba2",
                    font_family: "Hiragino Sans",
                    font_size: 16
};

let config = { ...defaultConfig };

// ===== 反映ユーティリティ =====
function applyText() {
                    document.getElementById("mainTitle").textContent =
                                        config.main_title || defaultConfig.main_title;
                    document.getElementById("subtitle").textContent =
                                        config.subtitle || defaultConfig.subtitle;
                    document.getElementById("summaryTitle").textContent =
                                        config.summary_title || defaultConfig.summary_title;
                    document.getElementById("ctaButton").textContent =
                                        config.cta_text || defaultConfig.cta_text;
}

function applyColorsAndFonts() {
                    const bg = config.background_color || defaultConfig.background_color;
                    const accent = config.accent_color || defaultConfig.accent_color;
                    const txt = config.text_color || defaultConfig.text_color;
                    const surface = config.surface_color || defaultConfig.surface_color;
                    const primary = config.primary_action_color || defaultConfig.primary_action_color;

                    // 背景グラデーション
                    document.body.style.background = `linear-gradient(135deg, ${bg} 0%, ${accent} 100%)`;
                    document.body.style.color = txt;
                    document.body.style.fontFamily = config.font_family || defaultConfig.font_family;
                    document.body.style.fontSize = `${config.font_size || defaultConfig.font_size}px`;

                    // カードや見出しの色味を統一
                    document.querySelectorAll(".feature-card").forEach((el) => {
                                        el.style.backgroundColor = surface;
                                        el.style.borderLeftColor = bg;
                    });
                    document.querySelectorAll(".feature-title, .summary-title").forEach((el) => {
                                        el.style.color = bg;
                    });
                    document.querySelectorAll(".cta-button").forEach((btn) => {
                                        btn.style.background = `linear-gradient(135deg, ${primary} 0%, ${accent} 100%)`;
                    });
                    document.querySelectorAll(".feature-highlight").forEach((el) => {
                                        el.style.background = `linear-gradient(120deg, ${bg}20 0%, ${accent}20 100%)`;
                    });
}

// ===== 外部からの設定変更フック（SDKが呼ぶ想定）=====
async function onConfigChange(newConfig = {}) {
                    config = { ...config, ...newConfig };
                    applyText();
                    applyColorsAndFonts();
}

// SDK等から参照できるようにグローバル公開
window.onConfigChange = onConfigChange;

// 初期反映
document.addEventListener("DOMContentLoaded", () => {
                    onConfigChange({});
});

/* ==== Onboarding Survey v2: 日本語プレビュー（独立版） ==== */
(() => {
                    const form = document.getElementById('onboardingForm');
                    const chips = document.getElementById('tagChips');
                    const preview = document.getElementById('tagPreview');
                    if (!form || !chips || !preview) return;

                    const getLabel = (input, fallback) => {
                                        if (!input) return null;
                                        if (input.dataset && input.dataset.label && input.dataset.label.trim()) return input.dataset.label.trim();
                                        const next = input.nextElementSibling;
                                        if (next && next.textContent.trim()) return next.textContent.trim();
                                        const lbl = input.closest('label');
                                        if (lbl && lbl.innerText.trim()) return lbl.innerText.trim();
                                        return fallback || '';
                    };

                    const render = () => {
                                        const genderEl = form.querySelector('input[name="gender"]:checked');
                                        const ageEl = form.querySelector('input[name="age"]:checked');
                                        const labels = [];
                                        const g = getLabel(genderEl, '性別');
                                        const a = getLabel(ageEl, '年代');
                                        if (g) labels.push(g);
                                        if (a) labels.push(a);
                                        if (g || a) labels.push('アンケート回答あり');

                                        chips.innerHTML = '';
                                        labels.forEach(t => {
                                                            const s = document.createElement('span');
                                                            s.className = 'chip';
                                                            s.textContent = t;
                                                            chips.appendChild(s);
                                        });
                    };

                    form.addEventListener('change', render);
                    form.addEventListener('submit', e => {
                                        e.preventDefault();
                                        render();
                                        alert('デモ表示：上記の内容が記録されます（本番はエルメで自動付与）');
                    });

                    render();
})();



// スタンドアロンで動くよう、DOM読み込み後に初期化
document.addEventListener('DOMContentLoaded', () => {
                    const screen = document.getElementById("screen");
                    const playBtn = document.getElementById("play");
                    const resetBtn = document.getElementById("reset");
                    const logEl = document.getElementById("log");
                    const tagpop = document.getElementById("tagpop");
                    const stopBanner = document.getElementById("stopBanner");

                    // 要素チェック（見つからない場合は終了）
                    const missing = [
                                        ['#screen', screen], ['#play', playBtn], ['#reset', resetBtn],
                                        ['#log', logEl], ['#tagpop', tagpop], ['#stopBanner', stopBanner]
                    ].filter(([, el]) => !el).map(([id]) => id);
                    if (missing.length) {
                                        console.error('要素が見つかりません:', missing.join(', '));
                                        return;
                    }

                    // ===== 9:00から始まるステップ配信シナリオ =====
                    const steps = [
                                        // Day0
                                        {
                                                            time: '9:00', type: 'bot',
                                                            text: '友だち登録ありがとうございます🎉\nまずはご挨拶とプレゼントのご案内です。',
                                                            note: '（登録で自動開始）'
                                        },
                                        {
                                                            time: '12:00', type: 'bot',
                                                            text: 'よくある質問を3つにまとめました📋\n気になるところだけ見ればOKです。',
                                                            note: '（自動で次のメッセージを配信）'
                                        },

                                        // Day1
                                        {
                                                            time: '翌日9:00', type: 'bot',
                                                            text: '興味のあるテーマを選んでください👇\n[デザイン] [マーケティング]',
                                                            note: '（選択に応じて以降を出し分け）'
                                        },
                                        {
                                                            time: '翌日9:05', type: 'user',
                                                            text: 'デザインに興味があります！',
                                                            note: '（ユーザーの反応）',
                                                            tag: 'interest_design'
                                        },
                                        {
                                                            time: '翌日12:00', type: 'bot',
                                                            text: '【デザインの成功事例】をお届けします✨\n保存して、あとで見返せます。',
                                                            note: '（interest_design の人だけに配信）'
                                        },

                                        // Day1 リマインド（未回答のみ）
                                        {
                                                            time: '翌日18:00', type: 'bot',
                                                            text: 'アンケートの回答、まだの方へ📩\n1分で終わります。あとからでも大丈夫です。',
                                                            note: '（未回答の人にだけ配信）'
                                        },

                                        // 予約完了で停止
                                        {
                                                            time: '3日後9:00', type: 'bot',
                                                            text: 'ご予約ありがとうございます！🎯\n当日のご案内をこのあとお送りします。',
                                                            note: '（予約完了の方）'
                                        },
                                        { time: '3日後9:00', type: 'stop', text: 'status_booked により停止' }
                    ];

                    // 画面表示用のタグ日本語辞書
                    const TAG_LABEL = {
                                        interest_design: 'デザイン興味',
                                        status_booked: '予約完了'
                    };

                    let playing = false;
                    let timers = [];

                    function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; }
                    function resetDemo() {
                                        clearTimers();
                                        screen.innerHTML = "";
                                        tagpop.classList.remove("is-show");
                                        stopBanner.classList.remove("is-show");
                                        logEl.textContent = "準備OK。▶ 再生を押してください。";
                                        playBtn.disabled = false;
                                        resetBtn.disabled = true;
                                        playing = false;
                    }

                    function appendTimeStamp(t) {
                                        const ts = document.createElement("span");
                                        ts.className = "timeStamp";
                                        ts.textContent = `⏰ ${t}`;
                                        screen.appendChild(ts);
                    }
                    function appendBubble(side, text) {
                                        const row = document.createElement("div");
                                        row.className = "row " + (side === "user" ? "row--user" : "row--bot");
                                        const bubble = document.createElement("div");
                                        bubble.className = "bubble " + (side === "user" ? "bubble--user" : "bubble--bot");
                                        bubble.innerHTML = text.replace(/\n/g, "<br>");
                                        row.appendChild(bubble);
                                        screen.appendChild(row);
                                        requestAnimationFrame(() => setTimeout(() => bubble.classList.add("is-in"), 30));
                                        screen.scrollTop = screen.scrollHeight;
                    }
                    function appendNote(note) {
                                        if (!note) return;
                                        const n = document.createElement("div");
                                        n.className = "note";
                                        n.textContent = note;
                                        screen.lastElementChild.appendChild(n);
                    }

                    function playDemo() {
                                        if (playing) return;
                                        playing = true;
                                        playBtn.disabled = true;
                                        resetBtn.disabled = false;
                                        logEl.textContent = "デモ再生中...";

                                        let delay = 400;
                                        steps.forEach(step => {
                                                            timers.push(setTimeout(() => {
                                                                                // 時刻
                                                                                appendTimeStamp(step.time);

                                                                                // 停止
                                                                                if (step.type === 'stop') {
                                                                                                    stopBanner.classList.add('is-show');
                                                                                                    logEl.textContent = "🟥 ステップ配信を終了しました";
                                                                                                    playing = false;
                                                                                                    return;
                                                                                }

                                                                                // 吹き出し
                                                                                appendBubble(step.type, step.text);
                                                                                appendNote(step.note);

                                                                                // タグ付与（日本語表示）
                                                                                if (step.tag) {
                                                                                                    const label = TAG_LABEL[step.tag] || step.tag;
                                                                                                    tagpop.textContent = `🔖 ${label} を付与`;
                                                                                                    tagpop.classList.add('is-show');
                                                                                                    setTimeout(() => tagpop.classList.remove('is-show'), 1200);
                                                                                }

                                                                                // ログ
                                                                                logEl.textContent = `⏰ ${step.time} に「${step.text.split("\n")[0].slice(0, 18)}…」を送信`;
                                                                                screen.scrollTop = screen.scrollHeight;

                                                            }, delay));
                                                            delay += 2300; // 表示間隔
                                        });
                    }

                    // 初期化
                    resetDemo();

                    // イベント
                    playBtn.addEventListener('click', playDemo);
                    resetBtn.addEventListener('click', resetDemo);
});
// ===== カルーセル操作 =====
const carousel = document.querySelector('.carousel');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

next.addEventListener('click', () => {
                    carousel.scrollBy({ left: 320, behavior: 'smooth' });
});

prev.addEventListener('click', () => {
                    carousel.scrollBy({ left: -320, behavior: 'smooth' });
});

// ===== モーダル機能 =====
const buttons = document.querySelectorAll('.tags button');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modalText');
const closeBtn = document.querySelector('.close');

buttons.forEach(button => {
                    button.addEventListener('click', () => {
                                        modalText.textContent = button.dataset.answer;
                                        modal.classList.add('active');
                    });
});

closeBtn.addEventListener('click', () => {
                    modal.classList.remove('active');
});

window.addEventListener('click', (e) => {
                    if (e.target === modal) {
                                        modal.classList.remove('active');
                    }
});