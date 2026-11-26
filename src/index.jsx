import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from 'remotion';

const title = "Bring Your Ideas to Life";
const subtitle = "Create stunning programmatic videos with React and Remotion.";

export default function TestComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background gradient animation
  const bgProgress = interpolate(frame, [0, 90], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const titleWords = title.split(" ");

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        color: '#ffffff',
        padding: '0 80px',
        textAlign: 'center',
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, rgba(0,0,0,0) 70%)',
          transform: `scale(${interpolate(frame, [0, 60], [0.8, 1.2], { extrapolateRight: 'clamp' })})`,
          zIndex: 0,
        }}
      />

      {/* Main Title with Staggered Word Reveal */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          fontSize: '76px',
          fontWeight: 800,
          letterSpacing: '-2px',
          lineHeight: 1.1,
          zIndex: 1,
          marginBottom: '24px',
        }}
      >
        {titleWords.map((word, i) => {
          const delay = i * 6;
          const animSpring = spring({
            frame: frame - delay,
            fps,
            config: {
              damping: 12,
              stiffness: 100,
            },
          });

          const opacity = interpolate(animSpring, [0, 1], [0, 1]);
          const translateY = interpolate(animSpring, [0, 1], [40, 0]);

          return (
            <span
              key={i}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
                display: 'inline-block',
                background: i === 3 || i === 4 ? 'linear-gradient(90deg, #c084fc 0%, #f472b6 100%)' : 'none',
                WebkitBackgroundClip: i === 3 || i === 4 ? 'text' : 'unset',
                WebkitTextFillColor: i === 3 || i === 4 ? 'transparent' : 'unset',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>

      {/* Subtitle Fade & Slide Up */}
      {(() => {
        const subSpring = spring({
          frame: frame - 25,
          fps,
          config: {
            damping: 14,
            stiffness: 80,
          },
        });

        const subOpacity = interpolate(subSpring, [0, 1], [0, 1]);
        const subTranslateY = interpolate(subSpring, [0, 1], [30, 0]);

        return (
          <div
            style={{
              fontSize: '28px',
              color: '#94a3b8',
              maxWidth: '800px',
              fontWeight: 400,
              lineHeight: 1.5,
              opacity: subOpacity,
              transform: `translateY(${subTranslateY}px)`,
              zIndex: 1,
            }}
          >
            {subtitle}
          </div>
        );
      })()}
    </AbsoluteFill>
  );
}
