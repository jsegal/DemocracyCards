import libraryIconPath from "@assets/resource library image_1757566498775.png";

interface ResourcesHeroIconProps {
  size?: string;
  withBackdrop?: boolean;
}

export function ResourcesHeroIcon({ 
  size = "w-20 h-20", 
  withBackdrop = true 
}: ResourcesHeroIconProps) {
  const IconImage = (
    <img 
      src={libraryIconPath} 
      alt="Democracy Resources Library" 
      className={`${size} drop-shadow-lg`}
      data-testid="img-resources-icon"
    />
  );

  if (withBackdrop) {
    return (
      <div 
        className="flex items-center justify-center"
        data-testid="bg-resources-icon"
      >
        <div className="bg-blue-900/80 backdrop-blur-sm rounded-full p-4 shadow-2xl border-2 border-white/30">
          {IconImage}
        </div>
      </div>
    );
  }

  return IconImage;
}