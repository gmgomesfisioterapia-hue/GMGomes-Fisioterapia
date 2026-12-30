import {AbsoluteFill, Interactive} from 'remotion';
import {legendaSans, serifa} from '../reel/fontes';
import {Plano} from '../reel/Plano';

// Capa do reel da meta do seu pai, no mesmo estilo da capa anterior: frame do rosto, texto no meio para caber no corte da grade nítido e levemente escurecido,
// título grande em Cormorant e a frase em sans com tarja marrom translúcida.
// Todo o texto fica dentro do recorte 3:4 do perfil (y de 240 a 1680).
export const CapaMetaPai = () => {
	return (
		<AbsoluteFill style={{backgroundColor: '#2B1E16'}}>
			<AbsoluteFill style={{filter: 'brightness(0.78) saturate(0.85) contrast(1.04)'}}>
				<Plano name="Rosto · 1,2 s (fundo)" arquivo="META-fala.mp4" inicioEmSegundos={1.2} velocidade={1} zoomLento={false} entradaFrames={0} entradaTom="neutro" saidaFrames={0} saidaTom="neutro" />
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
					A meta do seu pai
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
					pra 2027 é ficar bom?
				</Interactive.Div>
			</div>
		</AbsoluteFill>
	);
};
