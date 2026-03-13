import {
  Briefcase,
  ChartLine,
  Code2,
  FolderKanban,
  GraduationCap,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import type { ComponentProps } from "react";

type IconProps = ComponentProps<typeof FolderKanban>;

export function ProjectIcon({ iconName, ...props }: { iconName?: string } & IconProps) {
  switch (iconName) {
    case "Briefcase":
      return <Briefcase {...props} />;
    case "ChartLine":
      return <ChartLine {...props} />;
    case "Code2":
      return <Code2 {...props} />;
    case "GraduationCap":
      return <GraduationCap {...props} />;
    case "Rocket":
      return <Rocket {...props} />;
    case "ShoppingBag":
      return <ShoppingBag {...props} />;
    default:
      return <FolderKanban {...props} />;
  }
}
