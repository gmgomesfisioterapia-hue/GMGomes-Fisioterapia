import {AbsoluteFill, Interactive} from 'remotion';
import {legendaSans, serifa} from './fontes';
import {Plano} from './Plano';

// Capa: frame de 1 s do IMG_8635 nítido e levemente escurecido,
// título grande em Cormorant e a frase em sans com tarja marrom translúcida.
// Todo o texto fica dentro do recorte 3:4 do perfil (y de 240 a 1680).
export const Capa = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#2B1E16'}}>
			<AbsoluteFill style={{filter: 'brightness(0.78) saturate(0.85) contrast(1.04)'}}>
				<Plano name="IMG_8635 · 1,0 s (fundo)" arquivo="IMG_8635.mp4" inicioEmSegundos={1} velocidade={1} zoomLento={false} entradaFrames={0} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
			</AbsoluteFill>
			{/* Sombra suave atrás do texto, sem caixinha */}
			<AbsoluteFill
				style={{
					background:
						'radial-gradient(ellipse 75% 18% at 50% 50%, rgba(20,13,9,0.45) 0%, rgba(20,13,9,0) 100%)',
				}}
			/>


			<div
				style={{
					position: 'absolute',
					left: 50,
					right: 50,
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
					name="Título"
					style={{
						fontFamily: serifa,
						fontWeight: 500,
						fontSize: 124,
						lineHeight: 1,
						letterSpacing: '-0.02em',
						color: '#F7F2EA',
						textShadow: '0 2px 24px rgba(0, 0, 0, 0.35)',
						marginBottom: 26,
					}}
				>
					Vinte e poucos anos
				</Interactive.Div>
				<Interactive.Div
					name="Frase com tarja"
					style={{
						fontFamily: legendaSans,
						fontWeight: 500,
						fontSize: 54,
						lineHeight: 1.25,
						color: '#F7F2EA',
						backgroundColor: 'rgba(43, 30, 22, 0.72)',
						paddingTop: 4,
						paddingBottom: 6,
						paddingLeft: 18,
						paddingRight: 18,
					}}
				>
					e reabilitação pulmonar.
				</Interactive.Div>
			</div>
		</AbsoluteFill>
	);
};
