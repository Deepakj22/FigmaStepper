import React from 'react'
import type { Kvinfra } from '../type/types'
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
    data: Kvinfra;
    handleChange: (section: 'kvinfra', field: keyof Kvinfra, value:  string | number | boolean) => void;
}

const KVInfraStep: React.FC<Props> = ({ data, handleChange }) => {
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value ,type} = e.target;

        let val: string | number | boolean = value;
        
        if(type === 'number') {
            val = Number(value);
        }else if(type === 'checkbox') {
            val = (e.target as HTMLInputElement).checked;
        }
        handleChange("kvinfra", name as keyof Kvinfra, val);
    };

  return (
  <FormSectionWrapper>
      <FormField label="ADH Group" id="adh_group">
        <Input
          type="text"
          name="adh_group"
          id="adh_group"
          value={data.adh_group}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="ADH Sub Group" id="adh_sub_group">
        <Input
          type="text"
          name="adh_sub_group"
          id="adh_sub_group"
          value={data.adh_sub_group}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Subscription Type" id="adh_group_subscription_type">
        <Input
          type="text"
          name="adh_group_subscription_type"
          id="adh_group_subscription_type"
          value={data.adh_group_subscription_type}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Group Owner" id="adh_group_owner">
        <Input
          type="text"
          name="adh_group_owner"
          id="adh_group_owner"
          value={data.adh_group_owner}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Cost Center" id="adh_group_cost_center">
        <Input
          type="text"
          name="adh_group_cost_center"
          id="adh_group_cost_center"
          value={data.adh_group_cost_center}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Point of Contact" id="adh_group_point_of_contact">
        <Input
          type="text"
          name="adh_group_point_of_contact"
          id="adh_group_point_of_contact"
          value={data.adh_group_point_of_contact}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Environment" id="adh_environment">
        <Input
          type="text"
          name="adh_environment"
          id="adh_environment"
          value={data.adh_environment}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Classification" id="adh_classification">
        <Input
          type="text"
          name="adh_classification"
          id="adh_classification"
          value={data.adh_classification}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Location" id="location">
        <Input
          type="text"
          name="location"
          id="location"
          value={data.location}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="SKU Name" id="sku_name">
        <Select
          name="sku_name"
          id="sku_name"
          value={data.sku_name}
          onChange={onInputChange}
        >
          <option value="standard">Standard</option>
          <option value="premium">Premium</option>
        </Select>
      </FormField>

      <FormField label="Soft Delete Retention Days" id="soft_delete_retention_days">
        <Input
          type="number"
          name="soft_delete_retention_days"
          id="soft_delete_retention_days"
          value={data.soft_delete_retention_days}
          onChange={onInputChange}
          min="1"
        />
      </FormField>

      <FormField label="Enabled for Disk Encryption" id="enabled_for_disk_encryption">
        <Select
          name="enabled_for_disk_encryption"
          id="enabled_for_disk_encryption"
          value={String(data.enabled_for_disk_encryption)}
          onChange={onInputChange}
        >
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </Select>
      </FormField>

      <FormField label="Purge Protection Enabled" id="purge_protection_enabled">
        <Select
          name="purge_protection_enabled"
          id="purge_protection_enabled"
          value={String(data.purge_protection_enabled)}
          onChange={onInputChange}
        >
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </Select>
      </FormField>

      <FormField label="Public Network Access Enabled" id="public_network_access_enabled">
        <Select
          name="public_network_access_enabled"
          id="public_network_access_enabled"
          value={String(data.public_network_access_enabled)}
          onChange={onInputChange}
        >
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </Select>
      </FormField>

      <FormField label="Subresource Names" id="subresource_names">
        <Input
          type="text"
          name="subresource_names"
          id="subresource_names"
          value={data.subresource_names}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Resource Group Name" id="resource_group_name">
        <Input
          type="text"
          name="resource_group_name"
          id="resource_group_name"
          value={data.resource_group_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Virtual Network Name" id="virtual_network_name">
        <Input
          type="text"
          name="virtual_network_name"
          id="virtual_network_name"
          value={data.virtual_network_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Subnet Name" id="subnet_name">
        <Input
          type="text"
          name="subnet_name"
          id="subnet_name"
          value={data.subnet_name}
          onChange={onInputChange}
        />
      </FormField>
    </FormSectionWrapper>
  )
}

export default KVInfraStep
