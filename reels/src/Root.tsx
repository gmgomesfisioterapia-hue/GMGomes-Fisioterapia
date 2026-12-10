import {Composition, Folder, Still} from 'remotion';
import {AnuncioCleide} from './anuncio/AnuncioCleide';
import {Capa} from './reel/Capa';
import {ReelVinteEPoucos} from './reel/ReelVinteEPoucos';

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
		</Folder>
	);
};
