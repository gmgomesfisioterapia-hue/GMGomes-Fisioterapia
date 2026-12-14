import {interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';
import {CREME, sans} from '../reel/fontes';

// Pílula escura com a data da gravação, no topo, logo abaixo da área do Instagram.
const DataPilulaInner = ({texto, y, saida}: {readonly texto: string; readonly y: number; readonly saida: number}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const entrada = interpolate(frame, [2, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const fim =
		saida > 0
			? interpolate(frame, [durationInFrames - saida, durationInFrames - 1], [1, 0], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				})
			: 1;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: entrada * fim}}>
			<div
				style={{
					fontFamily: sans,
					fontWeight: 600,
					fontSize: 30,
					letterSpacing: '0.02em',
					color: CREME,
					backgroundColor: 'rgba(43, 30, 22, 0.72)',
					paddingTop: 10,
					paddingBottom: 10,
					paddingLeft: 26,
					paddingRight: 26,
					borderRadius: 999,
				}}
			>
				{texto}
			</div>
		</div>
	);
};

export const DataPilula = Interactive.create({
	Component: DataPilulaInner,
	layout: 'absolute-fill',
	schema: {
		texto: {type: 'string', default: '', description: 'Data'},
		y: {type: 'number', hiddenFromList: false, default: 290, min: 0, max: 1920, step: 1, description: 'Topo (y)'},
		saida: {type: 'number', hiddenFromList: false, default: 0, min: 0, step: 1, integer: true, description: 'Frames de saída'},
	},
});
