import { formations } from '../data/formations';
import { getFormationDetail } from './content';
import { FACTS } from '../data/facts';
import { FAQ } from '../data/faq';
import { GUIDE } from '../data/guide';
import { localizePath } from './locale';

const SITE = 'https://www.lemmefiretechnics.be';
const url = (p: string, l: 'fr' | 'nl' | 'en') => `${SITE}${localizePath(p, l)}`;

/** /llms.txt (llmstxt.org): a plain summary of the site for AI tools, built from src/data at build time. */
export function buildLlmsTxt(): string {
  const out: string[] = [];
  out.push('# Lemme Fire Technics', '');
  out.push(
    '> Fire-safety, first-aid and technical-rescue training in Belgium, given on site by David Leemans, a professional firefighter (sergeant) in Brussels. Courses for companies (first response fire team / EPI, emergency first aid), individuals and professional firefighters (CFBT fire behaviour, road rescue and extrication, forcible entry, USAR). Taught in French, Dutch and English.',
    ''
  );
  out.push('## Key facts', '');
  for (const [k, v] of FACTS.en.rows) out.push(`- ${k}: ${v}`);
  out.push('- Contact: david.leemans@fire.brussels, or the form at ' + url('/contact', 'fr'));
  out.push('- Prices: on request, depending on programme, length and location (no public price list)', '');

  out.push('## Courses', '');
  for (const f of formations) {
    const levels = getFormationDetail(f.slug).levels;
    const audience = f.category === 'civilian' ? 'companies and individuals' : 'professional firefighters';
    out.push(`- [${f.name_en} (${f.name_fr})](${url(`/formation/${f.slug}`, 'en')}): ${f.description_en} For ${audience}.`);
    for (const l of levels) {
      const duration = f.category === 'civilian' ? ` (${l.duration_en})` : '';
      out.push(`  - [${l.name_en}${duration}](${url(`/formation/${f.slug}/level/${l.display_order}`, 'en')}): ${l.description_en}`);
    }
  }
  out.push('');

  out.push('## Guides', '');
  for (const l of ['en', 'fr', 'nl'] as const) out.push(`- [${GUIDE[l].h1}](${url('/fire-safety-guide', l)})`);
  out.push('');

  out.push('## Frequently asked questions', '');
  for (const item of FAQ.en.items) out.push(`- ${item.q} ${item.a}`);
  out.push('');

  out.push('## Pages', '');
  out.push(`- [Home, French](${url('/', 'fr')})`, `- [Home, Dutch](${url('/', 'nl')})`, `- [Home, English](${url('/', 'en')})`);
  out.push(`- [Courses for companies and individuals](${url('/formations/civilian', 'en')})`);
  out.push(`- [Courses for firefighters](${url('/formations/firefighter', 'en')})`);
  out.push(`- [Photo gallery](${url('/gallery', 'en')})`);
  out.push(`- [Contact](${url('/contact', 'en')})`);
  out.push('');
  return out.join('\n');
}
