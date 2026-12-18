import {
  Stack,
  InputText,
  FormField,
  FormFieldLabel,
  FormFieldHint,
} from '@ogcio/design-system-react';

export function Addresses() {
  return (
    <div className="lg:gi-w-1/2 gi-w-full">
      <Stack align="stretch" direction={{ base: 'column' }} gap={3}>
        <FormField>
          <FormFieldLabel htmlFor="address-line-1">
            Address Line 1
          </FormFieldLabel>
          <FormFieldHint>
            Street address, P.O. box, company name, c/o
          </FormFieldHint>
          <InputText id="address-line-1" />
        </FormField>

        <FormField>
          <FormFieldLabel htmlFor="address-line-2">
            Address Line 2
          </FormFieldLabel>
          <FormFieldHint>
            Apartment, suite, unit, building, floor, etc. (optional)
          </FormFieldHint>
          <InputText id="address-line-2" />
        </FormField>

        <Stack
          align="stretch"
          direction={{ lg: 'row', base: 'column' }}
          gap={3}
        >
          <FormField>
            <FormFieldLabel htmlFor="town-city">Town or City</FormFieldLabel>
            <FormFieldHint>Your town or city</FormFieldHint>
            <InputText id="town-city" />
          </FormField>
          <FormField>
            <FormFieldLabel htmlFor="country">Country</FormFieldLabel>
            <FormFieldHint>Your country</FormFieldHint>
            <InputText id="country" />
          </FormField>
        </Stack>

        <FormField>
          <FormFieldLabel htmlFor="postcode">Postcode</FormFieldLabel>
          <FormFieldHint>Your postcode or ZIP code</FormFieldHint>
          <InputText id="postcode" maxLength={10} />
        </FormField>
      </Stack>
    </div>
  );
}
