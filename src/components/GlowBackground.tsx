export default function GlowBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-[0.06]"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
        style={{
          background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)',
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <line x1="10%" y1="0%" x2="80%" y2="100%" stroke="#38bdf8" strokeWidth="0.5" />
        <line x1="30%" y1="0%" x2="100%" y2="80%" stroke="#38bdf8" strokeWidth="0.5" />
        <line x1="0%" y1="40%" x2="60%" y2="100%" stroke="#38bdf8" strokeWidth="0.5" />
        <line x1="50%" y1="0%" x2="10%" y2="100%" stroke="white" strokeWidth="0.3" />
        <line x1="70%" y1="0%" x2="20%" y2="100%" stroke="white" strokeWidth="0.3" />
        <circle cx="20%" cy="30%" r="150" fill="none" stroke="#38bdf8" strokeWidth="0.4" />
        <circle cx="75%" cy="65%" r="200" fill="none" stroke="#38bdf8" strokeWidth="0.4" />
        <circle cx="50%" cy="50%" r="350" fill="none" stroke="white" strokeWidth="0.3" />
      </svg>
    </div>
  );
}
