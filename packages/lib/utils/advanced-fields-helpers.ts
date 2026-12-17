import { type Field, FieldType } from '@prisma/client';

import { ZFieldMetaSchema } from '../types/field-meta';

/**
 * Field types that open their settings as soon as they are placed.
 *
 * Whether a field is required is decided by `isRequiredField`, not by this list.
 */
export const ADVANCED_FIELD_TYPES_WITH_OPTIONAL_SETTING: FieldType[] = [
  FieldType.NUMBER,
  FieldType.TEXT,
  FieldType.DROPDOWN,
  FieldType.RADIO,
  FieldType.CHECKBOX,
];

/**
 * Signature, initials, name, email and date stay required when `required` is omitted,
 * so existing documents keep forcing those fields. Text and choice fields stay optional
 * unless `required` is explicitly true.
 */
const FIELD_TYPES_REQUIRED_UNLESS_OPTIONAL: FieldType[] = [
  FieldType.SIGNATURE,
  FieldType.FREE_SIGNATURE,
  FieldType.INITIALS,
  FieldType.NAME,
  FieldType.EMAIL,
  FieldType.DATE,
];

type FieldRequiredInput = {
  type: FieldType;
  fieldMeta?: unknown;
};

/**
 * Whether a field is required to be inserted.
 */
export const isRequiredField = (field: FieldRequiredInput) => {
  const parsedData = ZFieldMetaSchema.safeParse(field.fieldMeta);
  const required = parsedData.success ? parsedData.data?.required : undefined;

  if (FIELD_TYPES_REQUIRED_UNLESS_OPTIONAL.includes(field.type)) {
    return required !== false;
  }

  // Not sure why fieldMeta can be optional for advanced fields, but it is.
  // Therefore we must assume if there is no fieldMeta, then the field is optional.
  if (!field.fieldMeta || !parsedData.success) {
    return false;
  }

  return required === true;
};

/**
 * Whether a date field should be filled with the signing date at completion.
 *
 * Optional dates the recipient left blank stay blank.
 */
export const isUninsertedRequiredDateField = (
  field: FieldRequiredInput & {
    inserted: boolean;
  },
) => {
  return field.type === FieldType.DATE && !field.inserted && isRequiredField(field);
};

/**
 * Whether the provided field is required and not inserted.
 */
export const isFieldUnsignedAndRequired = (field: Field) => isRequiredField(field) && !field.inserted;

/**
 * Whether the provided fields contains a field that is required to be inserted.
 */
export const fieldsContainUnsignedRequiredField = (fields: Field[]) => fields.some(isFieldUnsignedAndRequired);
