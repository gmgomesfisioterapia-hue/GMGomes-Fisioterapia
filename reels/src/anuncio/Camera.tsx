import {Video} from '@remotion/media';
import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

type Props = {
	readonly arquivo: string;
	// Cortes do vídeo original (s): ganham um desfoque rápido.
	readonly cortes: number[];
	// Zoom de ênfase: a partir de cada tempo (s), a escala muda.
	readonly zooms: {readonly em: number; readonly escala: number}[];
};

// O vídeo inteiro com o áudio original, zoom de ênfase entre frases
// e desfoque nos cortes.
const CameraInner = ({arquivo, cortes, zooms}: Props) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;

	// Zoom: troca rápida (3 frames) para a nova escala + leve deriva contínua.
	let escala = 1;
	let inicioAtual = 0;
	for (let i = 0; i < zooms.length; i++) {
		const z = zooms[i];
		if (t >= z.em) {
			const anterior = i > 0 ? zooms[i - 1].escala : 1;
			escala = interpolate(t, [z.em, z.em + 3 / fps], [anterior, z.escala], {
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
				easing: Easing.bezier(0.33, 1, 0.68, 1),
			});
			inicioAtual = z.em;
		}
	}
	const deriva = 1 + Math.min(t - inicioAtual, 4) * 0.006;

	// Desfoque nos cortes: pico de 16 px exatamente no corte, ±5 frames.
	let desfoque = 0;
	for (const c of cortes) {
		const d = Math.abs(t - c) * fps;
		if (d < 5) {
			desfoque = Math.max(desfoque, Math.cos((d / 5) * (Math.PI / 2)) ** 1.5);
		}
	}

	return (
		<AbsoluteFill
			style={{
				scale: escala * deriva * (1 + desfoque * 0.06),
				transformOrigin: '50% 45%',
				filter: desfoque > 0 ? `blur(${(desfoque * 16).toFixed(2)}px) brightness(${(1 + desfoque * 0.12).toFixed(3)})` : 'none',
			}}
		>
			<Video name="Anúncio (vídeo original)" src={staticFile(arquivo)} objectFit="cover" style={{width: '100%', height: '100%'}} />
		</AbsoluteFill>
	);
};

export const Camera = Interactive.create({
	Component: CameraInner,
	layout: 'absolute-fill',
	schema: {
		arquivo: {type: 'string', default: 'AnuncioCleide.mp4', description: 'Arquivo'},
	},
});
