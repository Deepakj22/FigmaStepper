import React from 'react'
import type { KVinfraCl } from '../type/types';
import { FormField, Input } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
    data: KVinfraCl;
    handleChange: (section: 'kvinfraCl', field: keyof KVinfraCl, value: string | number | boolean) => void;
}

const KVInfraClStep: React.FC<Props> = ({ data, handleChange }) => {
     const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange("kvinfraCl", e.target.name as keyof KVinfraCl, e.target.value);
  };
  return (
   <FormSectionWrapper>
      <FormField label="Vault Name" id="vault_name">
        <Input
          type="text"
          name="vault_name"
          id="vault_name"
          value={data.vault_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="User Principal Name" id="user_principal_name">
        <Input
          type="text"
          name="user_principal_name"
          id="user_principal_name"
          value={data.user_principal_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Access Type" id="access_type">
        <Input
          type="text"
          name="access_type"
          id="access_type"
          value={data.access_type}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Type" id="type">
        <Input
          type="text"
          name="type"
          id="type"
          value={data.type}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Permissions to Keys" id="permissions_to_keys">
        <Input
          type="text"
          name="permissions_to_keys"
          id="permissions_to_keys"
          value={data.permissions_to_keys}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Permissions to Secrets" id="permissions_to_secrets">
        <Input
          type="text"
          name="permissions_to_secrets"
          id="permissions_to_secrets"
          value={data.permissions_to_secrets}
          onChange={onInputChange}
        />
      </FormField>

      <FormField
        label="Permissions to Certificates"
        id="permissions_to_certificates"
      >
        <Input
          type="text"
          name="permissions_to_certificates"
          id="permissions_to_certificates"
          value={data.permissions_to_certificates}
          onChange={onInputChange}
        />
      </FormField>
    </FormSectionWrapper>
  )
}

export default KVInfraClStep;
