// Keep the first ten news entries readable before JavaScript runs.
import fs from 'node:fs';
import { runInNewContext } from 'node:vm';

const path = name => new URL('../' + name, import.meta.url);
const scope = { window: {} };
runInNewContext(fs.readFileSync(path('assets/js/news.js'), 'utf8'), scope);
const news = scope.window.PATEL_NEWS;
if (!Array.isArray(news) || !news.length) throw Error('Expected an array of news entries');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const entries = news.slice(0,10).map(({date,label,content}) => {
  if (!date || !label || !Array.isArray(content)) throw Error('Invalid news entry');
  const summary = content.map(part => typeof part === 'string' ? escape(part) :
    '<a href="' + escape(part.href) + '">' + escape(part.text) + '</a>').join('');
  return '<li class="pp-news-item"><time datetime="' + escape(date) + '">' + escape(label)
    + '</time><span>' + summary + '</span></li>';
}).join('');
const file = path('index.html'), original = fs.readFileSync(file,'utf8');
const target = /(<ul class="pp-news-list pp-static-news">)[\s\S]*?(<\/ul>)/g;
if ([...original.matchAll(target)].length !== 1) throw Error('Expected one homepage news fallback');
const updated = original.replace(target, (_,open,close) => open + entries + close);
if (updated !== original) fs.writeFileSync(file,updated);
