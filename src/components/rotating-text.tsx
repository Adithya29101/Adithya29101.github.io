"use client";

import { useEffect, useState } from "react";

type State = {
  text: string;
  index: number;
  deleting: boolean;
};

export default function RotatingText({ words }: { words: string[] }) {
  const [state, setState] = useState<State>({
    text: "",
    index: 0,
    deleting: false,
  });

  useEffect(() => {
    const current = words[state.index % words.length] ?? "";
    let delay = state.deleting ? 55 : 110;

    if (!state.deleting && state.text === current) delay = 1600;
    if (state.deleting && state.text === "") delay = 350;

    const timer = window.setTimeout(() => {
      setState((previous) => {
        const word = words[previous.index % words.length] ?? "";

        if (!previous.deleting) {
          if (previous.text === word) {
            return { ...previous, deleting: true };
          }
          return { ...previous, text: word.slice(0, previous.text.length + 1) };
        }

        if (previous.text === "") {
          return {
            text: "",
            index: (previous.index + 1) % words.length,
            deleting: false,
          };
        }

        return { ...previous, text: word.slice(0, previous.text.length - 1) };
      });
    }, delay);

    return () => window.clearTimeout(timer);
  }, [state, words]);

  return (
    <span className="inline-flex items-center text-gradient">
      <span>{state.text || "\u00A0"}</span>
      <span
        aria-hidden="true"
        className="animate-blink ml-1 inline-block h-[0.9em] w-[3px] rounded-full bg-[var(--accent-2)]"
      />
    </span>
  );
}
