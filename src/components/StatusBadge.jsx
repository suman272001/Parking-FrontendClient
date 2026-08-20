import React from "react";

const STYLES = {
  pending: "bg-signal/15 text-signal border-signal/40",
  confirmed: "bg-route/15 text-route border-route/40",
  active: "bg-go/15 text-go border-go/40",
  completed: "bg-chalkdim/15 text-chalkdim border-chalkdim/40",
  cancelled: "bg-stop/15 text-stop border-stop/40",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide ${
        STYLES[status] || STYLES.pending
      }`}
    >
      {status}
    </span>
  );
}
