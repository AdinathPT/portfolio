import * as Icons from "lucide-react"; // Import all icons as an object

const IconRenderer = ({ iconName }) => {
  // Access the specific icon component from the Icons object
  const LucideIcon = Icons[iconName];

  // Fallback: If the icon name doesn't exist, return a default icon or null
  if (!LucideIcon) {
    return <Icons.HelpCircle className="pixel-icon" />;
  }

  return <LucideIcon className="pixel-icon" />;
};
export default IconRenderer;
