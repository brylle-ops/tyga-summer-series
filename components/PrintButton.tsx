"use client";

export default function PrintButton() {
  return <button type="button" className="mini" onClick={() => window.print()}>Save as PDF</button>;
}
