import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

// The CV pages are generated from content/cv/{en,es}.md, which are copies of
// AREAS/CV/cv_web.md and cv_web_es.md in Nando's vault (the master CV lives there).
// To update the site: copy the two files over these and redeploy.
export type Cv = { title: string; subtitle: string; html: string };

export function getCv(lang: 'en' | 'es'): Cv {
  const file = path.join(process.cwd(), 'content', 'cv', `${lang}.md`);
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n/);
  const front = match ? match[1] : '';
  const body = match ? raw.slice(match[0].length) : raw;
  const field = (name: string) =>
    (front.match(new RegExp(`^${name}:\\s*"?(.*?)"?$`, 'm')) || [])[1] || '';
  const html = marked.parse(body, { async: false, breaks: true }) as string;
  // Open external links in a new tab.
  const htmlWithTargets = html.replace(
    /<a href="(https?:[^"]+)"/g,
    '<a href="$1" target="_blank" rel="noreferrer"',
  );
  return { title: field('title'), subtitle: field('subtitle'), html: htmlWithTargets };
}
