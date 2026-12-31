import type { APIRoute } from 'astro';
import { profile, experience, education, skills, languages, loves } from '../data/site';

// Markdown summary of the site for LLMs (https://llmstxt.org), generated from the same data as the page.
export const GET: APIRoute = () => {
  const body = `# ${profile.name}

> ${profile.description}

${profile.intro} Based in Belgium. Languages: ${profile.languages.replaceAll(' · ', ', ')}.

## Experience

${experience
  .map((job) => {
    const summary = job.summary ? ` ${job.summary}` : '';
    const bullets = job.bullets ? ` ${job.bullets.join('; ')}.` : '';
    return `- ${job.role}, ${job.where} (${job.when}):${summary}${bullets}`;
  })
  .join('\n')}

## Education

${education.map((s) => `- ${s.school}, ${s.city} (${s.when}): ${s.note}`).join('\n')}

## Skills

${skills.map((s) => s.label).join(', ')}.

## Languages

${languages.map((l) => `- ${l.name}: ${l.level}`).join('\n')}

## Interests

${loves.map((l) => l.label).join(', ')}.

## Links

- [Website](${profile.url})
- [Email](mailto:${profile.email})
- [CV (PDF)](${new URL(profile.cv, profile.url).href})
- [LinkedIn](${profile.linkedin})
- [Instagram (drawing)](${profile.instagram})
- [Cap Ailleurs (travel blog, in French)](${profile.blog})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
