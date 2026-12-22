export default function handler(req, res) {
  const startMs = Date.parse("2025-06-04T00:00:00+09:00");
  const endMs = Date.parse("2030-06-03T23:59:59+09:00");
  const nowMs = Date.now();

  const diffSec = Math.max(0, Math.floor((endMs - nowMs) / 1000));
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const minutes = Math.floor((diffSec % 3600) / 60);
  const seconds = diffSec % 60;

  const pad = (n) => String(n).padStart(2, "0");
  const timerText = `${days}일 ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;

  const total = Math.max(1, endMs - startMs);
  const progress = Math.min(100, Math.max(0, ((nowMs - startMs) / total) * 100));
  const barWidth = Math.round((660 * progress) / 100);

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="250" viewBox="0 0 800 250">
  <rect x="0" y="0" width="800" height="250" rx="18" fill="#0b1020" />
  <rect x="6" y="6" width="788" height="238" rx="14" fill="none" stroke="#263354" stroke-width="3" />

  <text x="400" y="62" text-anchor="middle" fill="#93c5fd" font-family="sans-serif" font-size="24" font-weight="bold">
    제21대 대통령 임기 남은 시간 (KST)
  </text>

  <text x="400" y="138" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="60" font-weight="bold">
    ${timerText}
  </text>

  <rect x="70" y="172" width="660" height="18" rx="9" fill="#1e293b" />
  <rect x="70" y="172" width="${barWidth}" height="18" rx="9" fill="#3b82f6" />

  <text x="400" y="220" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="16">
    진행률: ${progress.toFixed(4)}%  |  새로고침 시 갱신
  </text>
</svg>`.trim();

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.status(200).send(svg);
}
