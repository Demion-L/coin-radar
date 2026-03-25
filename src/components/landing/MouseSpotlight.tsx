import { useMousePosition } from '@/hooks/useMousePosition';

export default function MouseSpotlight() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="fixed pointer-events-none z-30"
      style={{
        background: `radial-gradient(circle 900px at ${x}px ${y}px, rgba(152,251,152,0.1) 0%, transparent 50%)`,
        transform: 'translate(-50%, -50%)',
        left: x,
        top: y,
        width: '1200px',
        height: '1200px',
      }}
    />
  );
}
