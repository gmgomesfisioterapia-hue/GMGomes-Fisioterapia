import {AbsoluteFill, interpolate, Sequence, Series, Track, useCurrentFrame} from 'remotion';
import {CartaoFinal} from '../reel/CartaoFinal';
import {Legenda} from '../reel/Legenda';
import {Transicao} from '../reel/Transicao';
import {DataPilula} from '../reel79/DataPilula';
import {Fala} from './Fala';

// Reel falado "Meta do seu pai pra 2027".
// Uma tomada só, com os silêncios e as falas fora do roteiro cortados
// ("Eu entendo", "ficar bom é difícil de saber quando chegou", "Tipo",
// "Então", "no ritmo dele", "Todo mundo vê ele chegando mais perto daquela escada").
// Trechos em corte seco com zoom alternado; luz suave nas trocas de frase.
// 604 frames de fala + cartão de 72 frames entrando em fade de 10 = 666 frames.
const ENTRADA_CARTAO = 594;

const CartaoComFade = () => {
	const frame = useCurrentFrame();
	const opacidade = interpolate(frame, [0, 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{opacity: opacidade}}>
			<CartaoFinal name="Cartão final" style={{backgroundColor: '#2B1E16'}} compacto chamada="" chamadaDourada="" nota="" autorizacao="" />
		</AbsoluteFill>
	);
};

export const ReelMetaPai = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<Series>
				<Series.Sequence name="Fala 1 · 1.92–4.50 s" durationInFrames={77}>
					<Fala name="Trecho 1" arquivo="META-fala.mp4" de={1.92} zoom={1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 2 · 5.80–7.22 s" durationInFrames={43}>
					<Fala name="Trecho 2" arquivo="META-fala.mp4" de={5.8} zoom={1.1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 3 · 11.10–13.66 s" durationInFrames={77}>
					<Fala name="Trecho 3" arquivo="META-fala.mp4" de={11.1} zoom={1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 4a · 14.59–17.52 s" durationInFrames={88}>
					<Fala name="Trecho 4a" arquivo="META-fala.mp4" de={14.59} zoom={1.1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 4b · 17.96–20.46 s" durationInFrames={75}>
					<Fala name="Trecho 4b" arquivo="META-fala.mp4" de={17.96} zoom={1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 5 · 21.07–23.10 s" durationInFrames={61}>
					<Fala name="Trecho 5" arquivo="META-fala.mp4" de={21.07} zoom={1.1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 6 · 25.00–27.36 s" durationInFrames={71}>
					<Fala name="Trecho 6" arquivo="META-fala.mp4" de={25.0} zoom={1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 7a · 29.86–32.28 s" durationInFrames={73}>
					<Fala name="Trecho 7a" arquivo="META-fala.mp4" de={29.86} zoom={1.1} />
				</Series.Sequence>
				<Series.Sequence name="Fala 7b · 32.40–33.70 s" durationInFrames={39}>
					<Fala name="Trecho 7b" arquivo="META-fala.mp4" de={32.4} zoom={1} />
				</Series.Sequence>
			</Series>
			<Track name="Luz nas trocas">
				<Transicao name="Luz no corte 2" from={69} durationInFrames={16} estilo="respiro" direcao="esquerda" />
				<Transicao name="Luz no corte 3" from={112} durationInFrames={16} estilo="respiro" direcao="direita" />
				<Transicao name="Luz no corte 4" from={189} durationInFrames={16} estilo="luz-dourada" direcao="esquerda" />
				<Transicao name="Luz no corte 5" from={352} durationInFrames={16} estilo="respiro" direcao="direita" />
				<Transicao name="Luz no corte 6" from={413} durationInFrames={16} estilo="respiro" direcao="esquerda" />
				<Transicao name="Luz no corte 7" from={484} durationInFrames={16} estilo="luz-dourada" direcao="direita" />
			</Track>
			<Track name="Legendas">
				<Legenda name="Texto 1" from={0} durationInFrames={77} linhaBranca="A meta do seu pai pra 2027 é" linhaDourada="ficar bom?" centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={-1} animar saida={6} />
				<Legenda name="Texto 2" from={77} durationInFrames={43} linhaBranca="É o que" linhaDourada="toda família quer." centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={-1} animar saida={6} />
				<Legenda name="Texto 3" from={120} durationInFrames={77} linhaBranca="Eu gosto de meta que" linhaDourada="dá pra ver acontecendo." centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={-1} animar saida={6} />
				<Legenda name="Texto 4" from={197} durationInFrames={163} linhaBranca="Hoje: cinco degraus e para." linhaDourada="Meta: subir tudo sem parar." centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={90} animar saida={6} />
				<Legenda name="Texto 5" from={360} durationInFrames={61} linhaBranca="Eu começo vendo" linhaDourada="onde ele está hoje." centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={-1} animar saida={6} />
				<Legenda name="Texto 6" from={421} durationInFrames={71} linhaBranca="A cada mês," linhaDourada="a gente confere junto." centroY={1135} atraso={4} framesPorPalavra={4} inicioSegunda={-1} animar saida={6} />
				<Legenda name="Texto 7" from={492} durationInFrames={102} linhaBranca="Qual a meta do seu pai?" linhaDourada="Me manda no direct." centroY={1100} atraso={4} framesPorPalavra={4} inicioSegunda={74} animar saida={0} />
			</Track>
			<DataPilula name="Regiões" from={565} durationInFrames={29} texto="Zona Oeste, Centro e Zona Norte · SP" y={1170} saida={0} />
			<Sequence name="Cartão final" from={ENTRADA_CARTAO} durationInFrames={72}>
				<CartaoComFade />
			</Sequence>
		</AbsoluteFill>
	);
};
