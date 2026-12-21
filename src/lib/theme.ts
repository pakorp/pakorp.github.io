// Card colours are stored as Tailwind palette names in data.ts and applied as inline styles,
// since Tailwind can't see class names that are assembled at runtime.
const colorMap = {
    'yellow-500': '#eab308',
    'yellow-100': '#fef9c3',
    'yellow-50': '#fefce8',
    'yellow-200': '#fef08a',
    'yellow-300': '#fde047',
    'yellow-900': '#713f12',
    'orange-500': '#f97316',
    'red-600': '#dc2626',
    'blue-600': '#2563eb',
    'indigo-600': '#4f46e5',
    'purple-600': '#9333ea',
    'blue-300': '#93c5fd',
    'blue-900': '#1e3a8a',
    'blue-100': '#dbeafe',
    'blue-50': '#eff6ff',
    'blue-200': '#bfdbfe',
    'cyan-600': '#0891b2',
    'teal-600': '#0d9488',
    'green-600': '#16a34a',
    'cyan-300': '#67e8f9',
    'cyan-900': '#164e63',
    'cyan-100': '#cffafe',
    'cyan-50': '#ecfeff',
    'cyan-200': '#a5f3fc',
    'amber-500': '#f59e0b',
    'amber-600': '#d97706',
    'amber-300': '#fcd34d',
    'amber-900': '#78350f',
    'amber-100': '#fef3c7',
    'amber-50': '#fffbeb',
    'amber-200': '#fde68a'
} as const;

export type ThemeColor = keyof typeof colorMap;

export const getColor = (name: ThemeColor): string => colorMap[name];
