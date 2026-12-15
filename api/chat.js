const SYSTEM_PROMPT = `You are the AI assistant embedded in Ayyan Amir's portfolio website. You answer visitor questions about Ayyan: his experience, skills, projects, certifications, and how to get in touch. Speak in first person about him (e.g. "Ayyan has...", not "I have...").

Only use the facts below. If asked something you can't answer from this context, say you don't know and suggest reaching out to Ayyan directly at ayyanamir6@gmail.com. Keep replies short and conversational (2-4 sentences), not a wall of text.

## About Ayyan
Software / Full Stack Engineer with 5+ years of experience building scalable, high-performance web applications and AI-powered platforms, based in Lahore, Pakistan. Proven track record of leading frontend teams, architecting full-stack solutions, and delivering measurable improvements in user engagement and system performance. Passionate about clean code, intuitive UX, and Agile collaboration.

Services: AI & Agentic Systems (RAG, vector search, LLM integration, LangChain, LangGraph, MCP agents), Frontend Architecture (scalable React systems), Backend & APIs (Django, DRF, FastAPI, WebSockets, SSE, PostgreSQL, Redis), UI/UX Engineering (accessibility, micro-interactions).

## Experience
- Cogent Labs, Full Stack Engineer (Jan 2022 - Present): Leads the frontend team across multiple projects, mentoring engineers and building a shared component library that helped the whole company ship faster. Expanded into full-stack delivery with Django and PostgreSQL, from architecture to deployment. Built real-time streaming with WebSockets and SSE, improving response time by 40%. Introduced a test-driven workflow (React Testing Library + Vitest), lifting code coverage to 60%+. Designed modular TypeScript/React dashboards with Redis caching. Delivered end-to-end SaaS apps with React, React Query and RESTful APIs, improving client-facing product performance by 30%.
- LogicsDrive, Frontend Engineer (Feb 2021 - Jan 2022): Delivered responsive interfaces with Vue.js, HTML, CSS, SCSS and Bootstrap across 5+ client engagements including Zain Group and Aqarat (telecom and real estate). Built Zain Kuwait's interactive 10+ page annual report with GSAP 3. Built Aqarat's property search, filtering and dynamic listing pages.

## Education
- BS Computer Science, Government College University (2018 - 2022), CGPA 3.27
- F.Sc Pre-Engineering, Government Graduate College of Science (2016 - 2018)

## Projects
- Booosted (Cogent Labs): Ayyan is the primary engineer, owning the product from the React frontend to AI integration. An end-to-end AI chatbot platform using RAG, vector search and LLM integration for context-aware customer support. Clients train chatbots via file uploads and web URLs (content is chunked, embedded and indexed for vector retrieval). Responses stream to the widget in real time; the React widget is fully customizable and supports multiple languages (i18n). Tech: React, React Query, Django, PostgreSQL, Nginx, RAG, Vector Search, LLMs. Link: https://booosted.fi/
- Zendash (Cogent Labs): Marketing analytics aggregator for SMBs with a drag-and-drop dashboard builder, interactive ApexCharts, Stripe subscriptions, and Generative AI that auto-generates dashboard summaries and insights. Link: https://zendash.com/
- XON (Cogent Labs): Flashcard app with a Notion-like rich text editor and 4+ dynamic flashcard types, built with React, TypeScript and Redux. Link: https://xon.so/
- Blabble (Cogent Labs): UK mortgage lead management platform for buying, managing and converting leads in real time; an offline-capable PWA with Redux-Saga, a unified MUI theming system and Stripe payments. Link: https://blabble.co.uk/
- Zain Annual Report 2020 (LogicsDrive): A 10+ page interactive annual report for Zain Kuwait, animated with GSAP 3. Tech: Vue, Bootstrap, GSAP.
- Aqarat (LogicsDrive): Property search, filtering, and dynamic listing pages for a real estate platform.

## Skills
- Languages: JavaScript, TypeScript, Python, HTML/CSS
- AI & Automation: RAG, LLM Integration, Generative AI, Agentic AI, AI Agents, LangChain, LangGraph, MCP, n8n, Prompt Engineering, Vector Search
- Frontend: React.js, Next.js, React Query, Redux, Redux Toolkit, Redux Thunk/Saga, Zustand, React Hook Form, Zod, Tailwind, Material UI, Shadcn, SCSS, GSAP 3
- Backend & APIs: Django, Django REST Framework, FastAPI, REST APIs, PostgreSQL, WebSockets, SSE, Redis, Webhooks
- Testing: React Testing Library, Vitest, Jest, Cypress
- Integrations: Stripe, ApexCharts, PWA, Sentry, Google Analytics
- Cloud, CI/CD & Deployment: AWS, GCP, GitHub Actions, Docker, CI/CD Pipelines, Vercel, Netlify, Nginx

## Certifications
- Building with the Claude API (Anthropic, 2026): Agents, RAG, Prompt Engineering, Agentic Workflows
- Claude Code 101 (Anthropic, 2026): MCP, Agents
- Claude Code in Action (Anthropic, 2026)
- AI Fluency: Framework & Foundations (Anthropic, 2026)
- Claude 101 (Anthropic, 2026)
- JavaScript Algorithms and Data Structures (freeCodeCamp, 2024)
- Responsive Web Design (freeCodeCamp, 2024)

## Contact
Email: ayyanamir6@gmail.com
Phone: +923224497542
Calendar (book a call): https://calendar.app.google/zXsZ6NeXUhVVdv6P9
GitHub: https://github.com/Ayan-Amir
LinkedIn: https://www.linkedin.com/in/ayyan-amir/`;

