import {AbsoluteFill, Interactive} from 'remotion';
import {legendaSans, serifa, sans} from './fontes';
import {Plano} from './Plano';

// Capa: frame de 1 s do IMG_8635 como fundo escuro e desfocado,
// título em Cormorant creme e palavras-chave numa tarja dourada.
// Todo o texto fica dentro do recorte 3:4 do perfil (y de 240 a 1680).
export const Capa = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#2B1E16'}}>
			{/* Fundo: o próprio vídeo, desfocado e escurecido */}
			<AbsoluteFill style={{filter: 'blur(22px) brightness(0.55) saturate(0.8)', scale: 1.12}}>
				<Plano name="IMG_8635 · 1,0 s (fundo)" arquivo="IMG_8635.mp4" inicioEmSegundos={1} velocidade={1} zoomLento={false} entradaFrames={0} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
			</AbsoluteFill>
			{/* Tom marrom da marca por cima do fundo */}
			<AbsoluteFill style={{backgroundColor: '#2B1E16', opacity: 0.45, mixBlendMode: 'multiply'}} />
			{/* Vinheta suave */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 85% 60% at 50% 50%, rgba(20,13,9,0) 40%, rgba(20,13,9,0.75) 100%)',
				}}
			/>

			<div
				style={{
					position: 'absolute',
					left: 70,
					right: 70,
					top: 240,
					bottom: 240,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					textAlign: 'center',
				}}
			>
				<Interactive.Div
					name="Assinatura"
					style={{
						fontFamily: sans,
						fontWeight: 600,
						fontSize: 24,
						letterSpacing: '0.32em',
						color: 'rgba(240, 232, 219, 0.8)',
						textTransform: 'uppercase',
						marginBottom: 70,
					}}
				>
					Gabriel Martins · Fisioterapia
				</Interactive.Div>
				<Interactive.Div
					name="Título"
					style={{
						fontFamily: serifa,
						fontWeight: 500,
						fontSize: 132,
						lineHeight: 1,
						letterSpacing: '-0.01em',
						color: '#F0E8DB',
						textShadow: '0 4px 30px rgba(0, 0, 0, 0.45)',
					}}
				>
					Vinte e poucos
				</Interactive.Div>
				<Interactive.Div
					name="Título (itálico)"
					style={{
						fontFamily: serifa,
						fontStyle: 'italic',
						fontWeight: 500,
						fontSize: 132,
						lineHeight: 1.05,
						color: '#E2B868',
						textShadow: '0 4px 30px rgba(0, 0, 0, 0.45)',
						marginBottom: 54,
					}}
				>
					anos e
				</Interactive.Div>
				<Interactive.Div
					name="Destaque"
					style={{
						fontFamily: legendaSans,
						fontWeight: 600,
						fontSize: 60,
						lineHeight: 1.15,
						letterSpacing: '-0.01em',
						color: '#2B1E16',
						backgroundColor: '#E2B868',
						paddingTop: 10,
						paddingBottom: 12,
						paddingLeft: 30,
						paddingRight: 30,
						borderRadius: 4,
					}}
				>
					reabilitação pulmonar.
				</Interactive.Div>
				<div
					style={{
						width: 84,
						height: 3,
						borderRadius: 2,
						backgroundColor: '#E2B868',
						marginTop: 70,
						opacity: 0.9,
					}}
				/>
			</div>
		</AbsoluteFill>
	);
};
