import {Video} from '@remotion/media';
import {AbsoluteFill, interpolate, Interactive, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
	readonly arquivo: string;
	// Zoom em corte seco: a partir de cada tempo (s), a escala muda na hora.
	readonly zooms: {readonly em: number; readonly escala: number}[];
	// Trechos (s) com o fundo desfocado para dar ênfase à frase.
	readonly desfoques: {readonly de: number; readonly ate: number}[];
};

const CameraInner = ({arquivo, zooms, desfoques}: Props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const t = frame / fps;

	let escala = 1;
	for (const z of zooms) {
		if (t >= z.em) {
			escala = z.escala;
		}
	}

	let d = 0;
	for (const b of desfoques) {
		d = Math.max(
			d,
			Math.min(
				interpolate(t, [b.de, b.de + 2 / fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
				interpolate(t, [b.ate - 2 / fps, b.ate], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
			),
		);
	}

	return (
		<AbsoluteFill
			style={{
				scale: escala * (1 + d * 0.08),
				transformOrigin: '50% 42%',
				filter: d > 0 ? `blur(${(d * 22).toFixed(2)}px) brightness(${(1 - d * 0.12).toFixed(3)})` : 'none',
			}}
		>
			<Video
				name="Anúncio (vídeo original)"
				src={staticFile(arquivo)}
				volume={(f) => interpolate(f, [durationInFrames - 4, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} objectFit="cover" style={{width: '100%', height: '100%'}} />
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
