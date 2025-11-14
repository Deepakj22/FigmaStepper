import React from "react";
import { FormField, Input } from "../ui/FormElement";
import type { RgPermissions } from "../type/types";
import FormSectionWrapper from "../ui/FormSectionWrapper";

interface Props {
  data: RgPermissions;
  handleChange: (
    section: "rgPermissions",
    field: keyof RgPermissions,
    value: string
  ) => void;
}

const RGPermissionsStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange("rgPermissions", e.target.name as keyof RgPermissions, e.target.value);
  };

  return (
   <FormSectionWrapper>
      <FormField label="Resource Group Name" id="resource_group_name">
        <Input
          type="text"
          name="resource_group_name"
          id="resource_group_name"
          value={data.resource_group_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Role Definition Name" id="role_definition_name">
        <Input
          type="text"
          name="role_definition_name"
          id="role_definition_name"
          value={data.role_definition_name}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="AD Group Name" id="ad_group_name">
        <Input
          type="text"
          name="ad_group_name"
          id="ad_group_name"
          value={data.ad_group_name}
          onChange={onInputChange}
        />
      </FormField>
    </FormSectionWrapper>
  );
};

export default RGPermissionsStep;
