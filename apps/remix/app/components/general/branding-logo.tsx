import { formatPath } from '@documenso/lib/constants/app';
import { cn } from '@documenso/ui/lib/utils';

export type LogoProps = {
  className?: string;
};

export const BrandingLogo = ({ className }: LogoProps) => {
  return (
    <>
      <img
        src={formatPath('/brand/sign-lockup-light.svg')}
        alt="Sign."
        className={cn('sign-lockup-light dark:hidden', className)}
      />
      <img
        src={formatPath('/brand/sign-lockup-dark.svg')}
        alt=""
        aria-hidden="true"
        className={cn('sign-lockup-dark hidden dark:inline-block', className)}
      />
    </>
  );
};
