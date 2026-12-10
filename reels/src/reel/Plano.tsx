import {Video} from '@remotion/media';
import {
	AbsoluteFill,
	interpolate,
	Interactive,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from 'remotion';

type Props = {
	readonly arquivo: string;
	readonly inicioEmSegundos: number;
	readonly velocidade: number;
	readonly zoomLento: boolean;
	readonly entradaFrames: number;
	readonly entradaTom: string;
	readonly saidaFrames: number;
	readonly saidaTom: string;
};

// Intensidade 0 → 1 nas pontas do corte (pico exatamente no corte).
const curva = (x: number) => Math.sin((Math.PI / 2) * x) ** 1.5;

// Tratamento de cor mais escuro e fechado (estilo da referência),
// para a legenda branca ler bem sem faixa atrás.
const GRADE = 'brightness(0.82) contrast(1.1) saturate(0.78)';

const filtroDoTom = (intensidade: number, tom: string) => {
	if (intensidade <= 0) {
		return GRADE;
	}
	return `${GRADE} ${filtroTransicao(intensidade, tom)}`;
};

const filtroTransicao = (intensidade: number, tom: string) => {
	const blur = `blur(${(intensidade * 16).toFixed(2)}px)`;
	if (tom === 'claro') {
		return `${blur} brightness(${(1 + intensidade * 0.45).toFixed(3)})`;
	}
	if (tom === 'escuro') {
		return `${blur} brightness(${(1 - intensidade * 0.45).toFixed(3)}) saturate(${(1 - intensidade * 0.3).toFixed(3)})`;
	}
	return `${blur} brightness(${(1 + intensidade * 0.12).toFixed(3)})`;
};

// Um corte de vídeo: o trecho do arquivo original, sem áudio,
// com zoom lento opcional (1,00 → 1,05) ao longo do corte.
const PlanoInner = ({
	arquivo,
	inicioEmSegundos,
	velocidade,
	zoomLento,
	entradaFrames,
	entradaTom,
	saidaFrames,
	saidaTom,
}: Props) => {
	const frame = useCurrentFrame();
	const {fps, durationInFrames} = useVideoConfig();

	const intEntrada =
		entradaFrames > 0
			? curva(interpolate(frame, [0, entradaFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
			: 0;
	const intSaida =
		saidaFrames > 0
			? curva(interpolate(frame, [durationInFrames - saidaFrames, durationInFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}))
			: 0;
	const intensidade = Math.max(intEntrada, intSaida);
	const tom = intEntrada >= intSaida ? entradaTom : saidaTom;
	const zoomBase = zoomLento
		? interpolate(frame, [0, durationInFrames], [1, 1.05], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
		: 1;

	return (
		<AbsoluteFill
			style={{
				// Leve aproximação durante o desfoque esconde as bordas suavizadas
				scale: zoomBase * (1 + intensidade * 0.06),
				filter: filtroDoTom(intensidade, tom),
			}}
		>
			<Video
				name={arquivo}
				src={staticFile(arquivo)}
				trimBefore={Math.round(inicioEmSegundos * fps)}
				playbackRate={velocidade}
				muted
				objectFit="cover"
				style={{width: '100%', height: '100%'}}
			/>
		</AbsoluteFill>
	);
};

export const Plano = Interactive.create({
	Component: PlanoInner,
	layout: 'absolute-fill',
	schema: {
		arquivo: {type: 'string', default: 'IMG_8635.mp4', description: 'Arquivo'},
		inicioEmSegundos: {
			type: 'number',
			hiddenFromList: false,
			default: 0,
			min: 0,
			step: 0.1,
			description: 'Início no vídeo original (s)',
		},
		velocidade: {
			type: 'number',
			hiddenFromList: false,
			default: 1,
			min: 0.1,
			max: 4,
			step: 0.05,
			description: 'Velocidade',
		},
		entradaFrames: {
			type: 'number',
			hiddenFromList: false,
			default: 0,
			min: 0,
			step: 1,
			integer: true,
			description: 'Frames de desfoque na entrada',
		},
		entradaTom: {type: 'string', default: 'neutro', description: 'Tom da entrada: claro, escuro ou neutro'},
		saidaFrames: {
			type: 'number',
			hiddenFromList: false,
			default: 0,
			min: 0,
			step: 1,
			integer: true,
			description: 'Frames de desfoque na saída',
		},
		saidaTom: {type: 'string', default: 'neutro', description: 'Tom da saída: claro, escuro ou neutro'},
		zoomLento: {
			type: 'boolean',
			default: false,
			description: 'Zoom lento 1,00 → 1,05',
			keyframable: false,
		},
	},
});
