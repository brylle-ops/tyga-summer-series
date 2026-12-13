"use client";
import { useState } from "react";

/** One click copies the text, so it can be pasted straight into a message or a sheet. */
export default function CopyButton({ text, label = "Copy list" }: { text: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }
  return (
    <button type="button" className="mini ghost" onClick={copy} disabled={!text} aria-live="polite">
      {state === "done" ? "Copied ✓" : state === "failed" ? "Couldn't copy" : label}
    </button>
  );
}
