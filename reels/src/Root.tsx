import {Composition, Folder, Still} from 'remotion';
import {AnuncioCleide} from './anuncio/AnuncioCleide';
import {Capa} from './reel/Capa';
import {ReelVinteEPoucos} from './reel/ReelVinteEPoucos';
import {Capa79Anos} from './reel79/Capa79Anos';
import {Reel79Anos} from './reel79/Reel79Anos';
import {CapaEscolhas} from './reelEscolhas/CapaEscolhas';
import {ReelEscolhas} from './reelEscolhas/ReelEscolhas';
import {CapaMetaPai} from './reelMeta/CapaMetaPai';
import {ReelMetaPai} from './reelMeta/ReelMetaPai';

export const RemotionRoot: React.FC = () => {
	return (
		<Folder name="Instagram">
			<Composition
				id="ReelVinteEPoucos"
				component={ReelVinteEPoucos}
				durationInFrames={446}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Still id="Capa" component={Capa} width={1080} height={1920} />
			<Composition
				id="AnuncioCleide"
				component={AnuncioCleide}
				durationInFrames={747}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Composition
				id="Reel79Anos"
				component={Reel79Anos}
				durationInFrames={516}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Still id="Capa79Anos" component={Capa79Anos} width={1080} height={1920} />
			<Composition
				id="ReelEscolhas"
				component={ReelEscolhas}
				durationInFrames={537}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Still id="CapaEscolhas" component={CapaEscolhas} width={1080} height={1920} />
			<Composition
				id="ReelMetaPai"
				component={ReelMetaPai}
				durationInFrames={666}
				fps={30}
				width={1080}
				height={1920}
			/>
			<Still id="CapaMetaPai" component={CapaMetaPai} width={1080} height={1920} />
		</Folder>
	);
};
