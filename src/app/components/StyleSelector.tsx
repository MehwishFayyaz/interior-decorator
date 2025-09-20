'use client';

interface StyleSelectorProps {
  selectedStyle: string;
  onStyleSelect: (style: string) => void;
}

const decorationStyles = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean lines, minimalist design',
    emoji: '🏢',
    color: 'from-gray-500 to-gray-700'
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Classic, retro styling',
    emoji: '🕰️',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    description: 'Simple, uncluttered spaces',
    emoji: '⚪',
    color: 'from-slate-400 to-slate-600'
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Eclectic, artistic style',
    emoji: '🌈',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Raw, urban aesthetic',
    emoji: '⚙️',
    color: 'from-stone-500 to-zinc-700'
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light, cozy, functional',
    emoji: '❄️',
    color: 'from-blue-400 to-cyan-500'
  },
  {
    id: 'tropical',
    name: 'Tropical',
    description: 'Lush, natural, vibrant',
    emoji: '🌴',
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Elegant, premium finishes',
    emoji: '👑',
    color: 'from-yellow-500 to-amber-600'
  }
];

export default function StyleSelector({ selectedStyle, onStyleSelect }: StyleSelectorProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        Choose Decoration Style
      </h2>
      
      <div className="grid grid-cols-2 gap-3">
        {decorationStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleSelect(style.id)}
            className={`relative p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              selectedStyle === style.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                : 'border-gray-200 dark:border-gray-600 hover:border-blue-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${style.color} flex items-center justify-center text-lg`}>
                {style.emoji}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm">
                  {style.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {style.description}
                </p>
              </div>
            </div>
            
            {selectedStyle === style.id && (
              <div className="absolute top-2 right-2">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          💡 <strong>Tip:</strong> Each style will transform your space with unique colors, furniture, and decorative elements that match the theme.
        </p>
      </div>
    </div>
  );
}