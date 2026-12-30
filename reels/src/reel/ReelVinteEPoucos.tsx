import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AbsoluteFill} from 'remotion';
import {CartaoFinal} from './CartaoFinal';
import {Legenda} from './Legenda';
import {Plano} from './Plano';
import {Transicao} from './Transicao';

// 90 + 90 + 51 + 70 + 73 + 72 = 446 frames.
// As transições entre cortes são sobreposições (não encurtam o reel).
// A entrada do cartão final é um fade real de 10 frames; por isso o corte 5
// ocupa 83 frames na série (73 sozinho + 10 sob o fade).
export const ReelVinteEPoucos = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<TransitionSeries name="Cortes">
				<TransitionSeries.Sequence name="1 · Vinte e poucos anos" durationInFrames={90}>
					<Plano name="IMG_8635 · 0,0 s" arquivo="IMG_8635.mp4" inicioEmSegundos={0} velocidade={1} zoomLento entradaFrames={0} entradaTom="neutro" saidaFrames={8} saidaTom="claro" />
					<Legenda name="Texto 1" linhaBranca="Ele tem" linhaDourada="vinte e poucos anos." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={16}>
					<Transicao name="Respiro de luz" estilo="respiro" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="2 · Reabilitação pulmonar" durationInFrames={90}>
					<Plano name="IMG_8635 · corte 2" arquivo="IMG_8635.mp4" inicioEmSegundos={3.8} velocidade={1} zoomLento entradaFrames={8} entradaTom="claro" saidaFrames={11} saidaTom="neutro" />
					<Legenda name="Texto 2" linhaBranca="E tá fazendo" linhaDourada="reabilitação pulmonar." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada" estilo="luz-dourada" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="3 · Na mesma sessão" durationInFrames={51}>
					<Plano name="IMG_8636 · 14,6 s" arquivo="IMG_8636.mp4" inicioEmSegundos={14.6} velocidade={1} zoomLento={false} entradaFrames={11} entradaTom="neutro" saidaFrames={9} saidaTom="escuro" />
					<Legenda name="Texto 3" linhaBranca="Na mesma sessão…" linhaDourada="" centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={18}>
					<Transicao name="Mergulho na câmera lenta" estilo="mergulho" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="4 · Correndo pela sala" durationInFrames={70}>
					<Plano name="IMG_8636 · 20,4 s a 0,6x" arquivo="IMG_8636.mp4" inicioEmSegundos={20.4} velocidade={0.6} zoomLento={false} entradaFrames={9} entradaTom="escuro" saidaFrames={11} saidaTom="neutro" />
					<Legenda name="Texto 4" linhaBranca="…de pé e" linhaDourada="correndo pela sala." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada (volta)" estilo="luz-dourada" direcao="direita" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="5 · Me chama no direct" durationInFrames={83}>
					<Plano name="IMG_8636 · 16,8 s a 0,7x" arquivo="IMG_8636.mp4" inicioEmSegundos={16.8} velocidade={0.7} zoomLento={false} entradaFrames={11} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
					<Legenda name="Texto 5" linhaBranca="Falta de ar em casa?" linhaDourada="Me chama no direct." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={0} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 10})} />
				<TransitionSeries.Sequence name="6 · Cartão final" durationInFrames={72}>
					<CartaoFinal name="Cartão final" style={{backgroundColor: '#2B1E16'}} compacto={false} chamada="" chamadaDourada="" nota="" autorizacao="" />
				</TransitionSeries.Sequence>
			</TransitionSeries>
		</AbsoluteFill>
	);
};
