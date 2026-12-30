import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {legendaSans, legendaSerifa} from './fontes';

type Props = {
	readonly linhaBranca: string;
	readonly linhaDourada: string;
	readonly centroY: number;
	readonly atraso: number;
	readonly animar: boolean;
	readonly saida: number;
	readonly framesPorPalavra: number;
	readonly inicioSegunda: number;
};

// Estilo de legenda palavra por palavra:
// 1ª linha em sans negrito, 2ª linha em serifa itálica maior, ambas brancas,
// com sombra suave e sem faixa atrás. Cada palavra entra com fade,
// desfoque e uma pequena subida.
const SOMBRA_SANS =
	'0 0 24px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(0, 0, 0, 0.5)';
const SOMBRA_SERIFA =
	'0 0 26px rgba(0, 0, 0, 0.55), 0 2px 10px rgba(0, 0, 0, 0.6), 0 1px 2px rgba(0, 0, 0, 0.45)';

const ALTURA_SANS = 70; // 58 px × 1,2
const ALTURA_SERIFA = 80; // 84 px × 0,95
const ENCAIXE = -4; // a linha em itálico encosta na de cima

const Palavra = ({
	texto,
	inicio,
	animar,
}: {
	readonly texto: string;
	readonly inicio: number;
	readonly animar: boolean;
}) => {
	const frame = useCurrentFrame();
	if (!animar) {
		return <span style={{display: 'inline-block'}}>{texto}</span>;
	}
	const opcoes = {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	} as const;
	const t = interpolate(frame, [inicio, inicio + 7], [0, 1], opcoes);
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

const Linha = ({
	texto,
	primeiraPalavra,
	atraso,
	framesPorPalavra,
	animar,
}: {
	readonly texto: string;
	readonly primeiraPalavra: number;
	readonly atraso: number;
	readonly framesPorPalavra: number;
	readonly animar: boolean;
}) => {
	const palavras = texto.split(' ').filter((p) => p.length > 0);
	return (
		<>
			{palavras.map((p, i) => (
				<span key={`${p}-${i}`}>
					{i > 0 ? ' ' : null}
					<Palavra
						texto={p}
						inicio={atraso + (primeiraPalavra + i) * framesPorPalavra}
						animar={animar}
					/>
				</span>
			))}
		</>
	);
};

const LegendaInner = ({
	linhaBranca,
	linhaDourada,
	centroY,
	atraso,
	animar,
	saida,
	framesPorPalavra,
	inicioSegunda,
}: Props) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const opacidadeSaida =
		animar && saida > 0
			? interpolate(frame, [durationInFrames - saida, durationInFrames - 1], [1, 0], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				})
			: 1;

	const temSegunda = linhaDourada.trim().length > 0;
	const palavrasPrimeira = linhaBranca.split(' ').filter((p) => p.length > 0).length;
	const alturaBloco = temSegunda
		? ALTURA_SANS + ENCAIXE + ALTURA_SERIFA
		: ALTURA_SANS;
	const topoBloco = centroY - alturaBloco / 2;

	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: opacidadeSaida}}>
			<div
				style={{
					position: 'absolute',
					left: 60,
					right: 60,
					top: topoBloco,
					height: ALTURA_SANS,
					textAlign: 'center',
					fontFamily: legendaSans,
					fontWeight: 600,
					fontSize: 58,
					lineHeight: 1.2,
					letterSpacing: '-0.01em',
					color: '#FFFFFF',
					textShadow: SOMBRA_SANS,
					whiteSpace: 'nowrap',
				}}
			>
				<Linha
					texto={linhaBranca}
					primeiraPalavra={0}
					atraso={atraso}
					framesPorPalavra={framesPorPalavra}
					animar={animar}
				/>
			</div>
			{temSegunda ? (
				<div
					style={{
						position: 'absolute',
						left: 40,
						right: 40,
						top: topoBloco + ALTURA_SANS + ENCAIXE,
						height: ALTURA_SERIFA,
						textAlign: 'center',
						fontFamily: legendaSerifa,
						fontStyle: 'italic',
						fontWeight: 400,
						fontSize: 84,
						lineHeight: 0.95,
						color: 'rgba(255, 255, 255, 0.92)',
						textShadow: SOMBRA_SERIFA,
						whiteSpace: 'nowrap',
					}}
				>
					<Linha
						texto={linhaDourada}
						primeiraPalavra={inicioSegunda >= 0 ? 0 : palavrasPrimeira}
						atraso={inicioSegunda >= 0 ? inicioSegunda : atraso}
						framesPorPalavra={framesPorPalavra}
						animar={animar}
					/>
				</div>
			) : null}
		</AbsoluteFill>
	);
};

export const Legenda = Interactive.create({
	Component: LegendaInner,
	layout: 'absolute-fill',
	schema: {
		linhaBranca: {type: 'string', default: '', description: 'Linha em sans negrito'},
		linhaDourada: {type: 'string', default: '', description: 'Linha em serifa itálica'},
		centroY: {
			type: 'number',
			hiddenFromList: false,
			default: 1135,
			min: 0,
			max: 1920,
			step: 1,
			description: 'Centro do bloco (y)',
		},
		atraso: {
			type: 'number',
			hiddenFromList: false,
			default: 6,
			min: 0,
			step: 1,
			integer: true,
			description: 'Frames até a primeira palavra',
		},
		framesPorPalavra: {
			type: 'number',
			hiddenFromList: false,
			default: 5,
			min: 1,
			step: 1,
			integer: true,
			description: 'Frames entre uma palavra e a próxima',
		},
		inicioSegunda: {
			type: 'number',
			hiddenFromList: false,
			default: -1,
			min: -1,
			step: 1,
			integer: true,
			description: 'Frame em que a 2ª linha começa (-1 = logo após a 1ª)',
		},
		saida: {
			type: 'number',
			hiddenFromList: false,
			default: 0,
			min: 0,
			step: 1,
			integer: true,
			description: 'Frames de saída antes do corte',
		},
		animar: {
			type: 'boolean',
			default: true,
			description: 'Animar entrada',
			keyframable: false,
		},
	},
});
