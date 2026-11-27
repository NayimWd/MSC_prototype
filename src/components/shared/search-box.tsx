import { Search } from "lucide-react";

/** Plain GET form: works without client JS and keeps the URL shareable. */
export function SearchBox({
  action,
  defaultValue,
  placeholder,
  hidden = {},
  buttonLabel,
}: {
  action: string;
  defaultValue?: string;
  placeholder: string;
  hidden?: Record<string, string | undefined>;
  buttonLabel: string;
}) {
  return (
    <form action={action} method="get" role="search" className="no-print flex w-full gap-2">
      {Object.entries(hidden).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          name="q"
          defaultValue={defaultValue}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-11 w-full rounded-xl border border-border bg-card pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
        />
      </div>
      <button
        type="submit"
        className="h-11 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        {buttonLabel}
      </button>
    </form>
  );
}
