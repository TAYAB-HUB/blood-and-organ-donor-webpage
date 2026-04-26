import { useEffect, useRef } from 'react';

export default function OfflineGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    let W = canvas.width = canvas.offsetWidth;
    let H = canvas.height = Math.round(W * 0.55);
    canvas.style.height = H + 'px';

    let bullets: any[] = [], meteors: any[] = [], particles: any[] = [];
    let stars: any[] = [];
    let score = 0, lives = 3, frame = 0, shootCooldown = 0;
    let lastMeteor = 0, meteorInterval = 1200;
    let gameOver = false;
    let animId = 0;

    const ship = { x: W / 2, y: H - 80, w: 22, h: 28 };

    for (let i = 0; i < 80; i++)
      stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + 0.3, speed: Math.random() * 0.3 + 0.1 });

    const scoreEl = document.getElementById('og-score');
    const livesEl = document.getElementById('og-lives');

    function genPoints(r: number) {
      const pts = [];
      const n = Math.floor(Math.random() * 4) + 7;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        pts.push([Math.cos(a) * r * (0.7 + Math.random() * 0.4), Math.sin(a) * r * (0.7 + Math.random() * 0.4)]);
      }
      return pts;
    }

    function spawnMeteor() {
      const r = Math.random() * 18 + 12;
      meteors.push({ x: r + Math.random() * (W - r * 2), y: -r, r, vy: Math.random() * 2 + 1.5, vx: (Math.random() - 0.5) * 1.5, rot: 0, rotSpeed: (Math.random() - 0.5) * 0.06, pts: genPoints(r) });
    }

    function explode(x: number, y: number, color: string) {
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2, spd = Math.random() * 4 + 1;
        particles.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, color, r: Math.random() * 2 + 1 });
      }
    }

    function drawShip(x: number, y: number) {
      ctx.save(); ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -ship.h); ctx.lineTo(ship.w, ship.h * 0.4);
      ctx.lineTo(ship.w * 0.5, ship.h * 0.2); ctx.lineTo(-ship.w * 0.5, ship.h * 0.2);
      ctx.lineTo(-ship.w, ship.h * 0.4); ctx.closePath();
      ctx.fillStyle = '#e0e0e0'; ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -ship.h * 0.5); ctx.lineTo(ship.w * 0.35, ship.h * 0.1); ctx.lineTo(-ship.w * 0.35, ship.h * 0.1);
      ctx.closePath(); ctx.fillStyle = '#60aaff'; ctx.fill();
      if (frame % 3 < 2) {
        const g = ctx.createLinearGradient(0, ship.h * 0.45, 0, ship.h * 1.1);
        g.addColorStop(0, '#ff9900'); g.addColorStop(1, 'rgba(255,60,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-ship.w * 0.35, ship.h * 0.2); ctx.lineTo(ship.w * 0.35, ship.h * 0.2); ctx.lineTo(0, ship.h * 1.0);
        ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }

    function restart() {
      bullets = []; meteors = []; particles = [];
      score = 0; lives = 3; frame = 0; gameOver = false;
      lastMeteor = 0; meteorInterval = 1200;
      if (scoreEl) scoreEl.textContent = '0';
      if (livesEl) livesEl.textContent = '♥ ♥ ♥';
      loop();
    }

    function endGame() {
      gameOver = true;
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center';
      ctx.font = 'bold 28px monospace'; ctx.fillText('GAME OVER', W / 2, H / 2 - 20);
      ctx.font = '16px monospace'; ctx.fillStyle = '#aaa';
      ctx.fillText('Score: ' + score, W / 2, H / 2 + 10);
      ctx.fillText('Click to restart', W / 2, H / 2 + 36);
    }

    function loop() {
      if (gameOver) return;
      animId = requestAnimationFrame(loop);
      frame++;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);

      for (const s of stars) {
        s.y += s.speed; if (s.y > H) s.y = 0;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill();
      }

      const now = performance.now();
      if (now - lastMeteor > meteorInterval) {
        spawnMeteor(); lastMeteor = now;
        meteorInterval = Math.max(500, meteorInterval - 8);
      }
      if (shootCooldown > 0) shootCooldown--;

      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]; b.y += b.vy;
        if (b.y < -10) { bullets.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe060'; ctx.fill();
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx; m.y += m.vy; m.rot += m.rotSpeed;
        if (m.y > H + m.r * 2) {
          meteors.splice(i, 1); lives--;
          if (livesEl) livesEl.textContent = ['♥ ♥ ♥', '♥ ♥', '♥', ''][Math.max(0, lives)];
          if (lives <= 0) { endGame(); return; }
          continue;
        }
        ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.rot);
        ctx.beginPath();
        ctx.moveTo(m.pts[0][0], m.pts[0][1]);
        for (let j = 1; j < m.pts.length; j++) ctx.lineTo(m.pts[j][0], m.pts[j][1]);
        ctx.closePath();
        ctx.fillStyle = '#888'; ctx.strokeStyle = '#aaa'; ctx.lineWidth = 1.5;
        ctx.fill(); ctx.stroke(); ctx.restore();

        for (let j = bullets.length - 1; j >= 0; j--) {
          const b = bullets[j];
          const dx = b.x - m.x, dy = b.y - m.y;
          if (Math.sqrt(dx * dx + dy * dy) < m.r + b.r) {
            explode(m.x, m.y, '#aaa');
            meteors.splice(i, 1); bullets.splice(j, 1);
            score += Math.round(m.r);
            if (scoreEl) scoreEl.textContent = String(score);
            break;
          }
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        const dx = m.x - ship.x, dy = m.y - (ship.y - ship.h * 0.3);
        if (Math.sqrt(dx * dx + dy * dy) < m.r + ship.w * 0.7) {
          explode(ship.x, ship.y, '#60aaff');
          meteors.splice(i, 1); lives--;
          if (livesEl) livesEl.textContent = ['♥ ♥ ♥', '♥ ♥', '♥', ''][Math.max(0, lives)];
          if (lives <= 0) { endGame(); return; }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.04;
        p.vx *= 0.97; p.vy *= 0.97;
        if (p.life <= 0) { particles.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,180,180,${p.life})`; ctx.fill();
      }

      drawShip(ship.x, ship.y);
    }

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      ship.x = e.clientX - rect.left;
      ship.x = Math.max(ship.w, Math.min(W - ship.w, ship.x));
    });

    canvas.addEventListener('touchmove', e => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      ship.x = e.touches[0].clientX - rect.left;
      ship.x = Math.max(ship.w, Math.min(W - ship.w, ship.x));
    }, { passive: false });

    canvas.addEventListener('click', () => {
      if (gameOver) { restart(); return; }
      if (shootCooldown > 0) return;
      bullets.push({ x: ship.x, y: ship.y - ship.h / 2, vy: -14, r: 3.5 });
      shootCooldown = 8;
    });

    loop();

    gameRef.current = { stop: () => cancelAnimationFrame(animId) };
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <div className="text-center mb-6">
        <h1 className="text-white text-3xl font-bold font-mono mb-2">No Internet</h1>
        <p className="text-gray-400 text-sm font-mono">Play while you wait for connection to restore</p>
      </div>

      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center px-1 mb-2">
          <span className="text-white text-sm font-mono">SCORE: <span id="og-score">0</span></span>
          <span className="text-gray-500 text-xs font-mono hidden sm:block">MOVE MOUSE · CLICK TO SHOOT</span>
          <span className="text-white text-sm font-mono">LIVES: <span id="og-lives">♥ ♥ ♥</span></span>
        </div>
        <canvas
          ref={canvasRef}
          style={{ display: 'block', width: '100%', cursor: 'none', borderRadius: '12px' }}
        />
      </div>

      <p className="text-gray-600 text-xs font-mono mt-6">Checking connection every 5 seconds...</p>
    </div>
  );
}