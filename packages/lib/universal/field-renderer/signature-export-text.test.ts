import { describe, expect, it } from 'vitest';

import { getSignatureExportText } from './signature-export-text';

describe('getSignatureExportText', () => {
  it('stamps nothing when an optional signature was left blank', () => {
    expect(
      getSignatureExportText({
        inserted: false,
        typedSignature: null,
        fieldTypeName: 'Signature',
      }),
    ).toBe('');
  });

  it('stamps a typed signature that was inserted', () => {
    expect(
      getSignatureExportText({
        inserted: true,
        typedSignature: 'Ada Lovelace',
        fieldTypeName: 'Signature',
      }),
    ).toBe('Ada Lovelace');
  });

  it('falls back to the field type name only for an inserted signature without typed text', () => {
    expect(
      getSignatureExportText({
        inserted: true,
        typedSignature: '',
        fieldTypeName: 'Signature',
      }),
    ).toBe('Signature');
  });
});
