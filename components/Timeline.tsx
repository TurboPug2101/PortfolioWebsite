'use client';

import { useEffect } from 'react';
import { TIMELINE } from '@/lib/timeline';
import TimelineEntry from './TimelineEntry';
import NowDivider from './NowDivider';

function useActiveEntry() {
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>('[data-entry-id]')
    );
    if (items.length === 0) return;

    let currentActive: HTMLElement | null = null;
    const setActive = (el: HTMLElement | null) => {
      if (currentActive === el) return;
      if (currentActive) {
        currentActive.setAttribute('data-active', 'false');
        const node = currentActive.querySelector('[data-node]') as HTMLElement | null;
        if (node && currentActive.getAttribute('data-future') !== 'true') {
          // restore
          node.style.background = 'var(--ink)';
        }
      }
      currentActive = el;
      if (el) {
        el.setAttribute('data-active', 'true');
        const node = el.querySelector('[data-node]') as HTMLElement | null;
        if (node) {
          node.style.background = 'var(--terracotta)';
        }
      }
    };

    const onScroll = () => {
      const centerY = window.innerHeight / 2;
      let closest: HTMLElement | null = null;
      let closestDist = Infinity;
      for (const el of items) {
        const r = el.getBoundingClientRect();
        const elCenter = r.top + r.height / 2;
        const dist = Math.abs(elCenter - centerY);
        if (dist < closestDist && r.bottom > 0 && r.top < window.innerHeight) {
          closestDist = dist;
          closest = el;
        }
      }
      setActive(closest);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}

export default function Timeline() {
  useActiveEntry();

  const futureIndex = TIMELINE.findIndex((e) => !e.future);
  const future = TIMELINE.slice(0, futureIndex);
  const past = TIMELINE.slice(futureIndex);

  return (
    <section
      id="work"
      aria-label="Timeline"
      className="border-b border-rule px-6 md:px-20 py-16 md:py-24"
    >
      <div className="flex items-baseline justify-between mb-12 md:mb-16">
        <h2 className="serif italic text-ink" style={{ fontSize: 32, letterSpacing: '-0.01em' }}>
          The spine.
        </h2>
        <p className="label-mono text-ink-dim">2021 — 2027 · SCROLL</p>
      </div>

      <div>
        {future.map((entry, i) => (
          <TimelineEntry key={entry.id} entry={entry} isFirst={i === 0} />
        ))}
        <NowDivider label="APRIL 2026" />
        {past.map((entry, i) => (
          <TimelineEntry
            key={entry.id}
            entry={entry}
            isLast={i === past.length - 1}
          />
        ))}
      </div>
    </section>
  );
}
