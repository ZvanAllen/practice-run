import Link from 'next/link';
import { SectionCard } from '@/components/section-card';

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Medical education prototype</p>
          <h1>Practice Run</h1>
          <p className="lede">
            A calm, card-based simulation for exploring how career choices,
            values, workload, family life, and recovery habits shape a long
            career in family medicine.
          </p>
          <div className="button-row">
            <Link href="/onboarding" className="button">
              Start a new run
            </Link>
            <Link href="/game" className="button secondary">
              Open current run
            </Link>
          </div>
        </div>

        <div className="hero-grid">
          <div className="hero-stat">
            <strong>4</strong>
            <span>core value meters</span>
          </div>
          <div className="hero-stat">
            <strong>34</strong>
            <span>seeded decision cards</span>
          </div>
          <div className="hero-stat">
            <strong>4</strong>
            <span>reflection checkpoints</span>
          </div>
          <div className="hero-stat">
            <strong>0</strong>
            <span>leaderboards</span>
          </div>
        </div>
      </section>

      <div className="card-grid">
        <SectionCard title="Current prototype scope" eyebrow="What is already built">
          <ul className="compact-list">
            <li>onboarding for values, goals, career setup, and life setup</li>
            <li>rule-based simulation engine and mentor feedback</li>
            <li>time debt, stress, and burnout-risk tracking</li>
            <li>5, 10, 15, and 20-year soft reflections</li>
            <li>local-first state storage so the pack runs without credentials</li>
          </ul>
        </SectionCard>

        <SectionCard title="How this pack is meant to be used" eyebrow="Builder workflow">
          <ul className="compact-list">
            <li>run the prototype once</li>
            <li>read the docs in `/docs`</li>
            <li>paste a prompt from `/prompts` into Codex</li>
            <li>ship small changes in short cycles</li>
            <li>keep the experience reflective, not competitive</li>
          </ul>
        </SectionCard>

        <SectionCard title="Intentional shortcuts" eyebrow="Prototype choices">
          <ul className="compact-list">
            <li>local storage instead of Firebase for the first runnable build</li>
            <li>rule-based mentor instead of an LLM service</li>
            <li>compressed timeline so playtests do not take hours</li>
            <li>JSON-authored content so educators can help write decisions</li>
          </ul>
        </SectionCard>
      </div>
    </main>
  );
}
