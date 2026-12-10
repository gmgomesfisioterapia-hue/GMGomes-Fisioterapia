import {AbsoluteFill, Track} from 'remotion';
import {Transicao} from '../reel/Transicao';
import {Assinatura} from './Assinatura';
import {Camera} from './Camera';
import {Selo} from './Selo';
import {Trecho} from './Trecho';

// Anúncio editado no estilo da referência: legenda palavra por palavra
// sincronizada com a fala, zoom de ênfase, desfoque e luz nos cortes.
// Tempos das palavras medidos no áudio do vídeo original.
export const AnuncioCleide = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<Camera
				name="Vídeo"
				arquivo="AnuncioCleide.mp4"
				cortes={[3.133, 8.2, 10.1, 12.0, 13.7]}
				zooms={[
					{em: 0, escala: 1},
					{em: 1.85, escala: 1.08},
					{em: 3.133, escala: 1},
					{em: 5.41, escala: 1.12},
					{em: 8.2, escala: 1},
					{em: 15.64, escala: 1.1},
					{em: 19.0, escala: 1},
					{em: 20.34, escala: 1.12},
					{em: 21.65, escala: 1.04},
					{em: 23.44, escala: 1.16},
				]}
			/>
			<Track name="Luz nos cortes">
				<Transicao name="Luz dourada (paciente → Gabriel)" from={82} durationInFrames={24} estilo="luz-dourada" direcao="esquerda" />
				<Transicao name="Respiro de luz (exercício)" from={238} durationInFrames={16} estilo="respiro" direcao="esquerda" />
				<Transicao name="Luz dourada (volta ao Gabriel)" from={399} durationInFrames={24} estilo="luz-dourada" direcao="direita" />
			</Track>
			<Track name="Legenda">
				<Trecho name="“O peito ficava mais fechado.”" from={0} durationInFrames={98} centroY={470} linhas={[{texto: "“O peito ficava", estilo: 'sans'}, {texto: "mais fechado.”", estilo: 'serifa'}]} palavras={[0.08, 0.38, 0.96, 1.85, 2.15]} />
				<Trecho name="Quando o coração bombeia com menos força," from={98} durationInFrames={64} centroY={470} linhas={[{texto: "Quando o coração bombeia", estilo: 'sans'}, {texto: "com menos força,", estilo: 'serifa'}]} palavras={[0.21, 0.47, 0.6, 0.99, 1.51, 1.64, 1.9]} />
				<Trecho name="o peito pesa e até respirar cansa." from={162} durationInFrames={85} centroY={470} linhas={[{texto: "o peito pesa e até", estilo: 'sans'}, {texto: "respirar cansa.", estilo: 'serifa'}]} palavras={[0.0, 0.14, 0.41, 0.68, 0.82, 1.09, 1.51]} />
				<Trecho name="O remédio cuida do coração." from={247} durationInFrames={48} centroY={1060} linhas={[{texto: "O remédio cuida", estilo: 'sans'}, {texto: "do coração.", estilo: 'serifa'}]} palavras={[0.09, 0.22, 0.63, 0.89, 1.03]} />
				<Trecho name="A força e o fôlego que ficaram" from={295} durationInFrames={54} centroY={470} linhas={[{texto: "A força e o fôlego", estilo: 'sans'}, {texto: "que ficaram", estilo: 'serifa'}]} palavras={[0.09, 0.24, 0.53, 0.68, 0.82, 1.26, 1.41]} />
				<Trecho name="na cama do hospital," from={349} durationInFrames={38} centroY={470} linhas={[{texto: "na cama", estilo: 'sans'}, {texto: "do hospital,", estilo: 'serifa'}]} palavras={[0.05, 0.19, 0.48, 0.63]} />
				<Trecho name="isso se treina." from={387} durationInFrames={22} centroY={470} linhas={[{texto: "isso se", estilo: 'sans'}, {texto: "treina.", estilo: 'serifa'}]} palavras={[0.04, 0.31, 0.44]} />
				<Trecho name="Sou o Gabriel, fisioterapeuta." from={409} durationInFrames={60} centroY={470} linhas={[{texto: "Sou o Gabriel,", estilo: 'sans'}, {texto: "fisioterapeuta.", estilo: 'serifa'}]} palavras={[0.14, 0.31, 0.47, 0.8]} />
				<Trecho name="Zona Leste, Centro e Zona Norte de São Paulo." from={469} durationInFrames={101} centroY={470} linhas={[{texto: "Zona Leste, Centro e", estilo: 'sans'}, {texto: "Zona Norte de São Paulo.", estilo: 'serifa'}]} palavras={[0.08, 0.48, 0.88, 1.27, 1.47, 1.87, 2.27, 2.46, 2.66]} />
				<Trecho name="Se alguém da sua família" from={570} durationInFrames={40} centroY={470} linhas={[{texto: "Se alguém", estilo: 'sans'}, {texto: "da sua família", estilo: 'serifa'}]} palavras={[0.08, 0.2, 0.56, 0.69, 0.81]} />
				<Trecho name="tem problema no coração" from={610} durationInFrames={40} centroY={470} linhas={[{texto: "tem problema", estilo: 'sans'}, {texto: "no coração", estilo: 'serifa'}]} palavras={[0.12, 0.27, 0.74, 0.89]} />
				<Trecho name="e anda se cansando pra tudo," from={650} durationInFrames={53} centroY={470} linhas={[{texto: "e anda se cansando", estilo: 'sans'}, {texto: "pra tudo,", estilo: 'serifa'}]} palavras={[0.05, 0.21, 0.52, 0.67, 1.14, 1.29]} />
				<Trecho name="me chama no WhatsApp." from={703} durationInFrames={52} centroY={470} linhas={[{texto: "me chama no", estilo: 'sans'}, {texto: "WhatsApp.", estilo: 'serifa'}]} palavras={[0.1, 0.22, 0.46, 0.59]} />
			</Track>
			<Assinatura name="Assinatura" from={413} durationInFrames={56} texto="GABRIEL MARTINS · FISIOTERAPEUTA · CREFITO-3/277741-F" y={330} />
			<Selo name="Nova região" from={510} durationInFrames={57} texto="Nova região: Zona Oeste" centroY={612} />
		</AbsoluteFill>
	);
};
