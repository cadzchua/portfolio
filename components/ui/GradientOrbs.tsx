export default function GradientOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Top-left purple orb */}
      <div
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl animate-orb-pulse"
        style={{ background: "rgba(183, 137, 250, 0.18)" }}
      />
      {/* Top-right cyan orb */}
      <div
        className="absolute -top-20 right-0 w-[400px] h-[400px] rounded-full blur-3xl animate-orb-pulse"
        style={{
          background: "rgba(0, 212, 255, 0.12)",
          animationDelay: "-5s",
        }}
      />
      {/* Middle-left purple */}
      <div
        className="absolute top-[40%] -left-20 w-[450px] h-[450px] rounded-full blur-3xl animate-orb-pulse"
        style={{
          background: "rgba(183, 137, 250, 0.10)",
          animationDelay: "-9s",
        }}
      />
      {/* Bottom-right cyan */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-3xl animate-orb-pulse"
        style={{
          background: "rgba(0, 212, 255, 0.10)",
          animationDelay: "-3s",
        }}
      />
    </div>
  );
}
