import { useRef, type KeyboardEvent } from "react";
import { getNextTabIndex } from "./tab-keys";

export function SectionTabs<T extends string>({
  section,
  label,
  tabs,
  value,
  onSelect,
}: {
  section: "news" | "rank";
  label: string;
  tabs: readonly { value: T; label: string }[];
  value: T;
  onSelect: (value: T) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = getNextTabIndex(event.key, index, tabs.length);
    if (next === undefined) return;

    event.preventDefault();
    buttons.current[next]?.focus();
    onSelect(tabs[next].value);
  }

  return (
    <div className={`${section}-tabs`} role="tablist" aria-label={label}>
      {tabs.map((tab, index) => (
        <button
          key={tab.value}
          ref={(button) => { buttons.current[index] = button; }}
          id={`${section}-tab-${tab.value}`}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          aria-controls={`${section}-panel`}
          tabIndex={value === tab.value ? 0 : -1}
          onClick={() => onSelect(tab.value)}
          onKeyDown={(event) => handleKeyDown(event, index)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
