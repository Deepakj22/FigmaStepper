import React from "react";
import type { AdditionalSubnet } from "../type/types";
import { FormField, Input } from "../ui/FormElement";
import FormSectionWrapper from "../ui/FormSectionWrapper";

interface Props {
  data: AdditionalSubnet;
  handleChange: (
    section: "additionalSubnet",
    field: keyof AdditionalSubnet,
    value: string | number
  ) => void;
}

const AdditionalSubnetStep: React.FC<Props> = ({ data, handleChange }) => {
  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const val = type === "number" ? Number(value) : value;
    handleChange("additionalSubnet", name as keyof AdditionalSubnet, val);
  };
  return (
    <FormSectionWrapper>
      <FormField label="Sequence Number" id="sequence_number">
        <Input
          type="number"
          name="sequence_number"
          id="sequence_number"
          value={data.sequence_number}
          onChange={onInputChange}
          min="1"
        />
      </FormField>
      <FormField label="Subnet CIDR" id="subnet_cidr">
        <Input
          type="text"
          name="subnet_cidr"
          id="subnet_cidr"
          value={data.subnet_cidr}
          onChange={onInputChange}
          placeholder="e.g., 10.0.4.0/24"
        />
      </FormField>
    </FormSectionWrapper>
  );
};

export default AdditionalSubnetStep;
