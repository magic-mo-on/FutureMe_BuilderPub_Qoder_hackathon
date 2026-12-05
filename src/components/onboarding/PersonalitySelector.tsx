import { Plus, X } from "lucide-react";
import { TinyGlyph, type TinyGlyphName } from "@/components/doodle/Glyphs";

export interface ChipOption {
  label: string;
  glyph: TinyGlyphName;
}

interface PersonalitySelectorProps {
  options: ChipOption[];
  selected: string[];
  onToggle: (label: string) => void;
  custom: string;
  onCustomChange: (value: string) => void;
  onAddCustom: () => void;
  customPlaceholder: string;
  addLabel?: string;
}

export function PersonalitySelector({
  options,
  selected,
  onToggle,
  custom,
  onCustomChange,
  onAddCustom,
  customPlaceholder,
  addLabel = "Add your own",
}: PersonalitySelectorProps) {
  const presetLabels = new Set(options.map((option) => option.label.toLowerCase()));
  const customSelected = selected.filter(
    (label) => !presetLabels.has(label.toLowerCase()),
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => {
          const isSelected = selected.includes(option.label);
          return (
            <button
              key={option.label}
              type="button"
              className="chip"
              data-selected={isSelected}
              aria-pressed={isSelected}
              onClick={() => onToggle(option.label)}
            >
              <TinyGlyph name={option.glyph} className="h-4 w-4" />
              {option.label}
              {isSelected ? <span className="text-xs">✓</span> : null}
            </button>
          );
        })}
        {customSelected.map((label) => (
          <button
            key={label}
            type="button"
            className="chip"
            data-selected="true"
            aria-pressed="true"
            onClick={() => onToggle(label)}
          >
            <TinyGlyph name="spark" className="h-4 w-4" />
            {label}
            <X className="h-3.5 w-3.5" />
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="custom-trait">
          {customPlaceholder}
        </label>
        <input
          id="custom-trait"
          className="field"
          value={custom}
          maxLength={30}
          placeholder={customPlaceholder}
          onChange={(event) => onCustomChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onAddCustom();
            }
          }}
        />
        <button
          type="button"
          className="btn-ghost shrink-0 px-4 py-2.5 text-sm"
          onClick={onAddCustom}
          disabled={!custom.trim()}
        >
          <Plus className="h-4 w-4" /> {addLabel}
        </button>
      </div>
    </div>
  );
}
