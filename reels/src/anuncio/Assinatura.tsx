import {interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {sans} from '../reel/fontes';

const AssinaturaInner = ({texto, y}: {readonly texto: string; readonly y: number}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const op = Math.min(
		interpolate(frame, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
		interpolate(frame, [durationInFrames - 5, durationInFrames - 1], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
	);
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: y,
				textAlign: 'center',
				fontFamily: sans,
				fontWeight: 600,
				fontSize: 22,
				letterSpacing: '0.28em',
				color: 'rgba(255, 255, 255, 0.92)',
				textShadow: '0 1px 10px rgba(0, 0, 0, 0.6)',
				opacity: op,
			}}
		>
			{texto}
		</div>
	);
};

export const Assinatura = Interactive.create({
	Component: AssinaturaInner,
	layout: 'absolute-fill',
	schema: {
		texto: {type: 'string', default: '', description: 'Texto'},
		y: {type: 'number', hiddenFromList: false, default: 330, min: 0, max: 1920, step: 1, description: 'Posição (y)'},
	},
});
