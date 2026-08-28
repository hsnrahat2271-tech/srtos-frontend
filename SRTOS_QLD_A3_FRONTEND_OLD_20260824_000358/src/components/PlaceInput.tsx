import { useEffect, useRef, useState } from "react";
import type { Place } from "@/lib/anchors";

type Props = {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onSelect: (p: Place) => void;
};

export default function PlaceInput({ id, label, placeholder, value, onChange, onSelect }: Props) {
  const [suggestions, setSuggestions] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);
  const skip = useRef(false);
  const initialValue = useRef(value);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    if (skip.current) {
      skip.current = false;
      return;
    }
    if (value === initialValue.current) return;
    const q = value.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/geocode?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        const json = await res.json();
        setSuggestions((json.results ?? []).slice(0, 10));
        if (document.activeElement === document.getElementById(id)) setOpen(true);
      } catch {
        /* superseded or offline */
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [value]);

  return (
    <div className="relative" ref={box}>
      <label htmlFor={id} className="text-xs font-semibold tracking-wide text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        className="mt-1 w-full rounded-md border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
      />
      {loading && (
        <span className="absolute top-8 right-3 text-[11px] text-muted-foreground">searching…</span>
      )}
      {open && suggestions.length > 0 && (
        <ul className="absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-md border border-border bg-card shadow-lg">
          {suggestions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className="block w-full px-3 py-2 text-left text-sm hover:bg-accent"
                onClick={() => {
                  skip.current = true;
                  onChange(s.label);
                  onSelect(s);
                  setOpen(false);
                }}
              >
                <span className="font-medium text-foreground">{s.label}</span>
                <span className="block truncate text-[11px] text-muted-foreground">
                  {s.source === "anchor" ? "Queensland transit anchor" : (s.detail ?? "Queensland")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
