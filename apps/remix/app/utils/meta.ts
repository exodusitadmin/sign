import { NEXT_PUBLIC_WEBAPP_URL } from '@documenso/lib/constants/app';
import { PRODUCT_NAME, PRODUCT_SITE_URL, PRODUCT_TAGLINE, PRODUCT_TITLE } from '@documenso/lib/constants/brand';
import { i18n, type MessageDescriptor } from '@lingui/core';

export const appMetaTags = (title?: MessageDescriptor) => {
  const description = PRODUCT_TAGLINE;
  const image = `${NEXT_PUBLIC_WEBAPP_URL()}/sign-og-1200x630.png`;

  return [
    {
      title: title ? `${i18n._(title)} - ${PRODUCT_NAME}` : PRODUCT_NAME,
    },
    {
      name: 'description',
      content: description,
    },
    {
      name: 'author',
      content: 'Exodus IT',
    },
    {
      name: 'robots',
      content: 'index, follow',
    },
    {
      name: 'theme-color',
      content: '#1a1f2e',
    },
    {
      property: 'og:site_name',
      content: PRODUCT_NAME,
    },
    {
      property: 'og:title',
      content: PRODUCT_TITLE,
    },
    {
      property: 'og:description',
      content: description,
    },
    {
      property: 'og:url',
      content: PRODUCT_SITE_URL,
    },
    {
      property: 'og:image',
      content: image,
    },
    {
      property: 'og:image:width',
      content: '1200',
    },
    {
      property: 'og:image:height',
      content: '630',
    },
    {
      property: 'og:image:alt',
      content: PRODUCT_TITLE,
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:description',
      content: description,
    },
    {
      name: 'twitter:image',
      content: image,
    },
  ];
};
