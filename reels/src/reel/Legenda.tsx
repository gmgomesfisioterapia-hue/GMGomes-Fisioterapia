import {
	AbsoluteFill,
	Easing,
	interpolate,
	Interactive,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';
import {DOURADO, serifa} from './fontes';

type Props = {
	readonly linhaBranca: string;
	readonly linhaDourada: string;
	readonly centroY: number;
	readonly atraso: number;
	readonly animar: boolean;
	readonly saida: number;
};

const ALTURA_BRANCA = 90; // 78 px × 1,15
const ALTURA_DOURADA = 99; // 86 px × 1,15
const ESPACO = 6;
const SOMBRA = '0 2px 14px rgba(0, 0, 0, 0.45), 0 1px 3px rgba(0, 0, 0, 0.35)';

// Fade + subida de 20 px em 8 frames, começando em `inicio`.
const entrada = (frame: number, inicio: number, animar: boolean) => {
	if (!animar) {
		return {opacity: 1, translate: '0px 0px'};
	}
	const opcoes = {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	} as const;
	return {
		opacity: interpolate(frame, [inicio, inicio + 8], [0, 1], opcoes),
		translate: `0px ${interpolate(frame, [inicio, inicio + 8], [20, 0], opcoes)}px`,
	};
};

const LegendaInner = ({
	linhaBranca,
	linhaDourada,
	centroY,
	atraso,
	animar,
	saida,
}: Props) => {
	const frame = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	// Saída suave do bloco inteiro antes do corte
	const opacidadeSaida =
		animar && saida > 0
			? interpolate(frame, [durationInFrames - saida, durationInFrames - 1], [1, 0], {
					extrapolateLeft: 'clamp',
					extrapolateRight: 'clamp',
				})
			: 1;
	const temDourada = linhaDourada.trim().length > 0;
	const alturaBloco = temDourada
		? ALTURA_BRANCA + ESPACO + ALTURA_DOURADA
		: ALTURA_BRANCA;
	const topoBloco = centroY - alturaBloco / 2;

	const faixa = animar
		? interpolate(frame, [atraso, atraso + 8], [0, 1], {
				extrapolateLeft: 'clamp',
				extrapolateRight: 'clamp',
			})
		: 1;

	return (
		<AbsoluteFill style={{pointerEvents: 'none', opacity: opacidadeSaida}}>
			{/* Faixa escura suave na largura toda, sem caixinha */}
			<div
				style={{
					position: 'absolute',
					left: 0,
					right: 0,
					top: centroY - 200,
					height: 400,
					opacity: faixa,
					background:
						'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0) 100%)',
				}}
			/>
			<div
				style={{
					position: 'absolute',
					left: 80,
					right: 80,
					top: topoBloco,
					height: ALTURA_BRANCA,
					textAlign: 'center',
					fontFamily: serifa,
					fontWeight: 500,
					fontSize: 78,
					lineHeight: 1.15,
					color: '#FFFFFF',
					textShadow: SOMBRA,
					whiteSpace: 'nowrap',
					...entrada(frame, atraso, animar),
				}}
			>
				{linhaBranca}
			</div>
			{temDourada ? (
				<div
					style={{
						position: 'absolute',
						left: 40,
						right: 40,
						top: topoBloco + ALTURA_BRANCA + ESPACO,
						height: ALTURA_DOURADA,
						textAlign: 'center',
						fontFamily: serifa,
						fontStyle: 'italic',
						fontWeight: 600,
						fontSize: 86,
						lineHeight: 1.15,
						color: DOURADO,
						textShadow: SOMBRA,
						whiteSpace: 'nowrap',
						...entrada(frame, atraso + 6, animar),
					}}
				>
					{linhaDourada}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

export const Legenda = Interactive.create({
	Component: LegendaInner,
	layout: 'absolute-fill',
	schema: {
		linhaBranca: {type: 'string', default: '', description: 'Linha branca'},
		linhaDourada: {type: 'string', default: '', description: 'Linha dourada'},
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
			description: 'Frames até a entrada',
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
