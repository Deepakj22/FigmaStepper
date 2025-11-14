import React from 'react';
import type { General } from '../type/types';
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: General;
  handleChange: (section: 'general', field: keyof General, value: string) => void;
}

const GeneralStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    handleChange('general', e.target.name as keyof General, e.target.value);
  };
  
  return (
    <FormSectionWrapper>
      <FormField label="ADH Group" id="adh_group">
        <Input type="text" name="adh_group" id="adh_group" value={data.adh_group} onChange={onInputChange} placeholder="e.g., DataPlatform" />
      </FormField>
      <FormField label="ADH Sub Group" id="adh_sub_group">
        <Input type="text" name="adh_sub_group" id="adh_sub_group" value={data.adh_sub_group} onChange={onInputChange} placeholder="e.g., MarketingAnalytics"/>
      </FormField>
      <FormField label="ADH Environment" id="adh_environment">
        <Select name="adh_environment" id="adh_environment" value={data.adh_environment} onChange={onInputChange}>
          <option value="dev">Development</option>
          <option value="prod">Production</option>
          <option value="test">Testing</option>
          <option value="stage">Staging</option>
        </Select>
      </FormField>
      <FormField label="ADH Group Owner" id="adh_group_owner">
        <Input type="text" name="adh_group_owner" id="adh_group_owner" value={data.adh_group_owner} onChange={onInputChange} placeholder="" />
      </FormField>
      <FormField label="ADH Group Cost Center" id="adh_group_cost_center">
        <Input type="text" name="adh_group_cost_center" id="adh_group_cost_center" value={data.adh_group_cost_center} onChange={onInputChange} placeholder="e.g., 98765" />
      </FormField>
      <FormField label="ADH Group Point of Contact" id="adh_group_point_of_contact">
        <Input type="email" name="adh_group_point_of_contact" id="adh_group_point_of_contact" value={data.adh_group_point_of_contact} onChange={onInputChange} placeholder="contact@example.com" />
      </FormField>
      <FormField label="ADH Group Subscription Type" id="adh_group_subscription_type">
        <Select name="adh_group_subscription_type" id="adh_group_subscription_type" value={data.adh_group_subscription_type} onChange={onInputChange}>
            <option value="enterprise">Enterprise</option>
            <option value="pay-as-you-go">Pay-as-you-go</option>
        </Select>
      </FormField>
      <FormField label="ADH Group Location" id="adh_group_location">
         <Select name="adh_group_location" id="adh_group_location" value={data.adh_group_location} onChange={onInputChange}>
            <option value="eastus">East US</option>
            <option value="westus">West US</option>
            <option value="westeurope">West Europe</option>
        </Select>
      </FormField>
    </FormSectionWrapper>
  );
};

export default GeneralStep;