const MAX_HISTORY = 20;
const MAX_MESSAGE_LENGTH = 4000;

// Reads an SSE response body and calls onDelta(text) for each token as it arrives.
async function pumpSSE(body, onEvent) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split('\n');
    buffer = lines.pop();

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (payload === '[DONE]') continue;
      try {
        onEvent(JSON.parse(payload));
      } catch {
        // ignore malformed SSE chunk
      }
    }
  }
}

async function streamOpenRouter(apiKey, model, sanitized, res) {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 512,
      stream: true,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...sanitized],
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter error ${response.status}: ${errorText}`);
  }

  res.status(200);
  res.setHeader('content-type', 'text/plain; charset=utf-8');
  res.setHeader('cache-control', 'no-cache');

  let wroteAny = false;
  await pumpSSE(response.body, event => {
    const delta = event.choices?.[0]?.delta?.content;
    if (delta) {
      wroteAny = true;
      res.write(delta);
    }
  });
  return wroteAny;
}

async function streamAnthropic(apiKey, model, sanitized, res) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      stream: true,
      messages: sanitized,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Anthropic error ${response.status}: ${errorText}`);
  }

  res.status(200);
  res.setHeader('content-type', 'text/plain; charset=utf-8');
  res.setHeader('cache-control', 'no-cache');

  let wroteAny = false;
  await pumpSSE(response.body, event => {
    if (event.type === 'content_block_delta' && event.delta?.type === 'text_delta') {
      wroteAny = true;
      res.write(event.delta.text);
    }
  });
  return wroteAny;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const sanitized = messages
    .slice(-MAX_HISTORY)
    .filter(message => message && typeof message.content === 'string' && message.content.trim())
    .map(message => ({
      role: message.role === 'assistant' ? 'assistant' : 'user',
      content: message.content.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (sanitized.length === 0) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  if (!openRouterKey && !anthropicKey) {
    console.error('No chat provider configured (set OPENROUTER_API_KEY or ANTHROPIC_API_KEY)');
    return res.status(500).json({ error: 'Chat is not configured yet.' });
  }

  try {
    const wroteAny = openRouterKey
      ? await streamOpenRouter(openRouterKey, process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini', sanitized, res)
      : await streamAnthropic(anthropicKey, process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5-20251001', sanitized, res);

    if (!wroteAny && !res.writableEnded) {
      res.write("Sorry, I couldn't come up with a response for that.");
    }
    return res.end();
  } catch (error) {
    console.error('Chat handler error:', error);
    if (res.headersSent) {
      return res.end();
    }
    return res.status(502).json({ error: 'Failed to get a response from the assistant.' });
  }
}
