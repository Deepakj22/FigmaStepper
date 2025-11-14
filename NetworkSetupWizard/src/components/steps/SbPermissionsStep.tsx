import React from 'react';
import type { SbPermissions } from '../type/types';
import { FormField, Input } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: SbPermissions;
  handleChange: (section: 'sbPermissions', field: keyof SbPermissions, value: string) => void;
}

const SbPermissionsStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange('sbPermissions', e.target.name as keyof SbPermissions, e.target.value);
  };
  return (
    <FormSectionWrapper >
      <FormField label="Service Bus Name" id="service_bus_name">
        <Input type="text" name="service_bus_name" id="service_bus_name" value={data.service_bus_name} onChange={onInputChange}/>
      </FormField>
    </FormSectionWrapper>
  );
};

export default SbPermissionsStep;