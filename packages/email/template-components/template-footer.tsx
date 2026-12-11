import {
  PRODUCT_CONTACT_EMAIL,
  PRODUCT_CONTACT_PHONE,
  PRODUCT_NAME,
  PRODUCT_SOURCE_ATTRIBUTION,
  PRODUCT_SOURCE_URL,
  PRODUCT_TAGLINE,
  PRODUCT_TITLE,
} from '@documenso/lib/constants/brand';
import { Trans } from '@lingui/react/macro';
import { Fragment } from 'react';

import { Link, Section, Text } from '../components';
import { useBranding } from '../providers/branding';
import { getSafeBrandingUrl } from '../utils/branding-url';

export type TemplateFooterProps = {
  isDocument?: boolean;
  reportUrl?: string;
};

export const TemplateFooter = ({ isDocument = true, reportUrl }: TemplateFooterProps) => {
  const branding = useBranding();

  const safeBrandingUrl = branding.brandingEnabled ? getSafeBrandingUrl(branding.brandingUrl) : null;

  return (
    <Section>
      {reportUrl && (
        <Text className="my-4 text-base text-muted-foreground">
          <Trans>
            Did not expect this email?{' '}
            <Link className="text-primary" href={reportUrl}>
              Click here to report the sender
            </Link>
            . Never sign a document you don't recognize or weren't expecting.
          </Trans>
        </Text>
      )}

      {isDocument && !branding.brandingHidePoweredBy && (
        <Text className="my-4 text-base text-muted-foreground">
          <Trans>
            This document was sent using <Link href="https://sign.ehg.llc">{PRODUCT_NAME}</Link>.
          </Trans>
        </Text>
      )}

      {branding.brandingEnabled && branding.brandingCompanyDetails && (
        <Text className="my-8 text-muted-foreground text-sm">
          {branding.brandingCompanyDetails.split('\n').map((line, idx) => {
            return (
              <Fragment key={idx}>
                {idx > 0 && <br />}
                {line}
              </Fragment>
            );
          })}
        </Text>
      )}

      {branding.brandingEnabled && safeBrandingUrl && (
        <Text className="my-8 text-muted-foreground text-sm">
          <Link href={safeBrandingUrl} target="_blank">
            {safeBrandingUrl}
          </Link>
        </Text>
      )}

      <Text className="my-8 text-muted-foreground text-sm">
        {PRODUCT_TITLE}
        <br />
        {PRODUCT_TAGLINE}
        <br />
        <Link href={`mailto:${PRODUCT_CONTACT_EMAIL}`}>{PRODUCT_CONTACT_EMAIL}</Link>
        {` · ${PRODUCT_CONTACT_PHONE}`}
        <br />
        <Link href={PRODUCT_SOURCE_URL}>{PRODUCT_SOURCE_ATTRIBUTION}</Link>
      </Text>
    </Section>
  );
};

export default TemplateFooter;
