import type { TSignatureFieldMeta as SignatureFieldMeta } from '@documenso/lib/types/field-meta';

import { FieldRequiredSwitch } from './field-required-switch';

type SignatureFieldAdvancedSettingsProps = {
  fieldState: SignatureFieldMeta;
  handleFieldChange: (key: keyof SignatureFieldMeta, value: string | boolean) => void;
};

export const SignatureFieldAdvancedSettings = ({
  fieldState,
  handleFieldChange,
}: SignatureFieldAdvancedSettingsProps) => {
  return (
    <div className="flex flex-col gap-4">
      <FieldRequiredSwitch
        checked={fieldState.required}
        onCheckedChange={(checked) => handleFieldChange('required', checked)}
      />
    </div>
  );
};
