import React from 'react';
import type { Databricks } from '../type/types';
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: Databricks;
  handleChange: (section: 'databricks', field: keyof Databricks, value: string) => void;
}

const DatabricksStep: React.FC<Props> = ({ data, handleChange }) => {
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        handleChange('databricks', e.target.name as keyof Databricks, e.target.value);
    };

  return (
    <FormSectionWrapper>
      <FormField label="No Public IP" id="no_public_ip">
        <Select name="no_public_ip" id="no_public_ip" value={String(data.no_public_ip)} onChange={onInputChange}>
          <option value="true">Yes</option>
          <option value="false">No</option>
        </Select>
      </FormField>
       <FormField label="Private Subnet Endpoints" id="private_subnet_endpoints">
        <Select name="private_subnet_endpoints" id="private_subnet_endpoints" value={data.private_subnet_endpoints} onChange={onInputChange}>
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </Select>
      </FormField>
      <FormField label="Private Subnet Address Prefixes" id="private_subnet_address_prefixes">
        <Input type="text" name="private_subnet_address_prefixes" id="private_subnet_address_prefixes" value={data.private_subnet_address_prefixes} onChange={onInputChange} placeholder="e.g., 10.0.2.0/24"/>
      </FormField>
      <FormField label="Public Subnet Address Prefixes" id="public_subnet_address_prefixes">
        <Input type="text" name="public_subnet_address_prefixes" id="public_subnet_address_prefixes" value={data.public_subnet_address_prefixes} onChange={onInputChange} placeholder="e.g., 10.0.3.0/24"/>
      </FormField>
      <FormField label="Route Table Name" id="route_table_name">
        <Input type="text" name="route_table_name" id="route_table_name" value={data.route_table_name} onChange={onInputChange}/>
      </FormField>
      <FormField label="Route Table Resource Group Name" id="route_table_resource_group_name">
        <Input type="text" name="route_table_resource_group_name" id="route_table_resource_group_name" value={data.route_table_resource_group_name} onChange={onInputChange}/>
      </FormField>
    </FormSectionWrapper>
  );
};

export default DatabricksStep;