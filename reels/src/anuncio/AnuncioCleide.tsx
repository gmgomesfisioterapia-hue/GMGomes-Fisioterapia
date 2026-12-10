import {AbsoluteFill, Track} from 'remotion';
import {Assinatura} from './Assinatura';
import {Camera} from './Camera';
import {LegendaRef} from './LegendaRef';
import {Queimadura} from './Queimadura';
import {Selo} from './Selo';
import {TituloFixo} from './TituloFixo';

// Anúncio editado no padrão da referência:
// legenda com linha sans digitada letra a letra e linha em serifa itálica
// que surge inteira, linhas acumulando em zigue-zague; queimadura de luz
// nos cortes principais, zoom em corte seco e fundo desfocado na ênfase.
// Tempos das palavras medidos no áudio do vídeo original.
export const AnuncioCleide = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#000000'}}>
			<Camera
				name="Vídeo"
				arquivo="AnuncioCleide.mp4"
				zooms={[
					{em: 0, escala: 1},
					{em: 1.85, escala: 1.12},
					{em: 3.133, escala: 1},
					{em: 5.4, escala: 1.12},
					{em: 8.2, escala: 1},
					{em: 14.44, escala: 1.14},
					{em: 15.64, escala: 1},
					{em: 17.1, escala: 1.12},
					{em: 19.0, escala: 1},
					{em: 20.34, escala: 1.14},
					{em: 21.65, escala: 1},
					{em: 23.44, escala: 1.18},
				]}
				desfoques={[{de: 5.4, ate: 8.2}]}
			/>
			<Track name="Queimadura de luz">
				<Queimadura name="Queimadura (paciente → Gabriel)" from={89} durationInFrames={11} direcao="esquerda" />
				<Queimadura name="Queimadura (Gabriel → exercício)" from={241} durationInFrames={11} direcao="direita" />
				<Queimadura name="Queimadura (volta ao Gabriel)" from={406} durationInFrames={11} direcao="esquerda" />
			</Track>
			<Track name="Legenda">
				<LegendaRef name="“O pulmão ficava mais fechado.”" from={0} durationInFrames={102} centroY={640} linhas={[{texto: "“O pulmão ficava", estilo: 'sans', alinhar: 'esquerda', palavras: [0.08, 0.38, 0.96]}, {texto: "mais fechado.”", estilo: 'serifa', alinhar: 'direita', palavras: [1.85, 2.15]}]} />
				<LegendaRef name="Quando o coração bombeia com menos força," from={102} durationInFrames={58} centroY={450} linhas={[{texto: "Quando o coração", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.32, 0.45]}, {texto: "bombeia", estilo: 'serifa', alinhar: 'direita', palavras: [0.84]}, {texto: "com menos", estilo: 'sans', alinhar: 'esquerda', palavras: [1.36, 1.49]}, {texto: "força,", estilo: 'serifa', alinhar: 'direita', palavras: [1.75]}]} />
				<LegendaRef name="o peito pesa e até respirar cansa." from={160} durationInFrames={88} centroY={450} linhas={[{texto: "o peito pesa e até", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.2, 0.47, 0.75, 0.88]}, {texto: "respirar cansa.", estilo: 'serifa', alinhar: 'direita', palavras: [1.16, 1.57]}]} />
				<LegendaRef name="O remédio cuida do coração." from={248} durationInFrames={48} centroY={1060} linhas={[{texto: "O remédio cuida", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.19, 0.6]}, {texto: "do coração.", estilo: 'serifa', alinhar: 'direita', palavras: [0.86, 1.0]}]} />
				<LegendaRef name="A força e o fôlego que ficaram na cama do hospital," from={296} durationInFrames={90} centroY={450} linhas={[{texto: "A força e o fôlego", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.21, 0.5, 0.65, 0.79]}, {texto: "que ficaram", estilo: 'serifa', alinhar: 'direita', palavras: [1.23, 1.38]}, {texto: "na cama", estilo: 'sans', alinhar: 'esquerda', palavras: [1.82, 1.96]}, {texto: "do hospital,", estilo: 'serifa', alinhar: 'direita', palavras: [2.26, 2.4]}]} />
				<LegendaRef name="isso se treina." from={386} durationInFrames={26} centroY={450} linhas={[{texto: "isso se", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.33]}, {texto: "treina.", estilo: 'serifa', alinhar: 'direita', palavras: [0.46]}]} />
				<LegendaRef name="Sou o Gabriel, fisioterapeuta." from={412} durationInFrames={58} centroY={520} linhas={[{texto: "Sou o Gabriel,", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.23, 0.39]}, {texto: "fisioterapeuta.", estilo: 'serifa', alinhar: 'direita', palavras: [0.72]}]} />
				<LegendaRef name="Zona Leste, Centro e Zona Norte de São Paulo." from={470} durationInFrames={101} centroY={450} linhas={[{texto: "Zona Leste, Centro e", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.46, 0.86, 1.25]}, {texto: "Zona Norte de São Paulo.", estilo: 'serifa', alinhar: 'direita', palavras: [1.45, 1.85, 2.25, 2.44, 2.64]}]} />
				<LegendaRef name="Se alguém da sua família tem problema no coração" from={571} durationInFrames={78} centroY={450} linhas={[{texto: "Se alguém", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.18]}, {texto: "da sua família", estilo: 'serifa', alinhar: 'direita', palavras: [0.54, 0.67, 0.79]}, {texto: "tem problema", estilo: 'sans', alinhar: 'esquerda', palavras: [1.44, 1.59]}, {texto: "no coração", estilo: 'serifa', alinhar: 'direita', palavras: [2.06, 2.21]}]} />
				<LegendaRef name="e anda se cansando pra tudo," from={649} durationInFrames={55} centroY={450} linhas={[{texto: "e anda se cansando", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.21, 0.52, 0.68]}, {texto: "pra tudo,", estilo: 'serifa', alinhar: 'direita', palavras: [1.14, 1.3]}]} />
				<LegendaRef name="me chama no WhatsApp." from={704} durationInFrames={43} centroY={450} linhas={[{texto: "me chama no", estilo: 'sans', alinhar: 'esquerda', palavras: [0.06, 0.18, 0.43]}, {texto: "WhatsApp.", estilo: 'serifa', alinhar: 'direita', palavras: [0.55]}]} />
			</Track>
			<TituloFixo name="Título fixo" from={0} durationInFrames={97} etiqueta="Insuficiência cardíaca" titulo="Ela sentia o peito pesado" y={278} />
			<Assinatura name="Assinatura" from={413} durationInFrames={56} texto="GABRIEL MARTINS · CREFITO-3/277741-F" y={282} />
			<Selo name="Especialidade" from={413} durationInFrames={56} texto="Fisioterapeuta cardiorrespiratório" centroY={350} />
			<Selo name="Nova região" from={510} durationInFrames={57} texto="Nova região: Zona Oeste" centroY={612} />
		</AbsoluteFill>
	);
};
