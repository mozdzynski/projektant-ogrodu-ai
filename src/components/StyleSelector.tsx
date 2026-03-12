import { GardenStyle } from '../types';

const styles: GardenStyle[] = ['Nowoczesny', 'Rustykalny', 'Japoński', 'Śródziemnomorski', 'Angielski', 'Francuski', 'Wiejski', 'Skandynawski', 'Tropikalny'];

export default function StyleSelector({ selected, onSelect }: { selected: GardenStyle, onSelect: (style: GardenStyle) => void }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      {styles.map(style => (
        <button
          key={style}
          onClick={() => onSelect(style)}
          className={`p-4 rounded-xl border transition-all ${selected === style ? 'border-emerald-500 bg-emerald-100 text-emerald-900' : 'border-slate-200 hover:border-emerald-300'}`}
        >
          {style}
        </button>
      ))}
    </div>
  );
}
