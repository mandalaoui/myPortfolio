// AI Hub (Layer 5): type filters + a studio list (desktop) or a swipe row (narrow).
//
// While ITEMS is empty the section shows a "Coming soon" state: the same
// layout as ghost placeholders (no made-up titles). The demo content that
// showed the full layout is kept in the git branch `ai-hub-demo`.
// To publish, add real items to ITEMS (newest first, each with a `url` or
// `video`); see CONTENT_GUIDE.md.
//
//   type:   'video' | 'deck' | 'article'
//   meta:   video -> duration text ('4:12'); deck -> slide count; article -> minutes
//   source: shown on videos (e.g. 'YouTube')
//   url:    external link (video page, hosted deck, article)
//   video:  a video on Cloudinary (res.cloudinary.com/...mp4); plays in the site's
//           video modal instead of opening a link
//   poster: optional cover image path (shown instead of the generic icon)
//   vertical: true for 9:16 videos (shorts/reels): upright cover + upright player
//   ep:     episode number, shown as 001, 002... in the desktop list (optional)
//   date:   publish date 'YYYY-MM-DD' (optional): "Published 2 days ago" on the
//           newest item, the date on the others
//   topic:  { en, he } short topic tag (optional)
//
// Layout: a numbered episode list, newest first and larger. Desktop (> 900px)
// adds a phone frame beside it that previews the selected video (muted loop);
// phones and narrow windows show small covers in the rows instead. After
// LIST_LIMIT items the rest hide behind a "Show more" arrow button.
(function () {
    const ITEMS = [
        {
            type: 'video',
            ep: 5,
            date: '2026-11-30',
            topic: { en: 'Privacy', he: 'פרטיות' },
            meta: '1:10',
            poster: 'images/hub/your-chats-arent-a-vault.webp',
            vertical: true,
            video: 'https://res.cloudinary.com/dpwwlrcvz/video/upload/your-chats-arent-a-vault_xyeseu.mp4',
            title: { en: "Your chats aren't a vault", he: "הצ'אטים שלכם הם לא כספת" },
            desc: {
                en: 'Where your chats go, what never to share with a chatbot, and the settings that keep more of it private.',
                he: "לאן הצ'אטים שלכם הולכים, מה אף פעם לא לשתף עם צ'אטבוט, ואילו הגדרות שומרות על יותר פרטיות."
            }
        },
        {
            type: 'video',
            ep: 4,
            date: '2026-11-30',
            topic: { en: 'Prompting', he: 'פרומפטים' },
            meta: '0:38',
            poster: 'images/hub/system-prompt-vs-user-prompt.webp?v=2',
            vertical: true,
            video: 'https://res.cloudinary.com/dpwwlrcvz/video/upload/v1796068326/System_prompt_vs_user_prompt_copy_xqijhg.mp4',
            title: { en: 'System prompt vs user prompt', he: 'System prompt מול User prompt' },
            desc: {
                en: 'Same question, two different answers: how custom instructions change what the model replies.',
                he: 'אותה שאלה, שתי תשובות שונות: איך הוראות מותאמות אישית משנות את התשובה של המודל.'
            }
        },
        {
            type: 'video',
            ep: 3,
            date: '2026-11-26',
            topic: { en: 'Basics', he: 'יסודות' },
            meta: '0:54',
            poster: 'images/hub/what-is-an-llm.webp',
            vertical: true,
            video: 'https://res.cloudinary.com/dpwwlrcvz/video/upload/what-is-an-llm_kop2rb.mp4',
            title: { en: 'What is an LLM?', he: 'מה זה LLM?' },
            desc: {
                en: 'How a large language model writes your answer, one token at a time.',
                he: 'איך מודל שפה גדול כותב לכם תשובה, טוקן אחרי טוקן.'
            }
        },
        {
            type: 'video',
            ep: 2,
            date: '2026-11-26',
            topic: { en: 'Choosing a tool', he: 'בחירת כלי' },
            meta: '0:36',
            poster: 'images/hub/chatgpt-vs-gemini-vs-claude.webp',
            vertical: true,
            video: 'https://res.cloudinary.com/dpwwlrcvz/video/upload/chatgpt-vs-gemini-vs-claude_o89unf.mp4',
            title: { en: 'ChatGPT vs Gemini vs Claude', he: 'ChatGPT מול Gemini מול Claude' },
            desc: {
                en: 'ChatGPT, Gemini or Claude? A quick guide to which one to use.',
                he: 'ChatGPT, Gemini או Claude? מדריך קצר לבחירה ביניהם.'
            }
        },
        {
            type: 'video',
            ep: 1,
            date: '2026-11-24',
            topic: { en: 'Choosing a tool', he: 'בחירת כלי' },
            meta: '0:47',
            poster: 'images/hub/claude-vs-claude-code.webp',
            vertical: true,
            video: 'https://res.cloudinary.com/dpwwlrcvz/video/upload/claude-vs-claude-code_g0ii4r.mp4',
            title: { en: 'Claude vs Claude Code', he: 'Claude מול Claude Code' },
            desc: {
                en: 'Claude or Claude Code? A quick look at which one fits you.',
                he: 'Claude או Claude Code? מבט קצר על מה שמתאים לכם.'
            }
        }
    ];

    const STR = {
        en: {
            all: 'All', video: 'Videos', deck: 'Talks', article: 'Articles',
            kind: { video: 'Video', deck: 'Talk', article: 'Article' },
            action: { video: 'Watch video', deck: 'Open deck', article: 'Read article' },
            latest: 'Latest', newBadge: 'New', watch: 'Watch with sound',
            showMore: 'Show more', showLess: 'Show less',
            episodes: 'Episodes',
            published: (d) => d === 0 ? 'Published today' : d === 1 ? 'Published yesterday' : 'Published ' + d + ' days ago',
            slides: (n) => n + ' slides', minutes: (n) => n + ' min read',
            filters: 'Filter by type',
            soonKind: 'Coming soon',
            soonTitle: 'New content on the way',
            soonDesc: 'Videos, talks and articles on applied AI, from real projects and trainings.'
        },
        he: {
            all: 'הכול', video: 'סרטונים', deck: 'הרצאות', article: 'מאמרים',
            kind: { video: 'סרטון', deck: 'הרצאה', article: 'מאמר' },
            action: { video: 'צפייה בסרטון', deck: 'פתיחת המצגת', article: 'קריאת המאמר' },
            latest: 'חדש', newBadge: 'חדש', watch: 'צפייה עם קול',
            showMore: 'הצג עוד', showLess: 'הצג פחות',
            episodes: 'פרקים',
            published: (d) => d === 0 ? 'פורסם היום' : d === 1 ? 'פורסם אתמול' : d === 2 ? 'פורסם לפני יומיים' : 'פורסם לפני ' + d + ' ימים',
            slides: (n) => n + ' שקפים', minutes: (n) => n + ' דק׳ קריאה',
            filters: 'סינון לפי סוג',
            soonKind: 'בקרוב',
            soonTitle: 'תוכן חדש בדרך',
            soonDesc: 'סרטונים, הרצאות ומאמרים על AI יישומי, מתוך פרויקטים והדרכות אמיתיים.'
        }
    };


    const root = document.getElementById('aiHubContent');
    if (!root) return;

    let filter = 'all';
    let expanded = false;       // "Show more" opened
    const LIST_LIMIT = 5;       // rows shown before "Show more"

    function lang() {
        return document.documentElement.getAttribute('lang') === 'he' ? 'he' : 'en';
    }

    function esc(s) {
        return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    }

    function badge(item, s) {
        if (item.type === 'deck') return s.slides(item.meta);
        if (item.type === 'article') return s.minutes(item.meta);
        return item.meta;
    }

    function thumb(item, s) {
        let art;
        if (item.type === 'video') {
            art = '<span class="hub-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>';
        } else if (item.type === 'deck') {
            art = '<span class="hub-slide" aria-hidden="true"><i class="w55 strong"></i><i></i><i class="w75"></i><i class="w50"></i></span>';
        } else {
            art = '<span class="hub-lines" aria-hidden="true"><i class="w55 strong"></i><i></i><i class="w88"></i><i class="w60"></i></span>';
        }
        const img = item.poster
            ? '<img class="hub-poster" src="' + esc(item.poster) + '" alt="" loading="lazy" decoding="async">'
            : '';
        if (item.poster && item.type !== 'video') art = '';
        const cls = 'hub-thumb' + (item.poster ? ' has-poster' : '') + (item.vertical ? ' hub-thumb-vertical' : '') +
            (item.video ? ' is-playable' : '');
        // On-site videos: the cover is a mouse/touch shortcut to the player;
        // keyboard and screen-reader users get the "Watch video" button.
        return '<div class="' + cls + '"' + videoAttrs(item) + '>' + img + art +
            '<span class="hub-badge">' + esc(badge(item, s)) + '</span></div>';
    }

    function videoAttrs(item) {
        if (!item.video) return '';
        return ' data-video="' + esc(item.video) + '"' + (item.vertical ? ' data-vertical="1"' : '');
    }

    function action(item, s) {
        const label = esc(s.action[item.type]);
        if (item.video) {
            const play = '<svg class="hub-play-ico" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
            return '<button type="button" class="hub-action"' + videoAttrs(item) + '>' + label + play + '</button>';
        }
        const icon = '<svg class="hub-ext" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        if (item.url) {
            return '<a class="hub-action" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' + label + icon + '</a>';
        }
        return '<span class="hub-action">' + label + icon + '</span>';
    }

    function kindLabel(item, s, prefix) {
        return '<span class="hub-kind"><span class="hub-kind-dot hub-kind-' + item.type + '" aria-hidden="true"></span>' +
            (prefix ? esc(prefix) + ' · ' : '') + esc(s.kind[item.type]) + '</span>';
    }

    function featured(item, s, l) {
        const desc = item.desc[l];
        return '<article class="hub-feat' + (item.vertical ? ' is-vertical' : '') + '" data-type="' + item.type + '">' +
            thumb(item, s) +
            '<div class="hub-feat-body">' +
            kindLabel(item, s, s.latest) +
            '<h3 class="hub-feat-title">' + esc(item.title[l]) + '</h3>' +
            (desc ? '<p class="hub-feat-desc">' + esc(desc) + '</p>' : '') +
            action(item, s) +
            '</div></article>';
    }

    // ── Studio: numbered episode list (+ phone preview on desktop) ──

    function epNum(item) {
        return item.ep ? String(item.ep).padStart(3, '0') : '';
    }

    // Whole days between the publish date and today (local time).
    function daysAgo(date) {
        const [y, m, d] = date.split('-').map(Number);
        const then = new Date(y, m - 1, d);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        return Math.round((today - then) / 86400000);
    }

    function dateLabel(date, l) {
        const [y, m, d] = date.split('-').map(Number);
        return new Intl.DateTimeFormat(l === 'he' ? 'he-IL' : 'en-US',
            l === 'he' ? { day: 'numeric', month: 'numeric', year: 'numeric' } : { day: 'numeric', month: 'short', year: 'numeric' }
        ).format(new Date(y, m - 1, d));
    }

    // Small cover for the rows on narrow screens (desktop has the phone).
    function epCover(item) {
        return '<span class="hub-ep-cover" aria-hidden="true">' +
            (item.poster ? '<img src="' + esc(item.poster) + '" alt="" loading="lazy" decoding="async">' : '') + '</span>';
    }

    // One list row. Video rows are buttons (click opens the player, via
    // data-video); link rows are links. Hover/focus selects the row for the
    // phone preview (see setupStudio). Rows past LIST_LIMIT are hidden until
    // "Show more" is opened.
    function epRow(item, i, s, l) {
        const top = i === 0;
        const meta = [esc(s.kind[item.type]), esc(badge(item, s))];
        const topic = item.topic ? '<span class="hub-ep-topic">' + esc(item.topic[l]) + '</span>' : '';
        let flag = '';
        if (top) {
            // Newest item: "New", when it was published, and its topic (at the
            // far end of this line, so it sits in the card's corner).
            const days = item.date ? daysAgo(item.date) : -1;
            const when = days >= 0 && days <= 30 ? s.published(days) : (item.date ? dateLabel(item.date, l) : '');
            flag = '<span class="hub-ep-flag"><span class="hub-ep-new"><i aria-hidden="true"></i>' + esc(s.newBadge) + '</span>' +
                (when ? '<span class="hub-ep-when">' + esc(when) + '</span>' : '') + topic + '</span>';
        } else if (item.date) {
            meta.push(esc(dateLabel(item.date, l)));
        }
        const inner = (top ? epCover(item) : '') +
            '<span class="hub-ep-num">' + esc(epNum(item)) + '</span>' +
            '<span class="hub-ep-main">' + flag +
            '<span class="hub-ep-title">' + esc(item.title[l]) + '</span>' +
            '<span class="hub-ep-meta">' + meta.join(' · ') + '</span>' +
            (item.desc && item.desc[l] ? '<span class="hub-ep-desc">' + esc(item.desc[l]) + '</span>' : '') +
            '</span>' +
            (top ? '' : topic + epCover(item));
        const cls = 'hub-ep' + (top ? ' is-top is-active' : '');
        const li = '<li' + (i >= LIST_LIMIT && !expanded ? ' hidden' : '') + '>';
        if (item.video) {
            return li + '<button type="button" class="' + cls + '" data-i="' + i + '"' + videoAttrs(item) + '>' + inner + '</button></li>';
        }
        if (item.url) {
            return li + '<a class="' + cls + '" data-i="' + i + '" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a></li>';
        }
        return li + '<div class="' + cls + '" data-i="' + i + '" tabindex="0">' + inner + '</div></li>';
    }

    function moreButton(list, s) {
        if (list.length <= LIST_LIMIT) return '';
        const chevron = '<svg viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        return '<button type="button" class="hub-more" aria-expanded="' + expanded + '">' +
            '<span>' + esc(expanded ? s.showLess : s.showMore) + '</span>' + chevron + '</button>';
    }

    function studio(list, s, l) {
        const rows = list.map((it, i) => epRow(it, i, s, l)).join('');
        const vol = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
        return '<div class="hub-studio">' +
            '<div class="hub-list"><ol class="hub-eps" aria-label="' + esc(s.episodes) + '">' + rows + '</ol>' +
            moreButton(list, s) + '</div>' +
            '<div class="hub-screen">' +
            '<div class="hub-phone" aria-hidden="true"><div class="hub-phone-screen"></div></div>' +
            '<button type="button" class="hub-watch">' + vol + '<span>' + esc(s.watch) + '</span></button>' +
            '</div></div>';
    }

    // "Coming soon": the hub layout with empty ghost cards (decorative).
    function soon(s) {
        const lines = '<span class="hub-lines" aria-hidden="true"><i class="w55 strong"></i><i></i><i class="w75"></i></span>';
        const ghost = '<div class="hub-card hub-ghost" aria-hidden="true"><div class="hub-thumb">' + lines + '</div>' +
            '<div class="hub-card-body"><i class="hub-bar w75"></i><i class="hub-bar w50"></i></div></div>';
        const clock = '<span class="hub-play hub-soon-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%">' +
            '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/>' +
            '<path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
        return '<article class="hub-feat hub-soon">' +
            '<div class="hub-thumb">' + clock + '</div>' +
            '<div class="hub-feat-body">' +
            '<span class="hub-kind"><span class="hub-kind-dot hub-kind-video" aria-hidden="true"></span>' + esc(s.soonKind) + '</span>' +
            '<h3 class="hub-feat-title">' + esc(s.soonTitle) + '</h3>' +
            '<p class="hub-feat-desc">' + esc(s.soonDesc) + '</p>' +
            '</div></article>' +
            '<div class="hub-row hub-ghost-row" aria-hidden="true">' + ghost + ghost + ghost + ghost + ghost + '</div>';
    }

    function render() {
        const l = lang();
        const s = STR[l];
        if (!ITEMS.length) {
            root.innerHTML = soon(s);
            return;
        }
        const list = ITEMS.filter((it) => filter === 'all' || it.type === filter);

        const chips = ['all', 'video', 'deck', 'article'].map((f) =>
            '<button type="button" class="hub-chip" data-filter="' + f + '" aria-pressed="' + (f === filter) + '">' + esc(s[f]) + '</button>'
        ).join('');

        let html = '<div class="hub-chips" role="group" aria-label="' + esc(s.filters) + '">' + chips + '</div>';
        // 2+ items: the studio list. A single item (after filtering): its card.
        if (list.length > 1) {
            html += studio(list, s, l);
        } else if (list.length) {
            html += featured(list[0], s, l);
        }
        current = list;
        root.innerHTML = html;
        setupStudio();
    }

    // ── Studio behavior: the selected row drives the phone preview ──
    // The preview is a muted loop of the selected video (its poster for other
    // types, or with reduced motion). It plays only while the studio is shown
    // (desktop: the phone is visible), on screen, and the page and video player
    // aren't covering it, so phones never download it.
    let current = [];
    let active = -1;
    let onScreen = false;
    let hoverTimer = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const modal = document.getElementById('videoModal');

    function studioShown() {
        const phone = root.querySelector('.hub-phone');
        return !!phone && phone.offsetParent !== null;
    }

    function syncPlayback() {
        const v = root.querySelector('.hub-phone video');
        if (!v) return;
        const modalOpen = modal && modal.style.display === 'block';
        if (onScreen && !document.hidden && !modalOpen && studioShown()) {
            const p = v.play();
            if (p && p.catch) p.catch(() => {});
        } else {
            v.pause();
        }
    }

    function showPreview(i) {
        const screen = root.querySelector('.hub-phone-screen');
        const item = current[i];
        if (!screen || !item) return;
        if (item.video && !reduceMotion.matches) {
            screen.innerHTML = '<video muted loop playsinline preload="none"' +
                (item.poster ? ' poster="' + esc(item.poster) + '"' : '') + ' src="' + esc(item.video) + '"></video>';
            syncPlayback();
        } else if (item.poster) {
            screen.innerHTML = '<img src="' + esc(item.poster) + '" alt="" decoding="async">';
        } else {
            // No cover: the same drawn placeholder the cards use.
            screen.innerHTML = item.type === 'deck'
                ? '<span class="hub-slide"><i class="w55 strong"></i><i></i><i class="w75"></i><i class="w50"></i></span>'
                : '<span class="hub-lines"><i class="w55 strong"></i><i></i><i class="w88"></i><i class="w60"></i></span>';
        }
        // "Watch with sound" follows the selection.
        const watch = root.querySelector('.hub-watch');
        if (watch) {
            watch.hidden = !item.video && !item.url;
            if (item.video) {
                watch.setAttribute('data-video', item.video);
                watch.setAttribute('data-vertical', item.vertical ? '1' : '0');
                watch.removeAttribute('data-url');
            } else {
                watch.removeAttribute('data-video');
                if (item.url) watch.setAttribute('data-url', item.url);
            }
        }
    }

    function select(i) {
        if (i === active) return;
        active = i;
        root.querySelectorAll('.hub-ep').forEach((r) => r.classList.toggle('is-active', Number(r.getAttribute('data-i')) === i));
        showPreview(i);
    }

    function setupStudio() {
        active = -1;
        if (root.querySelector('.hub-studio')) select(0);
    }

    // Hover switches after a short pause, so moving the mouse across the list
    // doesn't start a download for every row it passes; focus switches at once.
    root.addEventListener('mouseover', (e) => {
        const row = e.target.closest('.hub-ep');
        if (!row) return;
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => select(Number(row.getAttribute('data-i'))), 140);
    });
    root.addEventListener('mouseleave', () => clearTimeout(hoverTimer));
    root.addEventListener('focusin', (e) => {
        const row = e.target.closest('.hub-ep');
        if (row) select(Number(row.getAttribute('data-i')));
    });

    // "Watch with sound" on a link item opens the link.
    root.addEventListener('click', (e) => {
        const watch = e.target.closest('.hub-watch[data-url]');
        if (watch) window.open(watch.getAttribute('data-url'), '_blank', 'noopener');
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            onScreen = entries.some((en) => en.isIntersecting);
            syncPlayback();
        }, { threshold: 0.25 }).observe(root);
    }
    document.addEventListener('visibilitychange', syncPlayback);
    // Resume the preview when the video player closes (videoModal.js hides it
    // by setting style.display).
    if (modal && 'MutationObserver' in window) {
        new MutationObserver(syncPlayback).observe(modal, { attributes: true, attributeFilter: ['style'] });
    }
    if (reduceMotion.addEventListener) {
        reduceMotion.addEventListener('change', () => { if (active >= 0) showPreview(active); });
    }

    window.addEventListener('resize', syncPlayback);

    // "Show more" / "Show less".
    root.addEventListener('click', (e) => {
        const more = e.target.closest('.hub-more');
        if (!more) return;
        expanded = !expanded;
        const s = STR[lang()];
        root.querySelectorAll('.hub-eps > li').forEach((li, i) => { li.hidden = i >= LIST_LIMIT && !expanded; });
        more.setAttribute('aria-expanded', String(expanded));
        more.querySelector('span').textContent = expanded ? s.showLess : s.showMore;
        if (window.ZoomTransition && ZoomTransition.refresh) ZoomTransition.refresh();
    });

    root.addEventListener('click', (e) => {
        const chip = e.target.closest('.hub-chip');
        if (!chip) return;
        filter = chip.getAttribute('data-filter');
        expanded = false;
        render();
        const again = root.querySelector('.hub-chip[data-filter="' + filter + '"]');
        if (again) again.focus({ preventScroll: true });
        if (window.ZoomTransition && ZoomTransition.refresh) ZoomTransition.refresh();
    });

    // On-site videos play in the shared video modal (videoModal.js).
    root.addEventListener('click', (e) => {
        const el = e.target.closest('[data-video]');
        if (!el || typeof window.openVideoModal !== 'function') return;
        window.openVideoModal(el.getAttribute('data-video'), { vertical: el.getAttribute('data-vertical') === '1' });
    });

    document.addEventListener('langchange', render);
    render();
})();
