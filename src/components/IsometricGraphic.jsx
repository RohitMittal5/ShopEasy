import React from 'react';

function IsometricGraphic() {
  return (
    <div className="isometric-graphic-container">
      <svg
        width="340"
        height="320"
        viewBox="0 0 340 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="isometric-svg"
      >
        {/* Shadow under bottom slab */}
        <ellipse cx="170" cy="275" rx="100" ry="24" fill="#6366f1" opacity="0.15" />

        {/* BOTTOM ISOMETRIC SLAB (Purple 3D Slab) */}
        <g id="bottom-slab">
          {/* 3D Extrusion Side Left */}
          <path
            d="M50,195 L170,250 L170,270 L50,215 Z"
            fill="#4338ca"
          />
          {/* 3D Extrusion Side Right */}
          <path
            d="M170,250 L290,195 L290,215 L170,270 Z"
            fill="#3730a3"
          />
          {/* Top Surface of Bottom Slab */}
          <path
            d="M170,195 L290,140 L170,195 L50,140 Z"
            fill="url(#purpleGrad)"
            stroke="#4f46e5"
            strokeWidth="2"
          />
          {/* Rounded Isometric Top Plate */}
          <path
            d="M170,140 L280,190 L170,240 L60,190 Z"
            fill="url(#purpleGrad)"
            stroke="#818cf8"
            strokeWidth="2"
          />
        </g>

        {/* CONNECTING DASHED VERTICAL LINES */}
        <line x1="60" y1="90" x2="60" y2="190" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="280" y1="90" x2="280" y2="190" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="170" y1="140" x2="170" y2="240" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        <line x1="170" y1="40" x2="170" y2="140" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />

        {/* TOP ISOMETRIC SLAB (Translucent Glass Slab) */}
        <g id="top-slab">
          {/* Glass 3D Extrusion Side Left */}
          <path
            d="M50,95 L170,150 L170,162 L50,107 Z"
            fill="#c7d2fe"
            opacity="0.6"
          />
          {/* Glass 3D Extrusion Side Right */}
          <path
            d="M170,150 L290,95 L290,107 L170,162 Z"
            fill="#a5b4fc"
            opacity="0.6"
          />
          {/* Glass Top Surface */}
          <path
            d="M170,40 L290,95 L170,150 L50,95 Z"
            fill="#ffffff"
            fillOpacity="0.85"
            stroke="#6366f1"
            strokeWidth="2"
          />
          {/* Inner Glass Contour */}
          <path
            d="M170,52 L275,95 L170,138 L65,95 Z"
            fill="#e0e7ff"
            fillOpacity="0.3"
            stroke="#a5b4fc"
            strokeWidth="1"
          />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="purpleGrad" x1="50" y1="140" x2="290" y2="240" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6366f1" />
            <stop offset="1" stopColor="#4f46e5" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default IsometricGraphic;
