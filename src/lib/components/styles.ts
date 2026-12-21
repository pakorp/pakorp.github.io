import type { ChipColor, Tint, Tone } from '#lib/data/data.ts';

// data.ts only names colours; the Tailwind classes live here. They are written out in full so
// Tailwind can find them: it can't see class names that are assembled at runtime.

export interface ToneClasses {
	gradient: string;
	border: string;
	/** Badge icon and label. */
	badge: string;
	subtitle: string;
	description: string;
	/** Captions under images and small headings. */
	hint: string;
	linkHover: string;
}

export const tones: Record<Tone, ToneClasses> = {
	ocean: {
		gradient: 'bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-600',
		border: 'border-cyan-300',
		badge: 'text-blue-900',
		subtitle: 'text-cyan-100',
		description: 'text-cyan-50',
		hint: 'text-cyan-200',
		linkHover: 'hover:text-cyan-100'
	},
	blue: {
		gradient: 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600',
		border: 'border-blue-300',
		badge: 'text-blue-900',
		subtitle: 'text-blue-100',
		description: 'text-blue-50',
		hint: 'text-blue-200',
		linkHover: 'hover:text-blue-100'
	},
	teal: {
		gradient: 'bg-gradient-to-r from-cyan-600 via-teal-600 to-green-600',
		border: 'border-cyan-300',
		badge: 'text-cyan-900',
		subtitle: 'text-cyan-100',
		description: 'text-cyan-50',
		hint: 'text-cyan-200',
		linkHover: 'hover:text-cyan-100'
	},
	sunset: {
		gradient: 'bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600',
		border: 'border-yellow-300',
		badge: 'text-yellow-900',
		subtitle: 'text-yellow-100',
		description: 'text-yellow-50',
		hint: 'text-yellow-200',
		linkHover: 'hover:text-yellow-100'
	},
	amber: {
		gradient: 'bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600',
		border: 'border-amber-300',
		badge: 'text-amber-900',
		subtitle: 'text-amber-100',
		description: 'text-amber-50',
		hint: 'text-amber-200',
		linkHover: 'hover:text-amber-100'
	},
	ember: {
		gradient: 'bg-gradient-to-r from-amber-600 via-orange-500 to-red-600',
		border: 'border-amber-300',
		badge: 'text-amber-900',
		subtitle: 'text-amber-100',
		description: 'text-amber-50',
		hint: 'text-amber-200',
		linkHover: 'hover:text-amber-100'
	}
};

// The projects and certificates cards were drawn from a hand-copied Tailwind 3 palette (hex
// values, gradients blended in sRGB), which is more muted than the Tailwind 4 colours the
// home-page banners use. Kept as it was so those pages look the same; to move them to the
// current palette, delete this table and the `classic` prop of GradientCard.
export const classicTones: Record<Exclude<Tone, 'ocean'>, ToneClasses> = {
	blue: {
		gradient: 'bg-[linear-gradient(to_right,#2563eb,#4f46e5,#9333ea)]',
		border: 'border-[#93c5fd]',
		badge: 'text-[#1e3a8a]',
		subtitle: 'text-[#dbeafe]',
		description: 'text-[#eff6ff]',
		hint: 'text-[#bfdbfe]',
		linkHover: ''
	},
	teal: {
		gradient: 'bg-[linear-gradient(to_right,#0891b2,#0d9488,#16a34a)]',
		border: 'border-[#67e8f9]',
		badge: 'text-[#164e63]',
		subtitle: 'text-[#cffafe]',
		description: 'text-[#ecfeff]',
		hint: 'text-[#a5f3fc]',
		linkHover: ''
	},
	sunset: {
		gradient: 'bg-[linear-gradient(to_right,#eab308,#f97316,#dc2626)]',
		border: 'border-[#fde047]',
		badge: 'text-[#713f12]',
		subtitle: 'text-[#fef9c3]',
		description: 'text-[#fefce8]',
		hint: 'text-[#fef08a]',
		linkHover: ''
	},
	amber: {
		gradient: 'bg-[linear-gradient(to_right,#f59e0b,#eab308,#d97706)]',
		border: 'border-[#fcd34d]',
		badge: 'text-[#78350f]',
		subtitle: 'text-[#fef3c7]',
		description: 'text-[#fffbeb]',
		hint: 'text-[#fde68a]',
		linkHover: ''
	},
	ember: {
		gradient: 'bg-[linear-gradient(to_right,#d97706,#f97316,#dc2626)]',
		border: 'border-[#fcd34d]',
		badge: 'text-[#78350f]',
		subtitle: 'text-[#fef3c7]',
		description: 'text-[#fffbeb]',
		hint: 'text-[#fde68a]',
		linkHover: ''
	}
};

export const chips: Record<ChipColor, string> = {
	'blue-500': 'bg-blue-500 text-white',
	'blue-600': 'bg-blue-600 text-white',
	'blue-700': 'bg-blue-700 text-white',
	'orange-600': 'bg-orange-600 text-white',
	'sky-600': 'bg-sky-600 text-white',
	'purple-600': 'bg-purple-600 text-white',
	'cyan-600': 'bg-cyan-600 text-white',
	'red-600': 'bg-red-600 text-white',
	'indigo-600': 'bg-indigo-600 text-white',
	'green-500': 'bg-green-500 text-gray-900',
	'green-600': 'bg-green-600 text-white',
	'green-700': 'bg-green-700 text-white',
	'gray-800': 'bg-gray-800 text-white',
	'teal-600': 'bg-teal-600 text-white',
	'yellow-500': 'bg-yellow-500 text-gray-900'
};

export const tints: Record<Tint, string> = {
	green: 'bg-gradient-to-r from-emerald-400 to-cyan-400 border-green-300/30',
	amber: 'bg-gradient-to-r from-amber-200 to-yellow-400 border-amber-300/30',
	sky: 'bg-gradient-to-r from-blue-200 to-cyan-200 border-lime-300/30',
	teal: 'bg-gradient-to-r from-teal-200 to-teal-500 border-rose-300/30',
	gold: 'bg-gradient-to-r from-amber-200 to-yellow-400 border-rose-300/30'
};
