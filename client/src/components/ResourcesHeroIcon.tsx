interface ResourcesHeroIconProps {
  size?: string;
  color?: string;
  withBackdrop?: boolean;
}

export function ResourcesHeroIcon({ 
  size = "w-40 h-40", 
  color = "text-white", 
  withBackdrop = true 
}: ResourcesHeroIconProps) {
  const IconSVG = (
    <svg
      className={`${size} ${color} drop-shadow-lg`}
      viewBox="0 0 200 200"
      fill="currentColor"
      role="img"
      data-testid="img-resources-icon"
    >
      <title>Democracy Resources</title>
      {/* Open Book */}
      <path
        d="M50 60 L50 150 Q50 160 60 160 L90 160 Q100 155 100 150 L100 60 Q100 50 90 50 L60 50 Q50 50 50 60 Z"
        strokeWidth="3"
        stroke="currentColor"
        fill="currentColor"
      />
      <path
        d="M150 60 L150 150 Q150 160 140 160 L110 160 Q100 155 100 150 L100 60 Q100 50 110 50 L140 50 Q150 50 150 60 Z"
        strokeWidth="3"
        stroke="currentColor"
        fill="currentColor"
      />
      
      {/* Book spine/binding */}
      <rect x="95" y="50" width="10" height="110" fill="currentColor" />
      
      {/* Page lines */}
      <line x1="60" y1="70" x2="85" y2="70" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="60" y1="80" x2="85" y2="80" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="60" y1="90" x2="85" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="115" y1="70" x2="140" y2="70" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="115" y1="80" x2="140" y2="80" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      <line x1="115" y1="90" x2="140" y2="90" stroke="currentColor" strokeWidth="2" opacity="0.7" />
      
      {/* Left Laurel Branch */}
      <path
        d="M20 80 Q15 85 20 90 Q25 95 35 90 Q30 85 25 80 Q20 75 15 80 Q10 85 15 90 Q20 95 30 90 Q35 85 40 90 Q45 95 50 90"
        strokeWidth="4"
        stroke="currentColor"
        fill="none"
      />
      
      {/* Right Laurel Branch */}
      <path
        d="M180 80 Q185 85 180 90 Q175 95 165 90 Q170 85 175 80 Q180 75 185 80 Q190 85 185 90 Q180 95 170 90 Q165 85 160 90 Q155 95 150 90"
        strokeWidth="4"
        stroke="currentColor"
        fill="none"
      />
      
      {/* Laurel leaves */}
      <ellipse cx="25" cy="85" rx="8" ry="4" fill="currentColor" />
      <ellipse cx="35" cy="90" rx="8" ry="4" fill="currentColor" />
      <ellipse cx="45" cy="85" rx="8" ry="4" fill="currentColor" />
      <ellipse cx="175" cy="85" rx="8" ry="4" fill="currentColor" />
      <ellipse cx="165" cy="90" rx="8" ry="4" fill="currentColor" />
      <ellipse cx="155" cy="85" rx="8" ry="4" fill="currentColor" />
    </svg>
  );

  if (withBackdrop) {
    return (
      <div 
        className="flex items-center justify-center"
        data-testid="bg-resources-icon"
      >
        <div className="bg-blue-900/80 backdrop-blur-sm rounded-full p-8 shadow-2xl border-2 border-white/30">
          {IconSVG}
        </div>
      </div>
    );
  }

  return IconSVG;
}