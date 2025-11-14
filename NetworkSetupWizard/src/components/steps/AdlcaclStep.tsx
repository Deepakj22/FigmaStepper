import React from 'react';
import type { AdlcaCl } from '../type/types';
import { FormField, Input, Select } from '../ui/FormElement';
import FormSectionWrapper from '../ui/FormSectionWrapper';

interface Props {
  data: AdlcaCl;
   handleChange: (
    section: "adlcaCl",
    field: keyof AdlcaCl,
    value: string | boolean | number
  ) => void;
}

const AdlcaclStep: React.FC<Props> = ({ data, handleChange }) => {
    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
       const { name, value, type } = e.target;
  let val: string | boolean | number = value;


  if (type === "checkbox") {
    // Only HTMLInputElement of type checkbox has `checked`
    val = (e.target as HTMLInputElement).checked;
  } else if (type === "number") {
    val = Number(value);
  }  else {
    val = value;
  }

  handleChange("adlcaCl", name as keyof AdlcaCl, val);
    };

  return (
    <FormSectionWrapper>
      <FormField label="Storage Account Name" id="storage_account_name">
        <Input type="text" name="storage_account_name" id="storage_account_name" value={data.storage_account_name} onChange={onInputChange}/>
      </FormField>
      <FormField label="Container Name" id="container_name">
        <Input type="text" name="container_name" id="container_name" value={data.container_name} onChange={onInputChange}/>
      </FormField>
      <FormField label="Access Path" id="access_path">
        <Input type="text" name="access_path" id="access_path" value={data.access_path} onChange={onInputChange} placeholder="/path/to/resource" />
      </FormField>
      <FormField label="Permission Type" id="permission_type">
        <Select name="permission_type" id="permission_type" value={data.permission_type} onChange={onInputChange}>
          <option value="read">Read</option>
          <option value="write">Write</option>
          <option value="execute">Execute</option>
        </Select>
      </FormField>
      <FormField label="Scope" id="scope">
        <Select name="scope" id="scope" value={data.scope} onChange={onInputChange}>
          <option value="full">Full</option>
          <option value="limited">Limited</option>
        </Select>
      </FormField>
      <div
       className="md:col-span-2 flex items-center gap-3 mt-2">
         <input type="checkbox" name="identity" id="identity"
          checked={!!data.identity} onChange={onInputChange} 
         className="h-5 w-5 rounded border-slate-300 dark:border-slate-500 text-indigo-600 dark:text-indigo-500 focus:ring-2 focus:ring-indigo-500 transition" />
         <label htmlFor="identity"
          className="text-sm font-medium text-slate-700 dark:text-slate-300">Identity</label>
      </div>
    </FormSectionWrapper>
  );
};
export default AdlcaclStep;