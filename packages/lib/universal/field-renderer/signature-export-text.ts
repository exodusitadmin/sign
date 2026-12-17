type SignatureExportTextOptions = {
  inserted: boolean;
  typedSignature?: string | null;
  fieldTypeName: string;
};

/**
 * Text burned into the sealed PDF for a signature field.
 *
 * An unfilled signature, including an optional one the signer skipped, stamps nothing.
 * The editor placeholder ("Signature") is not part of the signed document.
 */
export const getSignatureExportText = ({
  inserted,
  typedSignature,
  fieldTypeName,
}: SignatureExportTextOptions): string => {
  if (!inserted) {
    return '';
  }

  if (typedSignature) {
    return typedSignature;
  }

  return fieldTypeName;
};
