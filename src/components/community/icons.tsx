import {
  BookOpen,
  CalendarDays,
  Hammer,
  Leaf,
  Sprout,
  Refrigerator,
  Rows3,
  Thermometer,
  Waves,
} from "lucide-react";
import type { Team } from "@/domain/community/types";
const icons = {
  book: BookOpen,
  sprout: Sprout,
  calendar: CalendarDays,
  hammer: Hammer,
  leaf: Leaf,
};
export function TeamIcon({
  name,
  size = 30,
}: {
  name: Team["icon"];
  size?: number;
}) {
  const Icon = icons[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
export function ImprovementIcon({
  name,
  size = 25,
}: {
  name: "thermometer" | "fridge" | "blinds" | "water";
  size?: number;
}) {
  const Icon = {
    thermometer: Thermometer,
    fridge: Refrigerator,
    blinds: Rows3,
    water: Waves,
  }[name];
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
export function Lotus({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      aria-hidden="true"
    >
      <path d="M50 67C27 53 24 31 50 6c26 25 23 47 0 61Z" />
      <path d="M50 67C25 67 11 51 15 23c27 2 38 21 35 44ZM50 67c25 0 39-16 35-44-27 2-38 21-35 44Z" />
      <path d="M50 67C27 80 10 69 3 52c21-15 38-7 47 15Zm0 0c23 13 40 2 47-15-21-15-38-7-47 15Z" />
      <path d="M50 67V28" />
    </svg>
  );
}
export function Botanical() {
  return (
    <svg
      className="botanical"
      viewBox="0 0 240 270"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M51 270C83 219 103 162 122 42M82 220l-48-43m62 7 59-42m-46-10-37-38m43 2 39-37m-55 105-51-20m42 58 76-22"
        stroke="#8d9670"
        strokeWidth="2"
      />
      {[
        [122, 40],
        [34, 174],
        [155, 141],
        [71, 92],
        [156, 57],
        [49, 141],
        [166, 180],
        [105, 115],
        [80, 220],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y}
          rx="7"
          ry="14"
          fill="#b9bea0"
          transform={`rotate(${i % 2 ? -40 : 35} ${x} ${y})`}
        />
      ))}
      <path d="M0 235c85-20 114 37 240 2v33H0Z" fill="#d9ddc9" />
      <path d="M0 262c90-48 141 21 240-10v18H0Z" fill="#b3bc99" />
    </svg>
  );
}
