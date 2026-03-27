import type { ReactNode } from 'react';

type SectionCardProps = {
  title: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function SectionCard({ title, eyebrow, actions, children }: SectionCardProps) {
  return (
    <section className="section-card">
      <div className="section-card-header">
        <div>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
        </div>
        {actions ? <div>{actions}</div> : null}
      </div>
      <div className="section-card-body">{children}</div>
    </section>
  );
}
