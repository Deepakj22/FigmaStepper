import React from 'react';
import type { Adls } from '../type/types';
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: Adls;
  handleChange: (section: 'adls', field: keyof Adls, value: string) => void;
}

const AdlsStep: React.FC<Props> = ({ data, handleChange }) => {
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        handleChange('adls', e.target.name as keyof Adls, e.target.value);
    };

    return (
    <FormSectionWrapper>
      <FormField label="Location Prefix" id="location_prefix">
        <Input type="text" name="location_prefix" id="location_prefix" value={data.location_prefix} onChange={onInputChange}/>
      </FormField>
      <FormField label="Account Kind" id="account_kind">
        <Select name="account_kind" id="account_kind" value={data.account_kind} onChange={onInputChange}>
          <option value="StorageV2">StorageV2</option>
          <option value="BlobStorage">BlobStorage</option>
        </Select>
      </FormField>
 
      <FormField label="Account Tier" id="account_tier">
        <Select name="account_tier" id="account_tier" value={data.account_tier} onChange={onInputChange}>
          <option value="Standard">Standard</option>
          <option value="Premium">Premium</option>
        </Select>
      </FormField>
      <FormField label="Access Tier" id="access_tier">
        <Select name="access_tier" id="access_tier" value={data.access_tier} onChange={onInputChange}>
          <option value="Hot">Hot</option>
          <option value="Cool">Cool</option>
        </Select>
      </FormField>
       <FormField label="HNS Enabled" id="is_hns_enabled">
        <Select name="is_hns_enabled" id="is_hns_enabled" value={String(data.is_hns_enabled)} onChange={onInputChange}>
         <option value="true">Enabled</option>
         <option value="false">Disabled</option>
        </Select>
      </FormField>
      <FormField label="File System" id="file_system">
        <Input type="text" name="file_system" id="file_system" value={data.file_system} onChange={onInputChange}/>
      </FormField>
    </FormSectionWrapper>
  );
};

export default AdlsStep;