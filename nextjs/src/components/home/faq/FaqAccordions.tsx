"use client";
// "FAQ/Accordions" (Framer module Tc, class framer-Ib1IL): a HubSpot / ClickUp toggle and nine
// "Accordion"s (module rc, class framer-HMSoR).
//
// Behaviour ported from the module:
// - Variants "Default" (HubSpot) / "Variant 2" (ClickUp), tween 0.4s ease [0.77, 0, 0.175, 1]. The
//   white "Focus" pill slides between halves and swaps its corner radii; the labels swap colours.
// - Each accordion keeps its own open state (opening one leaves the others alone), and that state
//   survives a tab switch: only the question / answer text changes.
// - Accordion "Closed" -> "Opened" (same tween): the card grows to fit the answer, the icon turns 45deg
//   into an x and its bars turn orange (they also turn orange on hover while closed). The answer sits
//   absolutely 96px below the card bottom while closed and slides into place while fading in.
// - Framer's closed variant shows the component's default answer text, so while an accordion closes
//   the fading answer reads the placeholder ("OG Labs is a digital ..."), exactly as on the live site.
//   Once closed, the answer is unmounted (on Framer it stays in the DOM at opacity 0).
import { animate, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Appear } from "../Appear";
import { ENTER_RISE, ENTER_TILT_0, spring } from "../fx";
import shared from "../shared.module.css";
import s from "./FaqAccordions.module.css";

import { CLICKUP, HUBSPOT, type QA } from "./data";

const PLACEHOLDER =
  "OG Labs is a digital transformation partner specialising in HubSpot, ClickUp, and AI-driven automation for SMBs across APAC.";

const TWEEN = { duration: 0.4, ease: [0.77, 0, 0.175, 1] as [number, number, number, number] };
/** Closed answer: `position: absolute; bottom: -96px` inside the card. */
const CLOSED_OFFSET = 96;

function onEnterOrSpace(e: KeyboardEvent, fn: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
}

function Accordion({ question, answer, closingText = PLACEHOLDER }: { question: string; answer: string; closingText?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // answer element present (open or closing)
  const card = useRef<HTMLDivElement>(null);
  const ans = useRef<HTMLDivElement>(null);
  const lastHeight = useRef(0);
  const heightAnim = useRef<AnimationPlaybackControls | null>(null);
  const answerAnim = useRef<AnimationPlaybackControls | null>(null);
  const toggled = useRef<{ top: number | null; opacity: number } | null>(null);
  const firstRun = useRef(true);

  // Track the resting height (it changes with the viewport width) while no animation runs.
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (!heightAnim.current) lastHeight.current = el.getBoundingClientRect().height;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toggle = () => {
    const c = card.current;
    const a = ans.current;
    toggled.current = {
      top: a && c ? a.getBoundingClientRect().top - c.getBoundingClientRect().top : null,
      opacity: a ? Number(getComputedStyle(a).opacity) : 0,
    };
    if (!open) setMounted(true);
    setOpen(!open);
  };

  // Height (and, after a click, the answer's slide + fade) animate from the previous layout.
  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    const c = card.current;
    if (!c) return;
    const from = heightAnim.current ? c.getBoundingClientRect().height : lastHeight.current;
    heightAnim.current?.stop();
    c.style.height = "auto";
    const to = c.getBoundingClientRect().height;
    c.style.height = `${from}px`;
    const h = animate(c, { height: [from, to] }, TWEEN);
    heightAnim.current = h;
    h.then(() => {
      if (heightAnim.current !== h) return;
      heightAnim.current = null;
      c.style.height = "";
      lastHeight.current = to;
    });

    const t = toggled.current;
    toggled.current = null;
    const a = ans.current;
    if (!t || !a) return;
    answerAnim.current?.stop();
    let start: number;
    let target: number;
    if (open) {
      a.style.top = "";
      target = a.offsetTop;
      start = t.top ?? from + CLOSED_OFFSET - a.offsetHeight;
    } else {
      target = to + CLOSED_OFFSET - a.offsetHeight;
      a.style.top = `${target}px`;
      start = t.top ?? target;
    }
    a.style.opacity = String(t.opacity);
    const an = animate(a, { y: [start - target, 0], opacity: [t.opacity, open ? 1 : 0] }, TWEEN);
    answerAnim.current = an;
    if (!open) {
      an.then(() => {
        if (answerAnim.current === an) setMounted(false);
      });
    }
  }, [open, answer]);

  return (
    <div
      ref={card}
      className={`${s.card} ${shared.border}${open ? ` ${s.open}` : ""}`}
      data-framer-name={open ? "Opened" : "Closed"}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={(e) => onEnterOrSpace(e, toggle)}
    >
      <div className={s.question} data-framer-name="Question">
        <p className={`p-cguwu ${s.questionText}`}>{question}</p>
        <div className={s.icon} data-framer-name="Icon">
          <div className={`${s.bar} ${s.horizontal}`} data-framer-name="Horizontal" />
          <div className={`${s.bar} ${s.vertical}`} data-framer-name="Vertical" />
        </div>
      </div>
      {mounted && (
        <div ref={ans} className={`${s.answer} ${open ? s.answerOpen : s.answerClosing}`} data-framer-name="Answer">
          <p className={`p-knz921 ${s.answerText}`}>{open ? answer : closingText}</p>
        </div>
      )}
    </div>
  );
}

