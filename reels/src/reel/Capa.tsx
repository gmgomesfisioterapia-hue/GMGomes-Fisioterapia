import {AbsoluteFill} from 'remotion';
import {Legenda} from './Legenda';
import {Plano} from './Plano';

// Capa: frame de 1 s do IMG_8635, texto no meio (dentro do recorte 3:4 do perfil).
export const Capa = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<Plano name="IMG_8635 · 1,0 s" arquivo="IMG_8635_tratado.mp4" inicioEmSegundos={1} velocidade={1} zoomLento={false} entradaFrames={0} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
			<Legenda name="Texto da capa" linhaBranca="Vinte e poucos anos e" linhaDourada="reabilitação pulmonar." centroY={960} atraso={0} framesPorPalavra={5} animar={false} saida={0} />
		</AbsoluteFill>
	);
};
