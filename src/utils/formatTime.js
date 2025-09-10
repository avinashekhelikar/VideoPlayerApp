export const formatTime = seconds => {
  const s = Math.max(0, Math.floor(seconds % 60));
  const m = Math.max(0, Math.floor((seconds / 60) % 60));
  const h = Math.max(0, Math.floor(seconds / 3600));
  const pad2 = num => String(num).padStart(2, '0');
  return h > 0 ? `${h}:${pad2(m)}:${pad2(s)}` : `${m}:${pad2(s)}`;
};
