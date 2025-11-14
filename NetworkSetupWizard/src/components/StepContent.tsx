import type { MultiStepFormData } from "./type/types";
import AdditionalSubnetStep from "./steps/AdditionalSubnetStep";
import AdfPermissionsStep from "./steps/AdfPermissionsStep";
import AdfStep from "./steps/AdfStep";
import AdlcaclStep from "./steps/AdlcaclStep";
import AdlsStep from "./steps/AdlsStep";
import DatabricksStep from "./steps/DatabricksStep";
import DevopsStep from "./steps/DevopsStep";
import GeneralStep from "./steps/GeneralStep";
import GroupNetworkSetupStep from "./steps/GroupNetworkSetupStep";
import KVInfraClStep from "./steps/KVInfraClStep";
import KVInfraStep from "./steps/KVInfraStep";
import RGPermissionsStep from "./steps/RGPermissionsStep";
import SbPermissionsStep from "./steps/SbPermissionsStep";
import ServiceBusStep from "./steps/ServiceBusStep";


interface StepContentProps {
  activeStep: number;
  formData: MultiStepFormData;
  handleChange: (section: keyof MultiStepFormData, field: string, value: any) => void;
}

const StepContent: React.FC<StepContentProps> = ({ activeStep, formData, handleChange }) => {
  switch (activeStep) {
    case 0:
      return <GeneralStep data={formData.general} handleChange={handleChange} />;
    case 1:
      return <GroupNetworkSetupStep data={formData.groupNetworkSetup} handleChange={handleChange} />;
    case 2:
      return <ServiceBusStep data={formData.serviceBus} handleChange={handleChange} />;
    case 3:
      return <AdlsStep data={formData.adls} handleChange={handleChange} />;
    case 4:
      return <KVInfraStep data={formData.kvinfra} handleChange={handleChange} />;
    case 5:
      return <DatabricksStep data={formData.databricks} handleChange={handleChange} />;
    case 6:
      return <KVInfraClStep data={formData.kvinfraCl} handleChange={handleChange} />;
    case 7:
      return <AdlcaclStep data={formData.adlcaCl} handleChange={handleChange} />;
      case 8:
      return <RGPermissionsStep data={formData.rgPermissions} handleChange={handleChange} />;
    case 9:
      return <AdfStep data={formData.adf} handleChange={handleChange} />;
    case 10:
      return <DevopsStep data={formData.devops} handleChange={handleChange} />;
    case 11:
      return <AdditionalSubnetStep data={formData.additionalSubnet} handleChange={handleChange} />;
    case 12:
      return <SbPermissionsStep data={formData.sbPermissions} handleChange={handleChange} />;
    case 13:
      return <AdfPermissionsStep data={formData.adfPermissions} handleChange={handleChange} />;
    default:
      return <div>Unknown Step</div>;
  }
};

export default StepContent;
