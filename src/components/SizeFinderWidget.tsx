import { useState } from 'react';
import { Ruler } from 'lucide-react';

const UK_SIZE_BANDS = [
  { uk: 'UK 6', eu: 'EU 40', maxCm: 25.4 },
  { uk: 'UK 7', eu: 'EU 41', maxCm: 26.2 },
  { uk: 'UK 8', eu: 'EU 42', maxCm: 27.1 },
  { uk: 'UK 9', eu: 'EU 43', maxCm: 27.9 },
  { uk: 'UK 10', eu: 'EU 44', maxCm: 28.7 },
  { uk: 'UK 11', eu: 'EU 45', maxCm: 31.0 },
];

interface SizeFinderWidgetProps {
  onSelectUk?: (ukSize: string) => void;
  darkTheme?: boolean;
}

export function SizeFinderWidget({
  onSelectUk,
  darkTheme = false,
}: SizeFinderWidgetProps) {
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');
  const [cmValue, setCmValue] = useState<number>(26.7);

  const recommended =
    UK_SIZE_BANDS.find((band) => cmValue <= band.maxCm) ??
    UK_SIZE_BANDS[UK_SIZE_BANDS.length - 1];

  const displayLength =
    unit === 'cm' ? `${cmValue.toFixed(1)} cm` : `${(cmValue / 2.54).toFixed(1)} in`;

  return (
    <div
      className={`rounded-lg p-3 border text-xs space-y-2.5 ${
        darkTheme
          ? 'bg-[#542c5f] border-[#f5f1e8]/15 text-[#f5f1e8]'
          : 'bg-white border-[#542c5f]/15 text-[#26132c]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Ruler className="w-3.5 h-3.5 text-[#c7e84b]" />
          <span>Foot Length: {displayLength}</span>
        </span>
        <div
          className={`inline-flex rounded p-0.5 text-[10px] font-bold ${
            darkTheme ? 'bg-[#3e1e47]' : 'bg-[#f5f1e8]'
          }`}
        >
          {(['cm', 'in'] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`px-2 py-0.5 rounded uppercase cursor-pointer ${
                unit === u
                  ? 'bg-[#c7e84b] text-[#26132c]'
                  : darkTheme
                  ? 'text-[#f5f1e8]/70'
                  : 'text-[#542c5f]/70'
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <input
        type="range"
        min={24.0}
        max={30.0}
        step={0.1}
        value={cmValue}
        onChange={(e) => setCmValue(parseFloat(e.target.value))}
        aria-label="Foot length in centimeters"
        className="w-full accent-[#c7e84b] cursor-pointer"
      />

      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] opacity-85">
          Recommended:{' '}
          <strong className={darkTheme ? 'text-[#c7e84b]' : 'text-[#542c5f]'}>
            {recommended.uk} ({recommended.eu})
          </strong>
        </span>

        {onSelectUk && (
          <button
            type="button"
            onClick={() => onSelectUk(recommended.uk)}
            className="px-2.5 py-1 rounded bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-[11px] cursor-pointer"
          >
            Apply {recommended.uk}
          </button>
        )}
      </div>
    </div>
  );
}
