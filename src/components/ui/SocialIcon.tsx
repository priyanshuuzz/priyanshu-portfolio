import { Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

interface SocialIconProps {
  platform: 'github' | 'linkedin';
  href: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'minimal' | 'button';
  className?: string;
  ariaLabel?: string;
  children?: React.ReactNode;
}

const SocialIcon = ({ 
  platform, 
  href, 
  size = 'md', 
  variant = 'default',
  className,
  ariaLabel,
  children
}: SocialIconProps) => {
  const icons = {
    github: Github,
    linkedin: Linkedin,
  };

  const Icon = icons[platform];

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const variantClasses = {
    default: cn(
      'rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200',
      sizeClasses[size]
    ),
    minimal: cn(
      'text-muted-foreground hover:text-primary transition-colors',
      sizeClasses[size]
    ),
    button: cn(
      'inline-flex items-center justify-center gap-2 border-2 border-border text-foreground/90 px-8 py-4 rounded-lg font-semibold text-base hover:border-primary hover:text-primary transition-all duration-200 hover:scale-[1.02]',
      'px-8 py-4'
    ),
  };

  const defaultAriaLabels = {
    github: 'Visit GitHub profile',
    linkedin: 'Visit LinkedIn profile',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel || defaultAriaLabels[platform]}
      className={cn(variantClasses[variant], className)}
    >
      <Icon className={iconSizes[size]} />
      {children}
    </a>
  );
};

export default SocialIcon;
