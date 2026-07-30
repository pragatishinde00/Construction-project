import React from 'react';

interface NexBuildLogoProps {
  className?: string;
  size?: number;
}

export const NexBuildLogo: React.FC<NexBuildLogoProps> = ({ className = 'w-8 h-8', size = 32 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 3D Isometric Cube Container */}
      <g transform="translate(0, 0)">
        {/* TOP FACE */}
        <path
          d="M250 80 L420 170 L250 260 L80 170 Z"
          fill="#1E4D38"
        />
        {/* Top Face Inner Inset Light Box */}
        <path
          d="M330 122 L400 160 L250 240 L250 175 Z"
          fill="#74C69D"
        />
        <path
          d="M250 175 L250 240 L100 160 L170 122 Z"
          fill="#2D6A4F"
        />

        {/* Top Rebar Grid Lines */}
        <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.9">
          <line x1="210" y1="170" x2="270" y2="140" />
          <line x1="230" y1="180" x2="290" y2="150" />
          <line x1="230" y1="140" x2="290" y2="170" />
          <line x1="210" y1="150" x2="270" y2="180" />
        </g>

        {/* LEFT FACE */}
        <path
          d="M70 185 L240 275 L240 460 L70 370 Z"
          fill="#0D2818"
        />
        {/* Left Face Inner Architectural Pattern */}
        <path
          d="M90 200 L130 220 L130 360 L90 340 Z"
          fill="#163828"
        />
        {/* Left Grid Lines at Bottom */}
        <g stroke="#52B788" strokeWidth="5" opacity="0.8">
          <line x1="70" y1="310" x2="160" y2="355" />
          <line x1="70" y1="335" x2="160" y2="380" />
          <line x1="100" y1="295" x2="100" y2="385" />
          <line x1="130" y1="310" x2="130" y2="400" />
        </g>
        {/* Left Circuit Node */}
        <circle cx="160" cy="330" r="10" fill="#52B788" />
        <line x1="160" y1="330" x2="160" y2="280" stroke="#52B788" strokeWidth="5" />

        {/* RIGHT FACE */}
        <path
          d="M260 275 L430 185 L430 370 L260 460 Z"
          fill="#1B4332"
        />
        {/* Right Face Inset Wall & Circuit Block */}
        <path
          d="M270 290 L370 235 L420 260 L320 315 Z"
          fill="#2D6A4F"
        />
        <path
          d="M370 290 L420 265 L420 370 L370 395 Z"
          fill="#40916C"
        />
        
        {/* Right Circuit AI Nodes */}
        <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round">
          <line x1="390" y1="290" x2="390" y2="330" />
          <line x1="390" y1="330" x2="415" y2="345" />
        </g>
        <circle cx="390" cy="290" r="8" fill="#ffffff" />
        <circle cx="415" cy="345" r="8" fill="#ffffff" />

        {/* MAIN ISOMETRIC GAP SEPARATORS */}
        <path
          d="M243 270 L257 270 L257 470 L243 470 Z"
          fill="#FAFBF7"
        />
      </g>
    </svg>
  );
};

export default NexBuildLogo;
