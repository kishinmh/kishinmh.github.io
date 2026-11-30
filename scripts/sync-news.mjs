// Keep the short list and the full archive usable without JavaScript.
import fs from 'node:fs';
import { runInNewContext } from 'node:vm';

const path = name => new URL('../' + name, import.meta.url);
const scope = { window: {} };
runInNewContext(fs.readFileSync(path('assets/js/news.js'), 'utf8'), scope);
const news = scope.window.PATEL_NEWS;
if (!Array.isArray(news) || !news.length) throw Error('Expected an array of news entries');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const item = ({date,label,content},compactOnly=false) => {
  if (!date || !label || !Array.isArray(content)) throw Error('Invalid news entry');
  const summary = content.map(part => typeof part === 'string' ? escape(part) :
    '<a href="' + escape(part.href) + '">' + escape(part.text) + '</a>').join('');
  return '<li class="pp-news-item' + (compactOnly ? ' pp-compact-only' : '') + '"><time datetime="' + escape(date) + '">' + escape(label)
    + '</time><span>' + summary + '</span></li>';
};
const shortList = news.slice(0,4).map(n => item(n)).join('');
const older = news.slice(3).map((n,i) => item(n,i===0)).join('');
const file = path('index.html'), original = fs.readFileSync(file,'utf8');
const target = /(<ul class="pp-news-list pp-static-(news|older)">)[\s\S]*?(<\/ul>)/g;
if ([...original.matchAll(target)].length !== 2) throw Error('Expected two news lists');
const updated = original.replace(target, (_,open,kind,close) => open + (kind === 'news' ? shortList : older) + close);
if (updated !== original) fs.writeFileSync(file,updated);
