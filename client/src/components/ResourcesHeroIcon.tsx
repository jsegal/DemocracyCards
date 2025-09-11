import newResourceIconPath from "@assets/new resource icon_1757606979568.png";

interface ResourcesHeroIconProps {
  size?: string;
  withBackdrop?: boolean;
}

export function ResourcesHeroIcon({ 
  size = "w-12 h-12", 
  withBackdrop = false 
}: ResourcesHeroIconProps) {
  return (
    <img 
      src={newResourceIconPath} 
      alt="Democracy Resources" 
      className={`${size} drop-shadow-lg`}
      data-testid="img-resources-icon"
    />
  );
}