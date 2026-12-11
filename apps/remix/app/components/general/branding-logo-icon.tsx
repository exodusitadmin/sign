import { formatPath } from '@documenso/lib/constants/app';
import { cn } from '@documenso/ui/lib/utils';

export type LogoProps = {
  className?: string;
};

export const BrandingLogoIcon = ({ className }: LogoProps) => {
  return <img src={formatPath('/brand/sign-app-icon.svg')} alt="Sign." className={cn('inline-block', className)} />;
};
