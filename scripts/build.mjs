// Draws the GitHub stats chart in this README. No dependencies, no third-party widgets.
// Run by .github/workflows/readme.yml every night.
import { readFile, writeFile } from 'node:fs/promises';

const USER = 'Rahimeen-Altaf';
const root = new URL('../', import.meta.url);
const font = JSON.parse(await readFile(new URL('scripts/numerals.json', root)));

// GitHub's text colours, so the chart sits in the page like the rest of it.
const THEME = {
  light: { ink: '#1f2328', soft: '#59636e', line: '#d1d9e0', bar: '#3f6b4c', best: '#a63a1b' },
  dark: { ink: '#f0f6fc', soft: '#9198a1', line: '#3d444d', bar: '#8fb898', best: '#e2805f' },
};

const W = 840;
const fmt = (n) => n.toLocaleString('en-US');
const r1 = (n) => Math.round(n * 10) / 10;

// Numbers are drawn as outlines, because an SVG in a README can't load a web font.
function numeral(n, x, y, size, color) {
  const k = size / font.unitsPerEm;
  let at = 0;
  let out = '';
  for (const ch of fmt(n)) {
    const [width, d] = font.glyphs[ch];
    out += `<path transform="translate(${at})" d="${d}"/>`;
    at += width;
  }
  return `<g fill="${color}" transform="translate(${x} ${y}) scale(${k} ${-k})">${out}</g>`;
}

function longestStreak(days) {
  let best = 0;
  let run = 0;
  for (const d of days) {
    run = d.count ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
}

function statsChart(data, c) {
  const days = data.weeks.flat();
  const weeks = data.weeks.map((w) => w.reduce((sum, d) => sum + d.count, 0));
  const top = Math.max(1, ...weeks);
  const step = W / weeks.length;
  let body = '';

  const figures = [
    [data.total, 'contributions in a year'],
    [days.filter((d) => d.count).length, 'active days'],
    [longestStreak(days), 'days, longest streak'],
    [top, 'in the best week'],
  ];
  figures.forEach(([n, text], i) => {
    const x = [0, 256, 448, 680][i];
    body += `${numeral(n, x, 34, 46, i === 3 ? c.best : c.ink)}<text x="${x}" y="64" font-size="16" fill="${c.soft}">${text}</text>`;
  });

  // One bar per week.
  const base = 176;
  body += `<rect y="${base}" width="${W}" height="1" fill="${c.line}"/>`;
  weeks.forEach((n, i) => {
    if (!n) return;
    const h = Math.max(2, (n / top) * 80);
    body += `<rect x="${r1(i * step + 1.5)}" y="${r1(base - h)}" width="${r1(step - 3)}" height="${r1(h)}" rx="2" fill="${n === top ? c.best : c.bar}"/>`;
  });

  const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' });
  let last = new Date(data.weeks[0][0].date).getUTCMonth();
  let at = -9;
  data.weeks.forEach((w, i) => {
    const d = new Date(w[0].date);
    if (d.getUTCMonth() !== last && i - at >= 3 && i < weeks.length - 2) {
      body += `<text x="${r1(i * step)}" y="${base + 22}" font-size="15" fill="${c.soft}">${month.format(d)}</text>`;
      at = i;
    }
    last = d.getUTCMonth();
  });

  const title = `${fmt(data.total)} GitHub contributions in the last year, by week`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 204" role="img" aria-label="${title}" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif"><title>${title}</title>${body}</svg>\n`;
}

async function fetchData() {
  const query = `query($login:String!){user(login:$login){
    contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': USER },
    body: JSON.stringify({ query, variables: { login: USER } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors || !json.data?.user) throw new Error(`GitHub API: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
  const cal = json.data.user.contributionsCollection.contributionCalendar;
  return {
    updated: new Date().toISOString().slice(0, 10),
    total: cal.totalContributions,
    weeks: cal.weeks.map((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))),
  };
}

const saved = new URL('scripts/data.json', root);
let data;
if (process.env.GITHUB_TOKEN) {
  data = await fetchData();
  await writeFile(saved, `${JSON.stringify(data)}\n`);
} else {
  data = JSON.parse(await readFile(saved)); // redraw from the last saved numbers
}

for (const [theme, c] of Object.entries(THEME)) {
  await writeFile(new URL(`assets/stats-${theme}.svg`, root), statsChart(data, c));
}
console.log(`Drew ${fmt(data.total)} contributions.`);
