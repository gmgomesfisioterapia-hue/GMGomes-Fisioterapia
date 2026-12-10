import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {legendaSans, legendaSerifa} from '../reel/fontes';

type Linha = {
	readonly texto: string;
	readonly estilo: string; // 'sans' (digitada) ou 'serifa' (surge inteira)
	readonly alinhar: string; // 'esquerda' | 'direita' | 'centro'
	// Momento (s, no tempo do trecho) em que cada palavra da linha é falada.
	readonly palavras: number[];
};

type Props = {
	readonly linhas: Linha[];
	readonly centroY: number;
};

const SOMBRA =
	'0 0 26px rgba(0, 0, 0, 0.45), 0 2px 9px rgba(0, 0, 0, 0.55), 0 1px 2px rgba(0, 0, 0, 0.5)';

// Sans: cada letra aparece em sequência durante a palavra (efeito digitado).
const LinhaDigitada = ({linha, fps}: {readonly linha: Linha; readonly fps: number}) => {
	const frame = useCurrentFrame();
	const palavras = linha.texto.split(' ');
	return (
		<>
			{palavras.map((p, pi) => {
				const inicio = (linha.palavras[pi] ?? linha.palavras[linha.palavras.length - 1] ?? 0) * fps;
				const proxima = linha.palavras[pi + 1] !== undefined ? linha.palavras[pi + 1] * fps : inicio + 0.3 * fps;
				const duracao = Math.max(2, Math.min(proxima - inicio, 0.3 * fps));
				const letras = Array.from(p);
				return (
					<span key={pi}>
						{pi > 0 ? ' ' : null}
						{letras.map((l, li) => {
							const t0 = inicio + (li / letras.length) * duracao;
							const op = interpolate(frame, [t0, t0 + 1.5], [0, 1], {
								extrapolateLeft: 'clamp',
								extrapolateRight: 'clamp',
							});
							return (
								<span key={li} style={{opacity: op}}>
									{l}
								</span>
							);
						})}
					</span>
				);
			})}
		</>
	);
};

// Serifa itálica: a linha inteira surge de uma vez (fade + desfoque + leve escala).
const LinhaInteira = ({linha, fps}: {readonly linha: Linha; readonly fps: number}) => {
	const frame = useCurrentFrame();
	const inicio = (linha.palavras[0] ?? 0) * fps;
	const t = interpolate(frame, [inicio, inicio + 5], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	return (
		<span
			style={{
				display: 'inline-block',
				opacity: t,
				filter: t < 1 ? `blur(${((1 - t) * 7).toFixed(2)}px)` : 'none',
				scale: 1.05 - t * 0.05,
			}}
		>
			{linha.texto}
		</span>
	);
};

const LegendaRefInner = ({linhas, centroY}: Props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();
	// Saída: desfoque + fade nos últimos 5 frames
	const s = interpolate(frame, [durationInFrames - 5, durationInFrames - 1], [0, 1], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			<div
				style={{
					position: 'absolute',
					left: -200,
					right: -200,
					top: centroY - 280,
					height: 560,
					opacity: 1 - s,
					background:
						'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.07) 38%, rgba(0,0,0,0.025) 66%, rgba(0,0,0,0) 100%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: '50%',
					top: centroY,
					translate: '-50% -50%',
					display: 'flex',
					flexDirection: 'column',
					opacity: 1 - s,
					filter: s > 0 ? `blur(${(s * 10).toFixed(2)}px)` : 'none',
				}}
			>
				{linhas.map((linha, i) => {
					const serifa = linha.estilo === 'serifa';
					return (
						<div
							key={i}
							style={{
								alignSelf:
									linha.alinhar === 'direita' ? 'flex-end' : linha.alinhar === 'centro' ? 'center' : 'flex-start',
								paddingLeft: linha.alinhar === 'direita' ? 40 : 0,
								paddingRight: linha.alinhar === 'esquerda' ? 40 : 0,
								fontFamily: serifa ? legendaSerifa : legendaSans,
								fontStyle: serifa ? 'italic' : 'normal',
								fontWeight: serifa ? 400 : 600,
								fontSize: serifa ? 76 : 54,
								lineHeight: serifa ? 0.95 : 1.12,
								letterSpacing: serifa ? '0em' : '-0.01em',
								color: '#FFFFFF',
								textShadow: SOMBRA,
								whiteSpace: 'nowrap',
								marginTop: serifa ? -6 : 0,
							}}
						>
							{serifa ? <LinhaInteira linha={linha} fps={fps} /> : <LinhaDigitada linha={linha} fps={fps} />}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
};

export const LegendaRef = Interactive.create({
	Component: LegendaRefInner,
	layout: 'absolute-fill',
	schema: {
		centroY: {
			type: 'number',
			hiddenFromList: false,
			default: 450,
			min: 0,
			max: 1920,
			step: 1,
			description: 'Centro do bloco (y)',
		},
	},
});
