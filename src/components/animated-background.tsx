export default function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting dot grid */}
      <div
        className="animate-grid-drift absolute -inset-10 opacity-70"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 0)",
          backgroundSize: "30px 30px",
          maskImage: "linear-gradient(to bottom, #000 0%, #000 70%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 70%, transparent 100%)",
        }}
      />

      {/* Moving gradient mesh */}
      <div
        className="animate-drift-1 absolute -top-[20%] -left-[15%] h-[70vmax] w-[70vmax] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--aurora-1) 0%, transparent 62%)",
        }}
      />
      <div
        className="animate-drift-2 absolute -top-[10%] -right-[20%] h-[65vmax] w-[65vmax] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--aurora-2) 0%, transparent 62%)",
        }}
      />
      <div
        className="animate-drift-3 absolute -bottom-[25%] left-[10%] h-[75vmax] w-[75vmax] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--aurora-3) 0%, transparent 62%)",
        }}
      />
      <div
        className="animate-drift-4 absolute bottom-[5%] right-[5%] h-[50vmax] w-[50vmax] rounded-full"
        style={{
          background: "radial-gradient(circle, var(--aurora-1) 0%, transparent 60%)",
        }}
      />

      {/* Subtle rotating conical sheen */}
      <div
        className="animate-spin-slow absolute top-1/2 left-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.18]"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, var(--aurora-2) 60deg, transparent 120deg, var(--aurora-3) 220deg, transparent 300deg)",
        }}
      />

      {/* Floating particles */}
      {[
        { left: "12%", top: "22%", delay: "0s", size: 4 },
        { left: "78%", top: "16%", delay: "3s", size: 3 },
        { left: "62%", top: "68%", delay: "6s", size: 4 },
        { left: "28%", top: "82%", delay: "9s", size: 3 },
        { left: "88%", top: "54%", delay: "12s", size: 3 },
      ].map((particle, index) => (
        <span
          key={index}
          className="animate-particle absolute rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_12px_rgba(129,140,248,0.8)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
