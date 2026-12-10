import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Fontes embutidas em public/fonts (licença OFL), para renderizar sem internet.
const fontes = [
	['Cormorant Garamond', 'cormorant-garamond-latin-500-normal.woff2', '500', 'normal'],
	['Cormorant Garamond', 'cormorant-garamond-latin-500-italic.woff2', '500', 'italic'],
	['Cormorant Garamond', 'cormorant-garamond-latin-600-italic.woff2', '600', 'italic'],
	['Inter', 'inter-latin-400-normal.woff2', '400', 'normal'],
	['Inter', 'inter-latin-600-normal.woff2', '600', 'normal'],
	['Poppins', 'poppins-latin-500-normal.woff2', '500', 'normal'],
	['Poppins', 'poppins-latin-600-normal.woff2', '600', 'normal'],
	['Instrument Serif', 'instrument-serif-latin-400-italic.woff2', '400', 'italic'],
] as const;

for (const [family, arquivo, weight, style] of fontes) {
	loadFont({family, url: staticFile(`fonts/${arquivo}`), weight, style});
}

export const serifa = "'Cormorant Garamond', Georgia, serif";
export const legendaSans = "'Poppins', 'Inter', Helvetica, Arial, sans-serif";
export const legendaSerifa = "'Instrument Serif', 'Cormorant Garamond', Georgia, serif";
export const sans = "'Inter', Helvetica, Arial, sans-serif";

export const DOURADO = '#E2B868';
export const CREME = '#F0E8DB';
export const MARROM = '#2B1E16';
