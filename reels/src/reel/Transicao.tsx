import {
	AbsoluteFill,
	interpolate,
	Interactive,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

type Props = {
	readonly estilo: string;
	readonly direcao: string;
};

// Camada de luz no ponto de corte (sobreposição: não encurta o reel).
// O desfoque fica nos próprios cortes (Plano); aqui entra só a luz.
const TransicaoInner = ({estilo, direcao}: Props) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const p = interpolate(frame, [0, durationInFrames - 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const pico = Math.sin(Math.PI * p) ** 1.5;

	if (estilo === 'respiro') {
		// Respiro de luz quente: passagem de tempo no mesmo plano
		return (
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 85% 65% at 50% 42%, rgba(255,238,214,1) 0%, rgba(255,228,192,0.65) 45%, rgba(255,220,180,0) 85%)',
					mixBlendMode: 'screen',
					opacity: pico * 0.6,
				}}
			/>
		);
	}

	if (estilo === 'mergulho') {
		// Vinheta escura que fecha e abre: entrada na câmera lenta
		return (
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(20,12,6,0) 30%, rgba(20,12,6,0.9) 100%)',
					opacity: pico,
				}}
			/>
		);
	}

	// Luz dourada atravessando o quadro na diagonal
	const sentido = direcao === 'direita' ? -1 : 1;
	const x = interpolate(p, [0, 1], [-35, 135]);
	const xReal = sentido === 1 ? x : 100 - x;
	const y = interpolate(p, [0, 1], [20, 75]);

	return (
		<AbsoluteFill
			style={{
				mixBlendMode: 'screen',
				opacity: pico,
				background: [
					`radial-gradient(ellipse 60% 40% at ${xReal}% ${y}%, rgba(255,214,140,0.95) 0%, rgba(226,184,104,0.55) 40%, rgba(226,184,104,0) 75%)`,
					`radial-gradient(ellipse 45% 32% at ${xReal - sentido * 18}% ${y + 14}%, rgba(245,150,80,0.7) 0%, rgba(245,150,80,0) 70%)`,
					`radial-gradient(ellipse 30% 22% at ${xReal + sentido * 12}% ${y - 12}%, rgba(255,245,225,0.85) 0%, rgba(255,245,225,0) 70%)`,
				].join(', '),
			}}
		/>
	);
};

export const Transicao = Interactive.create({
	Component: TransicaoInner,
	layout: 'absolute-fill',
	schema: {
		estilo: {
			type: 'string',
			default: 'luz-dourada',
			description: 'respiro, luz-dourada ou mergulho',
		},
		direcao: {
			type: 'string',
			default: 'esquerda',
			description: 'esquerda ou direita (luz dourada)',
		},
	},
});
