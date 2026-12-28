export type Tab = 'today' | 'calendar' | 'patterns' | 'recap' | 'data';

const TABS: { id: Tab; emoji: string; label: string }[] = [
  { id: 'today', emoji: '✏️', label: 'Today' },
  { id: 'calendar', emoji: '📅', label: 'Calendar' },
  { id: 'patterns', emoji: '🔎', label: 'Patterns' },
  { id: 'recap', emoji: '📊', label: 'Recap' },
  { id: 'data', emoji: '🔒', label: 'Data' },
];

/** The bar at the bottom of the screen that switches between the app's sections. */
export function Tabs({ tab, onTab }: { tab: Tab; onTab: (t: Tab) => void }) {
  return (
    <nav
      id="tabs"
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid max-w-[560px] grid-cols-5">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => onTab(t.id)}
            className="flex min-w-0 flex-col items-center gap-0.5 border-t-2 border-transparent py-2 text-[.75rem] text-muted aria-[current]:border-accent aria-[current]:font-semibold aria-[current]:text-accent"
          >
            <span aria-hidden="true" className="text-[1.15rem]/none">
              {t.emoji}
            </span>
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
