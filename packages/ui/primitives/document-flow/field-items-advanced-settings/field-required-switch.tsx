import { Label } from '@documenso/ui/primitives/label';
import { Switch } from '@documenso/ui/primitives/switch';
import { Trans } from '@lingui/react/macro';

type FieldRequiredSwitchProps = {
  /**
   * Undefined means the field has never stored the flag, which is required for
   * signature, initials, name, email and date.
   */
  checked: boolean | undefined;
  onCheckedChange: (checked: boolean) => void;
};

export const FieldRequiredSwitch = ({ checked, onCheckedChange }: FieldRequiredSwitchProps) => {
  return (
    <div className="mt-4 flex flex-row items-center gap-2">
      <Switch
        className="bg-background"
        checked={checked ?? true}
        onCheckedChange={onCheckedChange}
        data-testid="field-form-required"
      />

      <Label>
        <Trans>Required field</Trans>
      </Label>
    </div>
  );
};
