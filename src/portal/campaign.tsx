import {
  useEffect,
  useLayoutEffect,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEventHandler,
} from "react";
import { getNextTabIndex } from "./tab-keys";

const motionPreference = "(prefers-reduced-motion: reduce)";
const slides = [
  {
    className: "campaign-harbor",
    href: "#article/harbor",
    label: "霧の埠頭",
    kicker: "アップデート",
    date: "11.27",
    title: <><span>新マップ</span> 霧の埠頭</>,
    caption: "チームデスマッチに登場",
  },
  {
    className: "campaign-recruit",
    href: "#article/winter",
    label: "冬の新兵応援",
    kicker: "キャンペーン",
    date: "11.27～12.11",
    title: "冬の新兵応援",
    caption: "偵察ゴーグル（7日）プレゼント！",
  },
  {
    className: "campaign-cup",
    href: "#article/cup",
    label: "RELAY CUP 2013",
    kicker: "公式クラン大会",
    date: "12.8（日）締切",
    title: <>RELAY CUP <span>2013</span></>,
    caption: "WINTER 参加クラン募集中",
  },
];

type CampaignProps = {
  hidden: boolean;
  dialogOpen: boolean;
  onArticleLinkClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function Campaign({ hidden, dialogOpen, onArticleLinkClick }: CampaignProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Pointer and focus events restart the timer after their browser state has settled.
  const [rotationRevision, refreshRotation] = useReducer((revision: number) => revision + 1, 0);
  const previousIndex = useRef(selectedIndex);
  const stage = useRef<HTMLDivElement>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const tabElements = useRef<Array<HTMLButtonElement | null>>([]);
  const slideElements = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const motion = window.matchMedia(motionPreference);
    function updateMotion() {
      setPaused(motion.matches);
      refreshRotation();
    }
    updateMotion();
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", refreshRotation);
    return () => {
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", refreshRotation);
    };
  }, []);

  useLayoutEffect(() => {
    const outgoingIndex = previousIndex.current;
    previousIndex.current = selectedIndex;
    if (outgoingIndex === selectedIndex || window.matchMedia(motionPreference).matches) {
      return;
    }

    const direction = selectedIndex === (outgoingIndex + 1) % slides.length ? 1 : -1;
    const animation = slideElements.current[outgoingIndex]?.animate({
      visibility: ["visible", "visible"],
      transform: ["translateY(0)", `translateY(${-direction * 100}%)`],
      zIndex: ["1", "1"],
    }, { duration: 500, easing: "cubic-bezier(.165, .84, .44, 1)" });
    return () => animation?.cancel();
  }, [selectedIndex]);

  useEffect(() => {
    function canRotate() {
      return !hidden && !dialogOpen && !paused && !document.hidden &&
        !stage.current?.matches(":hover, :focus-within") &&
        !tabList.current?.matches(":focus-within");
    }
    if (!canRotate()) return;

    const timer = window.setTimeout(() => {
      if (canRotate()) setSelectedIndex((current) => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [dialogOpen, hidden, paused, rotationRevision, selectedIndex]);

  function selectSlide(index: number) {
    setSelectedIndex(index);
    refreshRotation();
  }

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = getNextTabIndex(event.key, index, slides.length);
    if (next === undefined) return;
    event.preventDefault();
    tabElements.current[next]?.focus();
    selectSlide(next);
  }

  const rotationLabel = paused ? "自動切り替えを再生" : "自動切り替えを一時停止";
  return (
    <section className="campaign" data-slide-axis="y" aria-label="トピックス" hidden={hidden}>
      <div className="campaign-controls">
        <span className="campaign-label">トピックス</span>
        <button
          className="campaign-rotation"
          type="button"
          aria-label={rotationLabel}
          title={rotationLabel}
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
        <div
          ref={tabList}
          className="campaign-tabs"
          role="tablist"
          aria-label="トピックスの切り替え"
          onFocus={refreshRotation}
          onBlur={refreshRotation}
        >
          {slides.map((slide, index) => (
            <button
              key={slide.href}
              ref={(node) => { tabElements.current[index] = node; }}
              id={`campaign-tab-${index}`}
              role="tab"
              aria-selected={index === selectedIndex}
              aria-controls="campaign-panel"
              tabIndex={index === selectedIndex ? 0 : -1}
              type="button"
              aria-label={slide.label}
              onClick={() => selectSlide(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={stage}
        id="campaign-panel"
        className="campaign-stage"
        role="tabpanel"
        aria-labelledby={`campaign-tab-${selectedIndex}`}
        onPointerEnter={refreshRotation}
        onPointerLeave={refreshRotation}
        onFocus={refreshRotation}
        onBlur={refreshRotation}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.href}
            ref={(node) => { slideElements.current[index] = node; }}
            className={`campaign-slide ${slide.className}`}
            data-active={index === selectedIndex ? "" : undefined}
            inert={index !== selectedIndex}
          >
            <a className="campaign-link" href={slide.href} onClick={onArticleLinkClick}>
              <span className="campaign-kicker">
                {slide.kicker} <span>{slide.date}</span>
              </span>
              <strong className="campaign-title">{slide.title}</strong>
              <span className="campaign-caption">{slide.caption}</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
