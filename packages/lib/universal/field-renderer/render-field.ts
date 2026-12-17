import type { TRecipientColor } from '@documenso/ui/lib/recipient-colors';
import { FieldType } from '@prisma/client';
import type Konva from 'konva';
import { match } from 'ts-pattern';

import { isRequiredField } from '../../utils/advanced-fields-helpers';
import type { FieldCanvasStyleCache } from './field-canvas-style';
import { resolveFieldCanvasStyle } from './field-canvas-style';
import { addOptionalSigningLabel } from './field-generic-items';
import type { FieldRenderMode, FieldToRender } from './field-renderer';
import { renderCheckboxFieldElement } from './render-checkbox-field';
import { renderDropdownFieldElement } from './render-dropdown-field';
import { renderGenericTextFieldElement } from './render-generic-text-field';
import { renderRadioFieldElement } from './render-radio-field';
import { renderSignatureFieldElement } from './render-signature-field';

type RenderFieldOptions = {
  field: FieldToRender;
  pageLayer: Konva.Layer;
  pageWidth: number;
  pageHeight: number;

  color?: TRecipientColor;

  translations: Record<FieldType, string> | null;

  /**
   * Label drawn above an unfilled optional field on the signing page.
   */
  optionalLabel?: string;

  mode: FieldRenderMode;

  scale: number;
  editable?: boolean;
  fieldCanvasStyleCache?: FieldCanvasStyleCache;
};

export const renderField = ({
  field,
  translations,
  optionalLabel,
  pageLayer,
  pageWidth,
  pageHeight,
  mode,
  scale,
  editable,
  color,
  fieldCanvasStyleCache,
}: RenderFieldOptions) => {
  const options = {
    pageLayer,
    pageWidth,
    pageHeight,
    translations,
    mode,
    color,
    editable,
    scale,
    fieldCanvasStyle: resolveFieldCanvasStyle(field, mode, fieldCanvasStyleCache),
  };

  // If the generic text field element array changes, update the `GenericTextFieldTypeMetas` type
  const rendered = match(field.type)
    .with(FieldType.INITIALS, FieldType.NAME, FieldType.EMAIL, FieldType.DATE, FieldType.TEXT, FieldType.NUMBER, () =>
      renderGenericTextFieldElement(field, options),
    )
    .with(FieldType.CHECKBOX, () => renderCheckboxFieldElement(field, options))
    .with(FieldType.RADIO, () => renderRadioFieldElement(field, options))
    .with(FieldType.DROPDOWN, () => renderDropdownFieldElement(field, options))
    .with(FieldType.SIGNATURE, () => renderSignatureFieldElement(field, options))
    .with(FieldType.FREE_SIGNATURE, () => {
      throw new Error('Free signature fields are not supported');
    })
    .exhaustive();

  const isReadOnly = Boolean(field.fieldMeta && 'readOnly' in field.fieldMeta && field.fieldMeta.readOnly);

  if (mode === 'sign' && optionalLabel && !field.inserted && !isReadOnly && !isRequiredField(field)) {
    addOptionalSigningLabel(rendered.fieldGroup, field.renderId, optionalLabel);
  }

  return rendered;
};
