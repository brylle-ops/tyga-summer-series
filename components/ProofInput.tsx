"use client";
import { useState } from "react";

const MAX_SIDE = 1600; // sharp enough for a full-width photo in the recipe book PDF

/** Shrinks a large photo on the phone, so uploads stay small and storage doesn't fill up. */
async function shrink(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff"; // see-through screenshots would otherwise turn black as JPEG
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob: Blob | null = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.85));
  return blob && blob.size < file.size ? new File([blob], "photo.jpg", { type: "image/jpeg" }) : file;
}

// Photo input: shrinks the photo, then rejects anything still over the cap so phones never hit the server's body limit.
export default function ProofInput({ maxBytes, maxLabel, name = "proof", required }: { maxBytes: number; maxLabel: string; name?: string; required?: boolean }) {
  const [msg, setMsg] = useState("");
  return (
    <>
      <input type="file" name={name} required={required} accept="image/png,image/jpeg,image/webp" style={{ display: "block", marginTop: 6 }}
        onChange={async (e) => {
          const input = e.target;
          let f = input.files?.[0];
          setMsg("");
          if (!f) return;
          try {
            f = await shrink(f);
            const dt = new DataTransfer();
            dt.items.add(f);
            input.files = dt.files;
          } catch { /* keep the original; the size check below still applies */ }
          if (f.size > maxBytes) { input.value = ""; setMsg(`That photo is too big (max ${maxLabel}). Pick a smaller one.`); }
        }} />
      {msg && <span className="notice" role="alert" style={{ display: "block", marginTop: 6 }}>{msg}</span>}
    </>
  );
}
