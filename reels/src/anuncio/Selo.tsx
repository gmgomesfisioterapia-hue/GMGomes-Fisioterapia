import {Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {legendaSans} from '../reel/fontes';

// Selo dourado: entra com fade e leve escala, sai com fade.
const SeloInner = ({texto, centroY}: {readonly texto: string; readonly centroY: number}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const entrada = interpolate(frame, [0, 8], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const saida = interpolate(frame, [durationInFrames - 5, durationInFrames - 1], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: centroY,
				display: 'flex',
				justifyContent: 'center',
				opacity: entrada * saida,
				translate: `0px ${((1 - entrada) * 16 - 30).toFixed(2)}px`,
				scale: 0.92 + entrada * 0.08,
			}}
		>
			<div
				style={{
					fontFamily: legendaSans,
					fontWeight: 600,
					fontSize: 38,
					color: '#2B1E16',
					backgroundColor: '#E2B868',
					paddingTop: 10,
					paddingBottom: 10,
					paddingLeft: 26,
					paddingRight: 26,
					borderRadius: 999,
					boxShadow: '0 6px 24px rgba(0, 0, 0, 0.3)',
				}}
			>
				{texto}
			</div>
		</div>
	);
};

export const Selo = Interactive.create({
	Component: SeloInner,
	layout: 'absolute-fill',
	schema: {
		texto: {type: 'string', default: '', description: 'Texto'},
		centroY: {
			type: 'number',
			hiddenFromList: false,
			default: 700,
			min: 0,
			max: 1920,
			step: 1,
			description: 'Posição (y)',
		},
	},
});
