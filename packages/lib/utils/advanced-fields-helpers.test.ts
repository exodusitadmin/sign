import { FieldType } from '@prisma/client';
import { describe, expect, it } from 'vitest';

import { isRequiredField, isUninsertedRequiredDateField } from './advanced-fields-helpers';

describe('isRequiredField', () => {
  it('keeps signature, initials, name, email and date required when the flag is omitted', () => {
    for (const type of [FieldType.SIGNATURE, FieldType.INITIALS, FieldType.NAME, FieldType.EMAIL, FieldType.DATE]) {
      expect(isRequiredField({ type, fieldMeta: { type: type.toLowerCase() } })).toBe(true);
      expect(isRequiredField({ type, fieldMeta: null })).toBe(true);
    }
  });

  it('treats signature, initials, name, email and date as optional only when required is false', () => {
    for (const type of [FieldType.SIGNATURE, FieldType.INITIALS, FieldType.NAME, FieldType.EMAIL, FieldType.DATE]) {
      expect(
        isRequiredField({
          type,
          fieldMeta: { type: type.toLowerCase(), required: false },
        }),
      ).toBe(false);

      expect(
        isRequiredField({
          type,
          fieldMeta: { type: type.toLowerCase(), required: true },
        }),
      ).toBe(true);
    }
  });

  it('keeps text, number, checkbox, radio and dropdown optional unless required is true', () => {
    expect(isRequiredField({ type: FieldType.TEXT, fieldMeta: { type: 'text' } })).toBe(false);
    expect(isRequiredField({ type: FieldType.TEXT, fieldMeta: null })).toBe(false);
    expect(isRequiredField({ type: FieldType.NUMBER, fieldMeta: { type: 'number', required: false } })).toBe(false);
    expect(isRequiredField({ type: FieldType.CHECKBOX, fieldMeta: { type: 'checkbox', required: true } })).toBe(true);
    expect(isRequiredField({ type: FieldType.RADIO, fieldMeta: { type: 'radio', required: true } })).toBe(true);
    expect(isRequiredField({ type: FieldType.DROPDOWN, fieldMeta: { type: 'dropdown', required: true } })).toBe(true);
  });
});

describe('isUninsertedRequiredDateField', () => {
  it('selects only unfilled required date fields for auto-insert', () => {
    const optionalDate = {
      type: FieldType.DATE,
      inserted: false,
      fieldMeta: { type: 'date', required: false },
    };
    const requiredDate = {
      type: FieldType.DATE,
      inserted: false,
      fieldMeta: { type: 'date' },
    };
    const filledDate = {
      type: FieldType.DATE,
      inserted: true,
      fieldMeta: { type: 'date' },
    };

    expect(isUninsertedRequiredDateField(optionalDate)).toBe(false);
    expect(isUninsertedRequiredDateField(requiredDate)).toBe(true);
    expect(isUninsertedRequiredDateField(filledDate)).toBe(false);
  });
});
