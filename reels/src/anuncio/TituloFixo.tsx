import {interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {legendaSans, legendaSerifa} from '../reel/fontes';

// Título fixo do início: etiqueta dourada com o tema e, logo abaixo,
// a frase-gancho em serifa itálica. Já aparece no primeiro frame
// e some por baixo da queimadura de luz.
const TituloFixoInner = ({
	etiqueta,
	titulo,
	y,
}: {
	readonly etiqueta: string;
	readonly titulo: string;
	readonly y: number;
}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const saida = interpolate(frame, [durationInFrames - 6, durationInFrames - 1], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: y,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				gap: 14,
				opacity: saida,
				filter: `blur(${((1 - saida) * 8).toFixed(2)}px)`,
			}}
		>
			<div
				style={{
					fontFamily: legendaSans,
					fontWeight: 600,
					fontSize: 34,
					color: '#2B1E16',
					backgroundColor: '#E2B868',
					paddingTop: 8,
					paddingBottom: 8,
					paddingLeft: 24,
					paddingRight: 24,
					borderRadius: 999,
					boxShadow: '0 6px 24px rgba(0, 0, 0, 0.25)',
				}}
			>
				{etiqueta}
			</div>
			<div
				style={{
					fontFamily: legendaSerifa,
					fontStyle: 'italic',
					fontSize: 80,
					lineHeight: 1.05,
					color: '#FFFFFF',
					backgroundColor: 'rgba(43, 30, 22, 0.72)',
					paddingTop: 10,
					paddingBottom: 16,
					paddingLeft: 30,
					paddingRight: 30,
					borderRadius: 14,
				}}
			>
				{titulo}
			</div>
		</div>
	);
};

export const TituloFixo = Interactive.create({
	Component: TituloFixoInner,
	layout: 'absolute-fill',
	schema: {
		etiqueta: {type: 'string', default: '', description: 'Etiqueta'},
		titulo: {type: 'string', default: '', description: 'Título'},
		y: {
			type: 'number',
			hiddenFromList: false,
			default: 280,
			min: 0,
			max: 1920,
			step: 1,
			description: 'Topo (y)',
		},
	},
});
