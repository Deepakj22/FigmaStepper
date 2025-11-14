export interface GroupNetworkSetup {
    adh_hub_vnet_name: string;
    adh_hub_resource_group_name: string;
    adh_group_azure_firewall_subnet_cidr: string;
    adh_group_azure_pe_subnet_cidr: string;
    adh_group_firewall_policy_id: string;
    adh_group_non_routable_network_cidr: string;
}
export interface ServiceBus {
    adh_group: string;
    adh_sub_group: string;
    adh_environment: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_group_subscription_type: string;
    adh_group_location: string;
    adh_routable_virtual_network_name: string;
    adh_routable_virtual_network_resource_group_name: string;
    adh_routable_virtual_network_pe_subnet_name: string;
    adh_public_network_access_enabled: boolean;
    adh_capacity: number;
}
export interface Adls {
    adh_group: string;
    adh_sub_group: string;
    adh_group_subscription_type: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_classification: string;
    purpose: string;
    location: string;
    location_prefix: string;
    account_kind: string;
    account_tier: string;
    access_tier: string;
    account_replication_type: string;
    is_hns_enabled: boolean;
    blob_delete_retention_policy: number;
    container_delete_retention_policy: number;
    public_network_access_enabled: boolean;
    file_system: string;
    file_system_path: string;
    catelog_type: string;
    catalog_group: string;
    subresource_names: string;
    resource_group_name: string;
    virtual_network_name: string;
    subnet_name: string;
}
export interface Kvinfra {
    adh_group: string;
    adh_sub_group: string;
    adh_group_subscription_type: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_environment: string;
    adh_classification: string;
    location: string;
    sku_name: string;
    soft_delete_retention_days: number;
    enabled_for_disk_encryption: boolean;
    purge_protection_enabled: boolean;
    public_network_access_enabled: boolean;
    subresource_names: string;
    resource_group_name: string;
    virtual_network_name: string;
    subnet_name: string;
}
export interface Databricks {
    adh_group: string;
    adh_sub_group: string;
    adh_environment: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_group_subscription_type: string;
    adh_group_location: string;
    no_public_ip: boolean;
    virtual_network_name: string;
    virtual_network_resource_group_name: string;
    private_subnet_endpoints: string;
    private_subnet_address_prefixes: string;
    public_subnet_address_prefixes: string;
    route_table_name: string;
    route_table_resource_group_name: string;
    public_network_access_enabled: boolean;
    routable_virtual_network_name: string;
    routable_virtual_network_pe_subnet_name: string;
    routable_virtual_network_resource_group_name: string;
}
export interface KVinfraCl {
    vault_name: string;
    user_principal_name: string;
    access_type: string;
    type: string;
    permissions_to_keys: string;
    permissions_to_secrets: string;
    permissions_to_certificates: string;
}
export interface AdlcaCl {
    storage_account_name: string;
    container_name: string;
    identity: string;
    access_path: string;
    permission_type: string;
    access_type: string;
    type: string;
    scope: string;
}
export interface RgPermissions {
    resource_group_name: string;
    role_definition_name: string;
    ad_group_name: string;
}
export interface Adf {
    adh_group: string;
    adh_sub_group: string;
    adh_group_subscription_type: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_classification: string;
    purpose: string;
    location: string;
    adh_environment: string;
    subresource_names: string;
    resource_group_name: string;
    virtual_network_name: string;
    subnet_name: string;
}
export interface Devops {
    project_name: string;
    target_Token: string;
    target_org: string;
    repos_list: [];
}
export interface AdditionalSubnet {
    adh_group: string;
    sequence_number: number;
    subnet_name: string;
    subnet_cidr: string;
    virtual_network_name: string;
    virtual_network_resource_group_name: string;
}
export interface SbPermissions {
    resource_group_name: string;
    service_bus_name: string;
    user_principal_name: string;
    service_principal_name: string;
    ad_group_name: string;
    managed_identity_id: string;
    app_registration_name: string;
    role_definition_name: string;
}
export interface AdfPermissions {
    resource_group_name: string;
    adf_name: string;
    user_principal_name: string;
    service_principal_name: string;
    ad_group_name: string;
    managed_identity_id: string;
    app_registration_name: string;
    role_definition_name: string;
}
export interface General {
    adh_group: string;
    adh_sub_group: string;
    adh_environment: string;
    adh_group_owner: string;
    adh_group_cost_center: string;
    adh_group_point_of_contact: string;
    adh_group_subscription_type: string;
    adh_group_location: string;
}

export interface MultiStepFormData {
    general: General;
    groupNetworkSetup: GroupNetworkSetup;
    serviceBus: ServiceBus;
    adls: Adls;
    kvinfra: Kvinfra;
    databricks: Databricks;
    kvinfraCl: KVinfraCl;
    adlcaCl: AdlcaCl;
    rgPermissions: RgPermissions;
    adf: Adf;
    devops: Devops;
    additionalSubnet: AdditionalSubnet;
    sbPermissions: SbPermissions;
    adfPermissions: AdfPermissions;
    submittedAt: string | Date;
}

