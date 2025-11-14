import React from 'react';
import type { AdfPermissions } from '../type/types';
import { FormField, Input } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: AdfPermissions;
  handleChange: (section: 'adfPermissions', field: keyof AdfPermissions, value: string) => void;
}

const AdfPermissionsStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange('adfPermissions', e.target.name as keyof AdfPermissions, e.target.value);
  };
  return (
    <FormSectionWrapper>
      <FormField label="ADF Name" id="adf_name">
        <Input type="text" name="adf_name" id="adf_name" value={data.adf_name} onChange={onInputChange}/>
      </FormField>
    </FormSectionWrapper>
  );
};

export default AdfPermissionsStep;