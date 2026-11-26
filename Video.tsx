import { Composition, registerRoot } from 'remotion';
import TestComposition from './src/index';

export const Root = () => {
  return (
    <Composition
      id="TextAnimation"
      component={TestComposition}
      durationInFrames={120}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(Root);
