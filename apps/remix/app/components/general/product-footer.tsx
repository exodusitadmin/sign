import {
  PRODUCT_CONTACT_EMAIL,
  PRODUCT_CONTACT_PHONE,
  PRODUCT_SOURCE_ATTRIBUTION,
  PRODUCT_SOURCE_URL,
  PRODUCT_TAGLINE,
} from '@documenso/lib/constants/brand';
import { cn } from '@documenso/ui/lib/utils';

export type ProductFooterProps = {
  className?: string;
  showContact?: boolean;
};

export const ProductFooter = ({ className, showContact = false }: ProductFooterProps) => {
  return (
    <div className={cn('px-4 py-3 text-center text-muted-foreground text-xs', className)}>
      <p>{PRODUCT_TAGLINE}</p>

      {showContact && (
        <p className="mt-1">
          <a className="hover:text-foreground hover:underline" href={`mailto:${PRODUCT_CONTACT_EMAIL}`}>
            {PRODUCT_CONTACT_EMAIL}
          </a>
          <span> · {PRODUCT_CONTACT_PHONE}</span>
        </p>
      )}

      <p className="mt-1">
        <a
          className="hover:text-foreground hover:underline"
          href={PRODUCT_SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {PRODUCT_SOURCE_ATTRIBUTION}
        </a>
      </p>
    </div>
  );
};
