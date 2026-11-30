export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#080B16]"
    >
      {/* Subtle top-left indigo/violet ambient glow */}
      <div
        className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl sm:h-[36rem] sm:w-[36rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 131, 255, 0.38) 0%, rgba(124, 131, 255, 0) 70%)',
        }}
      />

      {/* Subtle top-right cyan radial gradient */}
      <div
        className="absolute top-16 -right-32 h-[24rem] w-[24rem] rounded-full opacity-20 blur-3xl sm:h-[32rem] sm:w-[32rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.34) 0%, rgba(56, 189, 248, 0) 70%)',
        }}
      />

      {/* Subtle mid-lower highlight violet glow */}
      <div
        className="absolute bottom-0 left-1/2 h-[26rem] w-[36rem] -translate-x-1/2 rounded-full opacity-15 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(167, 139, 250, 0.32) 0%, rgba(13, 19, 36, 0) 72%)',
        }}
      />

      {/* Subtle analytical coordinate grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(184, 194, 214, 0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(184, 194, 214, 0.45) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage:
            'radial-gradient(ellipse 80% 65% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 65% at 50% 35%, black 35%, transparent 100%)',
        }}
      />
    </div>
  );
}
