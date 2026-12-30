import {Video} from '@remotion/media';
import {AbsoluteFill, interpolate, Interactive, staticFile, useVideoConfig} from 'remotion';

// Um trecho de fala: pedaço do vídeo original COM a voz,
// com o mesmo tratamento de cor dos outros reels e zoom fixo
// (alternar o zoom entre trechos esconde o pulo do corte seco).
// O volume sobe e desce em 2 frames nas pontas para não estalar.
const GRADE = 'brightness(0.86) contrast(1.08) saturate(0.82)';

const FalaInner = ({arquivo, de, zoom}: {readonly arquivo: string; readonly de: number; readonly zoom: number}) => {
	const {fps, durationInFrames} = useVideoConfig();
	return (
		<AbsoluteFill style={{scale: zoom, transformOrigin: '50% 30%', filter: GRADE}}>
			<Video
				name={arquivo}
				src={staticFile(arquivo)}
				trimBefore={Math.round(de * fps)}
				volume={(f) =>
					Math.min(
						interpolate(f, [0, 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
						interpolate(f, [durationInFrames - 3, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
					)
				}
				objectFit="cover"
				style={{width: '100%', height: '100%'}}
			/>
		</AbsoluteFill>
	);
};

export const Fala = Interactive.create({
	Component: FalaInner,
	layout: 'absolute-fill',
	schema: {
		arquivo: {type: 'string', default: '', description: 'Arquivo'},
		de: {type: 'number', hiddenFromList: false, default: 0, min: 0, step: 0.01, description: 'Início no original (s)'},
		zoom: {type: 'number', hiddenFromList: false, default: 1, min: 1, max: 2, step: 0.01, description: 'Zoom'},
	},
});
