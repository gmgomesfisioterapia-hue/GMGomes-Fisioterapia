import {AbsoluteFill, interpolate, Interactive, useCurrentFrame, useVideoConfig} from 'remotion';

// Queimadura de luz amarelo-alaranjada (film burn) no ponto de corte:
// sobe em 4 frames, cobre a tela no corte e se desfaz.
const QueimaduraInner = ({direcao}: {readonly direcao: string}) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const meio = (durationInFrames - 1) / 2;
	const op = interpolate(frame, [0, meio - 1, meio, meio + 1, durationInFrames - 1], [0, 0.95, 1, 0.95, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const p = frame / Math.max(1, durationInFrames - 1);
	const s = direcao === 'direita' ? -1 : 1;
	const x = 50 + s * interpolate(p, [0, 1], [-45, 45]);
	return (
		<AbsoluteFill>
			{/* Brilho que estoura as luzes da imagem por baixo */}
			<AbsoluteFill
				style={{
					mixBlendMode: 'screen',
					opacity: Math.min(1, op * 1.4),
					background: `radial-gradient(ellipse 70% 90% at ${x}% 40%, rgba(255,214,90,1) 0%, rgba(245,150,40,0.9) 45%, rgba(200,80,20,0.6) 80%, rgba(120,40,10,0.4) 100%)`,
				}}
			/>
			{/* Camada de cor que cobre a tela no pico */}
			<AbsoluteFill
				style={{
					opacity: interpolate(op, [0.5, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
					background: `linear-gradient(${s * 100}deg, #F2A23A 0%, #F6C44A ${30 + p * 20}%, #EDE35E ${60 + p * 15}%, #F4B848 100%)`,
				}}
			/>
		</AbsoluteFill>
	);
};

export const Queimadura = Interactive.create({
	Component: QueimaduraInner,
	layout: 'absolute-fill',
	schema: {
		direcao: {type: 'string', default: 'esquerda', description: 'esquerda ou direita'},
	},
});
