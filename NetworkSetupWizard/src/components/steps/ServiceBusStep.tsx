import React from 'react';
import type { ServiceBus } from '../type/types';
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: ServiceBus;
  handleChange: (section: 'serviceBus', field: keyof ServiceBus, value: string | number) => void;
}

const ServiceBusStep: React.FC<Props> = ({ data, handleChange }) => {
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'number' ? Number(value) : value;
    handleChange('serviceBus', name as keyof ServiceBus, val);
  };
  return (
    <FormSectionWrapper>
      <FormField label="ADH Group" id="adh_group">
        <Input type="text" name="adh_group" id="adh_group" value={data.adh_group} onChange={onInputChange} />
      </FormField>
      <FormField label="ADH Sub Group" id="adh_sub_group">
        <Input type="text" name="adh_sub_group" id="adh_sub_group" value={data.adh_sub_group} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Environment" id="adh_environment">
        <Input type="text" name="adh_environment" id="adh_environment" value={data.adh_environment} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Owner" id="adh_group_owner">
        <Input type="text" name="adh_group_owner" id="adh_group_owner" value={data.adh_group_owner} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Cost Center" id="adh_group_cost_center">
        <Input type="text" name="adh_group_cost_center" id="adh_group_cost_center" value={data.adh_group_cost_center} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Point of Contact" id="adh_group_point_of_contact">
        <Input type="text" name="adh_group_point_of_contact" id="adh_group_point_of_contact" value={data.adh_group_point_of_contact} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Subscription Type" id="adh_group_subscription_type">
        <Input type="text" name="adh_group_subscription_type" id="adh_group_subscription_type" value={data.adh_group_subscription_type} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Location" id="adh_group_location">
        <Input type="text" name="adh_group_location" id="adh_group_location" value={data.adh_group_location} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Routable VNet Name" id="adh_routable_virtual_network_name">
        <Input type="text" name="adh_routable_virtual_network_name" id="adh_routable_virtual_network_name" value={data.adh_routable_virtual_network_name} onChange={onInputChange} />
      </FormField>
      <FormField label="ADH Routable VNet Resource Group Name" id="adh_routable_virtual_network_resource_group_name">
        <Input type="text" name="adh_routable_virtual_network_resource_group_name" id="adh_routable_virtual_network_resource_group_name" value={data.adh_routable_virtual_network_resource_group_name} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Routable VNet PE Subnet Name" id="adh_routable_virtual_network_pe_subnet_name">
        <Input type="text" name="adh_routable_virtual_network_pe_subnet_name" id="adh_routable_virtual_network_pe_subnet_name" value={data.adh_routable_virtual_network_pe_subnet_name} onChange={onInputChange} />
      </FormField>
      <FormField label="ADH Public Network Access Enabled" id="adh_public_network_access_enabled">
        <Select name="adh_public_network_access_enabled" id="adh_public_network_access_enabled" value={String(data.adh_public_network_access_enabled)} onChange={onInputChange}>
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </Select>
      </FormField>
       <FormField label="ADH Capacity" id="adh_capacity">
        <Input type="number" name="adh_capacity" id="adh_capacity" value={data.adh_capacity} onChange={onInputChange} min="1" />
      </FormField>
    </FormSectionWrapper>
  );
};
export default ServiceBusStep;