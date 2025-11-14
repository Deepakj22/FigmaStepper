import React from 'react';
import type { GroupNetworkSetup } from '../type/types';
import { FormField, Input } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: GroupNetworkSetup;
  handleChange: (section: 'groupNetworkSetup', field: keyof GroupNetworkSetup, value: string) => void;
}

const GroupNetworkSetupStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange('groupNetworkSetup', e.target.name as keyof GroupNetworkSetup, e.target.value);
  };
  return (
    <FormSectionWrapper>
      <FormField label="ADH Hub VNet Name" id="adh_hub_vnet_name">
        <Input type="text" name="adh_hub_vnet_name" id="adh_hub_vnet_name" value={data.adh_hub_vnet_name} onChange={onInputChange} />
      </FormField>
      <FormField label="ADH Hub Resource Group Name" id="adh_hub_resource_group_name">
        <Input type="text" name="adh_hub_resource_group_name" id="adh_hub_resource_group_name" value={data.adh_hub_resource_group_name} onChange={onInputChange} />
      </FormField>
      <FormField label="ADH Group Azure Firewall Subnet CIDR" id="adh_group_azure_firewall_subnet_cidr">
        <Input type="text" name="adh_group_azure_firewall_subnet_cidr" id="adh_group_azure_firewall_subnet_cidr" value={data.adh_group_azure_firewall_subnet_cidr} onChange={onInputChange} placeholder="e.g., 10.0.0.0/24" />
      </FormField>
      <FormField label="ADH Group Azure PE Subnet CIDR" id="adh_group_azure_pe_subnet_cidr">
        <Input type="text" name="adh_group_azure_pe_subnet_cidr" id="adh_group_azure_pe_subnet_cidr" value={data.adh_group_azure_pe_subnet_cidr} onChange={onInputChange} placeholder="e.g., 10.0.1.0/24" />
      </FormField>
      <FormField label="ADH Group Firewall Policy ID" id="adh_group_firewall_policy_id">
        <Input type="text" name="adh_group_firewall_policy_id" id="adh_group_firewall_policy_id" value={data.adh_group_firewall_policy_id} onChange={onInputChange} />
      </FormField>
       <FormField label="ADH Group Non-Routable Network CIDR" id="adh_group_non_routable_network_cidr">
        <Input type="text" name="adh_group_non_routable_network_cidr" id="adh_group_non_routable_network_cidr" value={data.adh_group_non_routable_network_cidr} onChange={onInputChange} placeholder="e.g., 192.168.0.0/16" />
      </FormField>
    </FormSectionWrapper>
  );
};
export default GroupNetworkSetupStep;