import React from "react";
import type { Adf } from "../type/types";
import { FormField, Input } from "../ui/FormElement";
import FormSectionWrapper from "../ui/FormSectionWrapper";

interface Props {
  data: Adf;
  handleChange: (
    section: "adf",
    field: keyof Adf,
    value: string | number | boolean
  ) => void;
}

const AdfStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange("adf", e.target.name as keyof Adf, e.target.value);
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

      <FormField label="Classification" id="adh_classification">
        <Input
          type="text"
          name="adh_classification"
          id="adh_classification"
          value={data.adh_classification}
          onChange={onInputChange}
        />
      </FormField>

      <FormField label="Purpose" id="purpose">
        <Input
          type="text"
          name="purpose"
          id="purpose"
          value={data.purpose}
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

      <FormField label="Environment" id="adh_environment">
        <Input
          type="text"
          name="adh_environment"
          id="adh_environment"
          value={data.adh_environment}
          onChange={onInputChange}
        />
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
  );
};

export default AdfStep;
