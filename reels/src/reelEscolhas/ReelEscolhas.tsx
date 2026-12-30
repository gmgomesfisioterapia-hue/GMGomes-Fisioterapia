import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AbsoluteFill} from 'remotion';
import {CartaoFinal} from '../reel/CartaoFinal';
import {Legenda} from '../reel/Legenda';
import {Plano} from '../reel/Plano';
import {Transicao} from '../reel/Transicao';
import {DataPilula} from '../reel79/DataPilula';

// Mesmo modelo do ReelVinteEPoucos e do Reel79Anos.
// 90 + 90 + 90 + 75 + 108 + 84 = 537 frames (17,9 s).
// As transições entre cortes são sobreposições (não encurtam o reel).
// O corte 5 ocupa 118 frames na série (108 sozinho + 10 sob o fade do cartão).
// Os cortes 2 e 5 vieram em HDR com tom frio; foram convertidos para SDR
// e aquecidos com ffmpeg para combinar com os cortes 1, 3 e 4.
export const ReelEscolhas = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<TransitionSeries name="Cortes">
				<TransitionSeries.Sequence name="1 · Esteira de lado" durationInFrames={90}>
					<Plano name="1 · Esteira de lado" arquivo="ESC-1-lado.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={true} entradaFrames={0} entradaTom="neutro" saidaFrames={8} saidaTom="claro" />
					<DataPilula name="Data" texto="21 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 1" linhaBranca="Um dia, você acorda" linhaDourada="e decide cuidar da sua respiração." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={16}>
					<Transicao name="Respiro de luz" estilo="respiro" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="2 · Esteira de costas" durationInFrames={90}>
					<Plano name="2 · Esteira de costas" arquivo="ESC-2-costas.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={true} entradaFrames={8} entradaTom="claro" saidaFrames={11} saidaTom="neutro" />
					<DataPilula name="Data" texto="21 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 2" linhaBranca="No mesmo dia," linhaDourada="procura quem pode te ajudar." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada" estilo="luz-dourada" direcao="esquerda" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="3 · Esteira de lado (2)" durationInFrames={90}>
					<Plano name="3 · Esteira de lado (2)" arquivo="ESC-3-lado2.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={true} entradaFrames={11} entradaTom="neutro" saidaFrames={8} saidaTom="claro" />
					<DataPilula name="Data" texto="21 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 3" linhaBranca="No outro," linhaDourada="começa a reabilitação." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={6} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={16}>
					<Transicao name="Respiro de luz" estilo="respiro" direcao="direita" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="4 · Aparelho" durationInFrames={75}>
					<Plano name="4 · Aparelho" arquivo="ESC-4-aparelho.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={false} entradaFrames={8} entradaTom="claro" saidaFrames={11} saidaTom="neutro" />
					<DataPilula name="Data" texto="21 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 4" linhaBranca="E a cada sessão," linhaDourada="escolhe de novo." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={8} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Overlay durationInFrames={22}>
					<Transicao name="Luz dourada (volta)" estilo="luz-dourada" direcao="direita" />
				</TransitionSeries.Overlay>
				<TransitionSeries.Sequence name="5 · Degrau" durationInFrames={118}>
					<Plano name="5 · Degrau" arquivo="ESC-5-degrau.mp4" inicioEmSegundos={0} velocidade={1} zoomLento={false} entradaFrames={11} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
					<DataPilula name="Data" texto="21 de dezembro" y={290} saida={0} />
					<Legenda name="Texto 5" linhaBranca="Suas escolhas" linhaDourada="te definem." centroY={1135} atraso={6} framesPorPalavra={5} inicioSegunda={-1} animar saida={0} />
				</TransitionSeries.Sequence>
				<TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 10})} />
				<TransitionSeries.Sequence name="6 · Cartão final" durationInFrames={84}>
					<CartaoFinal
						name="Cartão final"
						style={{backgroundColor: '#2B1E16'}}
						compacto={false} chamada="Quer começar?"
						chamadaDourada="Me chama no direct."
						nota="BiPAP com avaliação e ajuste do fisioterapeuta."
						autorizacao="Imagens de 21 de dezembro de 2026, publicadas com autorização."
					/>
				</TransitionSeries.Sequence>
			</TransitionSeries>
		</AbsoluteFill>
	);
};
