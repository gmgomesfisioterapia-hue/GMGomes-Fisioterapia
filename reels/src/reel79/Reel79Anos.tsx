import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AbsoluteFill} from 'remotion';
import {CartaoFinal} from '../reel/CartaoFinal';
import {Legenda} from '../reel/Legenda';
import {Plano} from '../reel/Plano';
import {Transicao} from '../reel/Transicao';
import {DataPilula} from './DataPilula';

// Mesmo modelo do ReelVinteEPoucos.
// 90 + 90 + 90 + 108 + 66 + 72 = 516 frames (17,2 s).
// As transições entre cortes são sobreposições (não encurtam o reel).
// O corte 5 ocupa 76 frames na série (66 sozinho + 10 sob o fade do cartão).
export const Reel79Anos = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<TransitionSeries name="Cortes">
				<TransitionSeries.Sequence name="1 · Máscara" durationInFrames={90}>
					<Plano name="Máscara · 13/11" arquivo="R79-1-mascara.mp4" inicioEmSegundos={0} velocidade={1} zoomLento entradaFrames={0} entradaTom="neutro" saidaFrames={8} saidaTom="claro" />
					<DataPilula name="Data" texto="13 de novembro" y={290} saida={6} />
					<Legenda name="Texto 1" linhaBranca="Ele tem" linhaDourada="79 anos." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={16}>
					<Transicao name="Respiro de luz" estilo="respiro" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="2 · Oxímetro" durationInFrames={90}>
					<Plano name="Oxímetro · 13/11" arquivo="R79-2-oximetro.mp4" inicioEmSegundos={0} velocidade={1} zoomLento entradaFrames={8} entradaTom="claro" saidaFrames={11} saidaTom="neutro" />
					<DataPilula name="Data" texto="13 de novembro" y={290} saida={8} />
					<Legenda name="Texto 2" linhaBranca="No começo, ele não conseguia" linhaDourada="fazer dois exercícios seguidos." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada (quatro semanas)" estilo="luz-dourada" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="3 · Fim da marcha" durationInFrames={90}>
					<Plano name="Marcha · 11/12" arquivo="R79-3-marcha.mp4" inicioEmSegundos={0} velocidade={1} zoomLento entradaFrames={11} entradaTom="neutro" saidaFrames={8} saidaTom="claro" />
					<DataPilula name="Data" texto="11 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 3" linhaBranca="Quatro semanas depois," linhaDourada="fôlego pra marcha..." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={16}>
					<Transicao name="Respiro de luz" estilo="respiro" direcao="direita" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="4 · Senta e levanta" durationInFrames={108}>
					<Plano name="Senta e levanta · 11/12" arquivo="R79-4-senta-levanta.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={false} entradaFrames={8} entradaTom="claro" saidaFrames={11} saidaTom="neutro" />
					<DataPilula name="Data" texto="11 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 4" linhaBranca="...e pro senta e levanta," linhaDourada="um atrás do outro." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada (volta)" estilo="luz-dourada" direcao="direita" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="5 · Sua mão na dele" durationInFrames={76}>
					<Plano name="Mão · 11/12" arquivo="R79-5-mao.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={false} entradaFrames={11} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
					<DataPilula name="Data" texto="11 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 5" linhaBranca="Falta de ar em casa?" linhaDourada="Me chama no direct." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={0} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 10})} />
				<TransitionSeries.Sequence name="6 · Cartão final" durationInFrames={72}>
					<CartaoFinal
						name="Cartão final"
						style={{backgroundColor: '#2B1E16'}}
						compacto={false} chamada="" chamadaDourada="" nota="" autorizacao="Imagens de 13 de novembro e 11 de dezembro de 2026, publicadas com autorização."
					/>
				</TransitionSeries.Sequence>
			</TransitionSeries>
		</AbsoluteFill>
	);
};
