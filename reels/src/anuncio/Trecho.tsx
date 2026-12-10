import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {legendaSans, legendaSerifa} from '../reel/fontes';

type Linha = {readonly texto: string; readonly estilo: string};

type Props = {
	readonly linhas: Linha[];
	// Momento (s, no tempo do trecho) em que cada palavra entra, na ordem.
	readonly palavras: number[];
	readonly centroY: number;
};

const SOMBRA =
	'0 0 28px rgba(0, 0, 0, 0.5), 0 2px 10px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(0, 0, 0, 0.55)';

// Uma tela de legenda no estilo da referência: palavras entram uma a uma,
// na hora em que são faladas (fade, desfoque e pequena subida).
const Palavra = ({texto, inicio}: {readonly texto: string; readonly inicio: number}) => {
	const frame = useCurrentFrame();
	const t = interpolate(frame, [inicio, inicio + 6], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	return (
		<span
			style={{
				display: 'inline-block',
				opacity: t,
				filter: t < 1 ? `blur(${((1 - t) * 8).toFixed(2)}px)` : 'none',
				translate: `0px ${((1 - t) * 14).toFixed(2)}px`,
			}}
		>
			{texto}
		</span>
	);
};

const TrechoInner = ({linhas, palavras, centroY}: Props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	const saida = interpolate(frame, [durationInFrames - 4, durationInFrames - 1], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	const halo = interpolate(frame, [0, 6], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	let indice = 0;
	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: saida}}>
			{/* Halo escuro bem suave atrás do texto (sem caixa) */}
			<div
				style={{
					position: 'absolute',
					left: -200,
					right: -200,
					top: centroY - 260,
					height: 520,
					opacity: halo,
					background:
						'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.26) 0%, rgba(0,0,0,0.16) 35%, rgba(0,0,0,0.06) 65%, rgba(0,0,0,0) 100%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 50,
					right: 50,
					top: centroY,
					translate: '0px -50%',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					textAlign: 'center',
				}}
			>
				{linhas.map((linha, li) => {
					const serifa = linha.estilo === 'serifa';
					const palavrasLinha = linha.texto.split(' ').filter((p) => p.length > 0);
					return (
						<div
							key={li}
							style={{
								fontFamily: serifa ? legendaSerifa : legendaSans,
								fontStyle: serifa ? 'italic' : 'normal',
								fontWeight: serifa ? 400 : 600,
								fontSize: serifa ? 86 : 58,
								lineHeight: serifa ? 0.98 : 1.18,
								letterSpacing: serifa ? '0em' : '-0.01em',
								color: serifa ? 'rgba(255, 255, 255, 0.95)' : '#FFFFFF',
								textShadow: SOMBRA,
								whiteSpace: 'nowrap',
								marginTop: serifa && li > 0 ? -4 : 0,
							}}
						>
							{palavrasLinha.map((p, pi) => {
								const inicio = Math.round((palavras[indice] ?? 0) * fps);
								indice++;
								return (
									<span key={pi}>
										{pi > 0 ? ' ' : null}
										<Palavra texto={p} inicio={inicio} />
									</span>
								);
							})}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

export const Trecho = Interactive.create({
	Component: TrechoInner,
	layout: 'absolute-fill',
	schema: {
		centroY: {
			type: 'number',
			hiddenFromList: false,
			default: 470,
			min: 0,
			max: 1920,
			step: 1,
			description: 'Centro do bloco (y)',
		},
	},
});
