// Bhavithiran S portfolio

const root = document.documentElement;
const motion = root.classList.contains("motion");

// ---------- Light and dark mode ----------
const themeBtn = document.getElementById("theme");

function labelTheme() {
    const dark = root.classList.contains("dark");
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}

function switchTheme() {
    const dark = root.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* storage blocked */ }
    labelTheme();
}

themeBtn.addEventListener("click", () => {
    if (!motion || !document.startViewTransition) return switchTheme();
    const box = themeBtn.getBoundingClientRect();
    const x = box.left + box.width / 2, y = box.top + box.height / 2;
    const size = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(switchTheme).ready.then(() => {
        root.animate(
            { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${size}px at ${x}px ${y}px)`] },
            { duration: 550, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
        );
    }).catch(() => {});
});
labelTheme();

// ---------- Menu on phones and tablets ----------
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menu-btn");

function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
}

menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
    }
});

// ---------- Highlight the section being read ----------
const links = [...menu.querySelectorAll("a")];
const targets = links.map((link) => document.querySelector(link.getAttribute("href")));

const progress = document.getElementById("progress");

function markSection() {
    const room = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
    const line = window.innerHeight * 0.35;
    const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
    let current = -1;
    targets.forEach((section, i) => { if (section.getBoundingClientRect().top <= line) current = i; });
    if (atEnd) current = targets.length - 1;
    links.forEach((link, i) => {
        link.classList.toggle("active", i === current);
        if (i === current) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    });
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
markSection();

// ---------- Copy email address ----------
const copyBtn = document.getElementById("copy");

copyBtn.addEventListener("click", async () => {
    const label = "Copy email address";
    try {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        copyBtn.textContent = "Email address copied";
    } catch (e) {
        copyBtn.textContent = "Couldn't copy. Select the address above";
    }
    setTimeout(() => { copyBtn.textContent = label; }, 2500);
});

// ---------- Loan EMI demo ----------
// Same formula as services/emi.py in the Django app.
const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const el = (id) => document.getElementById(id);

function calculateEmi(principal, annualRate, months) {
    const r = annualRate / 1200;
    if (r === 0) return principal / months;
    const factor = Math.pow(1 + r, months);
    return (principal * r * factor) / (factor - 1);
}

// Count smoothly to the new amount, and tell screen readers once it settles
let shownEmi = 0, emiFrame = 0, emiTimer = 0;

function showEmi(target) {
    cancelAnimationFrame(emiFrame);
    clearTimeout(emiTimer);
    emiTimer = setTimeout(() => { el("emi-live").textContent = "Monthly payment " + rupees(target); }, 600);
    if (!motion || !shownEmi) {
        shownEmi = target;
        el("emi").textContent = rupees(target);
        return;
    }
    const from = shownEmi, start = performance.now();
    (function step(now) {
        const t = Math.min(1, Math.max(0, now - start) / 300);
        shownEmi = from + (target - from) * (1 - Math.pow(1 - t, 3));
        el("emi").textContent = rupees(shownEmi);
        if (t < 1) emiFrame = requestAnimationFrame(step);
    })(start);
}

function drawLoan() {
    const principal = Number(el("amt").value);
    const rate = Number(el("rate").value);
    const years = Number(el("yrs").value);
    const emi = calculateEmi(principal, rate, years * 12);
    const yearsText = years + (years === 1 ? " year" : " years");

    el("amt-out").textContent = rupees(principal);
    el("rate-out").textContent = rate.toFixed(1) + "%";
    el("yrs-out").textContent = yearsText;
    el("amt").setAttribute("aria-valuetext", rupees(principal));
    el("rate").setAttribute("aria-valuetext", rate.toFixed(1) + " percent");
    el("yrs").setAttribute("aria-valuetext", yearsText);

    const interest = emi * years * 12 - principal;
    showEmi(emi);
    el("tot-p").textContent = rupees(principal);
    el("tot-i").textContent = rupees(interest);

    // One bar for each year, split into interest and loan repaid. Bars are reused so they can glide.
    const bars = el("bars");
    while (bars.children.length > years) bars.lastChild.remove();
    while (bars.children.length < years) {
        const bar = document.createElement("div");
        bar.style.setProperty("--n", bars.children.length);
        bar.append(document.createElement("b"), document.createElement("u"));
        bars.append(bar);
    }
    let balance = principal;
    [...bars.children].forEach((bar, y) => {
        let paidInterest = 0;
        for (let m = 0; m < 12; m++) {
            const i = balance * (rate / 1200);
            paidInterest += i;
            balance -= emi - i;
        }
        const share = (paidInterest / (emi * 12)) * 100;
        bar.children[0].style.height = 100 - share + "%";
        bar.children[1].style.height = share + "%";
        bar.title = "Year " + (y + 1) + ": " + rupees(paidInterest) + " interest";
    });
    bars.setAttribute("aria-label", "Yearly payments over " + yearsText + ". The interest share shrinks each year. Total interest is " + rupees(interest) + ".");
}

["amt", "rate", "yrs"].forEach((id) => el(id).addEventListener("input", drawLoan));
drawLoan();

// ---------- College FAQ demo ----------
// Same steps as the Flask app: TF-IDF on words and word pairs, then cosine similarity.
function terms(text) {
    const words = (text.toLowerCase().match(/[\p{L}\p{N}_]{2,}/gu) || []).filter((w) => !STOP_WORDS.has(w));
    return words.concat(words.slice(1).map((w, i) => words[i] + " " + w));
}

const docs = FAQ_DATA.map((item) => terms(item.question));
const docCount = new Map();
docs.forEach((d) => new Set(d).forEach((t) => docCount.set(t, (docCount.get(t) || 0) + 1)));

function vector(list) {
    const v = new Map();
    list.forEach((t) => { if (docCount.has(t)) v.set(t, (v.get(t) || 0) + 1); });
    let length = 0;
    v.forEach((count, t) => {
        const weight = count * (Math.log((1 + docs.length) / (1 + docCount.get(t))) + 1);
        v.set(t, weight);
        length += weight * weight;
    });
    length = Math.sqrt(length) || 1;
    v.forEach((weight, t) => v.set(t, weight / length));
    return v;
}

const docVectors = docs.map(vector);

function findAnswer(question) {
    const q = vector(terms(question));
    let best = 0, bestScore = -1;
    docVectors.forEach((d, i) => {
        let score = 0;
        q.forEach((weight, t) => { score += weight * (d.get(t) || 0); });
        if (score > bestScore + 1e-12) { best = i; bestScore = score; }
    });
    return { index: best, score: bestScore, matched: bestScore >= 0.25 };
}

const log = el("log");

function say(who, text, note) {
    const p = document.createElement("p");
    p.className = who;
    p.textContent = text;
    if (note) {
        const small = document.createElement("small");
        small.textContent = note;
        p.append(small);
    }
    log.append(p);
    log.scrollTop = log.scrollHeight;
}

function reply(question) {
    const result = findAnswer(question);
    if (result.matched) {
        const item = FAQ_DATA[result.index];
        say("bot", item.answer, "Matched “" + item.question + "” with a score of " + result.score.toFixed(2));
    } else {
        say("bot", "I don't have a good answer for that. Try asking about eligibility, aptitude tests, interviews, resumes or internships.", "Best score was " + result.score.toFixed(2) + ", below the 0.25 limit");
    }
}

let waiting = null;

function finishReply() {
    if (!waiting) return;
    clearTimeout(waiting.timer);
    waiting.dots.remove();
    const question = waiting.question;
    waiting = null;
    reply(question);
}

function ask(question) {
    finishReply();
    say("me", question);
    if (!motion) return reply(question);
    const dots = document.createElement("p");
    dots.className = "bot typing";
    dots.setAttribute("aria-hidden", "true");
    dots.append(document.createElement("i"), document.createElement("i"), document.createElement("i"));
    log.append(dots);
    log.scrollTop = log.scrollHeight;
    waiting = { question, dots, timer: setTimeout(finishReply, 750) };
}

el("ask").addEventListener("submit", (e) => {
    e.preventDefault();
    const question = el("q").value.trim();
    if (!question) return el("q").focus();
    ask(question);
    el("q").value = "";
});
el("suggest").addEventListener("click", (e) => { if (e.target.closest("button")) ask(e.target.textContent); });
say("bot", "Hi! Ask me anything about college placements.");

// ---------- Animate things as they scroll into view ----------
function startMotion() {
    if (!motion) return ask("How should I prepare my resume?");

    const all = (list) => [...document.querySelectorAll(list)];
    const wipes = all("main h2, .also, .contact h2, .panel");
    const softs = all(".research-grid > div > :not(h2), figcaption, .project-text, .about, .row, .skills > div, .plain li, .contact .actions");
    wipes.forEach((n) => n.classList.add("wipe"));
    softs.forEach((n) => {
        n.classList.add("soft");
        n.style.setProperty("--wait", Math.min([...n.parentElement.children].indexOf(n), 6) * 0.07 + "s");
    });
    all(".dots i").forEach((dot, i) => dot.style.setProperty("--n", i));

    const watcher = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Anything already scrolled past is shown at once
            if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
            entry.target.classList.add("in");
            watcher.unobserve(entry.target);
            if (entry.target.classList.contains("chat")) setTimeout(() => ask("How should I prepare my resume?"), 700);
        });
    }, { rootMargin: "0px 0px -12% 0px" });
    [...wipes, ...softs, ...all(".dots, .bars, .email")].forEach((n) => watcher.observe(n));
}
startMotion();
window.siteReady = true;