export default function FaqAccordions() {
  const [tab, setTab] = useState<"hubspot" | "clickup">("hubspot");
  const items = tab === "hubspot" ? HUBSPOT : CLICKUP;
  const toHubspot = () => setTab("hubspot");
  const toClickup = () => setTab("clickup");

  return (
    <div
      className={`${s.root}${tab === "clickup" ? ` ${s.clickup}` : ""}`}
      data-framer-name={tab === "clickup" ? "Variant 2" : "Default"}
    >
      {/* Toggle appear: Jl -> rest, spring 500/100, delay .4, threshold .5 */}
      <Appear
        from={ENTER_TILT_0}
        transition={spring(0.4)}
        className={`${s.toggle} ${shared.border}`}
        data-framer-name="Toggle"
      >
        <div className={s.focus} data-framer-name="Focus" />
        <div
          className={`${s.tab} ${s.tabHubspot}`}
          data-framer-name="Monthly"
          role="button"
          tabIndex={0}
          aria-pressed={tab === "hubspot"}
          onClick={toHubspot}
          onKeyDown={(e) => onEnterOrSpace(e, toHubspot)}
        >
          <p className={`p-cguwu ${s.tabText} ${s.tabTextHubspot}`}>HubSPOt</p>
        </div>
        <div
          className={`${s.tab} ${s.tabClickup}`}
          data-framer-name="Annual"
          role="button"
          tabIndex={0}
          aria-pressed={tab === "clickup"}
          onClick={toClickup}
          onKeyDown={(e) => onEnterOrSpace(e, toClickup)}
        >
          <p className={`p-cguwu ${s.tabText} ${s.tabTextClickup}`}>Clickup</p>
        </div>
      </Appear>
      {items.map((item, i) => (
        // Accordion appear: { opacity 0, y 24 } -> rest, spring 500/100, delay 0, threshold .5
        <Appear key={i} from={ENTER_RISE} transition={spring(0)} className={s.item}>
          <Accordion question={item.q} answer={item.a} />
        </Appear>
      ))}
    </div>
  );
}

/**
 * The same accordions without the HubSpot / ClickUp toggle, for one set of questions (the FAQ blocks
 * on the service, industry and region pages). The answer keeps its own text while it closes.
 */
export function FaqList({ items }: { items: QA[] }) {
  return (
    <div className={s.root}>
      {items.map((item, i) => (
        <Appear key={i} from={ENTER_RISE} transition={spring(0)} className={s.item}>
          <Accordion question={item.q} answer={item.a} closingText={item.a} />
        </Appear>
      ))}
    </div>
  );
}
