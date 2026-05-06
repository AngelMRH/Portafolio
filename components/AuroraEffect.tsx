'use client'

/*
  Fondo puramente CSS — sin canvas, sin WebGL, sin reacción al mouse.
  4 óvalos con radial-gradient y animaciones keyframe independientes.
*/
export function AuroraEffect() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <style>{`
        @keyframes drift1 {
          0%,100% { transform: translate(0px,   0px)   scale(1);    }
          33%      { transform: translate(40px, -30px)  scale(1.05); }
          66%      { transform: translate(-20px, 20px)  scale(0.97); }
        }
        @keyframes drift2 {
          0%,100% { transform: translate(0px,   0px)   scale(1);    }
          40%      { transform: translate(-50px, 35px)  scale(1.08); }
          70%      { transform: translate(25px, -20px)  scale(0.95); }
        }
        @keyframes drift3 {
          0%,100% { transform: translate(0px,   0px)   scale(1);    }
          50%      { transform: translate(30px,  40px)  scale(1.06); }
        }
        @keyframes drift4 {
          0%,100% { transform: translate(0px,   0px)   scale(1);    }
          45%      { transform: translate(-35px,-25px)  scale(1.04); }
          80%      { transform: translate(15px,  30px)  scale(0.96); }
        }
        .aurora-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(72px);
          will-change: transform;
        }
      `}</style>

      {/* Amber — arriba-izquierda */}
      <div className="aurora-blob" style={{
        width: '65vw', height: '55vh',
        top: '-10vh', left: '-10vw',
        background: 'radial-gradient(ellipse, rgba(251,191,36,0.22) 0%, transparent 70%)',
        animation: 'drift1 18s ease-in-out infinite',
      }} />

      {/* Slate-azul — centro-derecha */}
      <div className="aurora-blob" style={{
        width: '60vw', height: '60vh',
        top: '20vh', right: '-15vw',
        background: 'radial-gradient(ellipse, rgba(148,163,184,0.18) 0%, transparent 70%)',
        animation: 'drift2 22s ease-in-out infinite',
      }} />

      {/* Dorado cálido — centro-abajo */}
      <div className="aurora-blob" style={{
        width: '55vw', height: '50vh',
        bottom: '-5vh', left: '20vw',
        background: 'radial-gradient(ellipse, rgba(217,119,6,0.13) 0%, transparent 70%)',
        animation: 'drift3 26s ease-in-out infinite',
      }} />

      {/* Violeta suave — arriba-derecha */}
      <div className="aurora-blob" style={{
        width: '45vw', height: '45vh',
        top: '5vh', left: '50vw',
        background: 'radial-gradient(ellipse, rgba(196,181,253,0.12) 0%, transparent 70%)',
        animation: 'drift4 20s ease-in-out infinite',
      }} />
    </div>
  )
}
