export interface ManifestV3 {
  manifest_version: 3;
  name: string;
  version: string;
  description: string;
  icons?: {
    [key: string]: string;
  };
  action?: {
    default_popup?: string;
    default_icon?: {
      [key: string]: string;
    };
    default_title?: string;
  };
  background?: {
    service_worker: string;
    type?: 'module';
  };
  content_scripts?: Array<{
    matches: string[];
    js?: string[];
    css?: string[];
    run_at?: 'document_start' | 'document_end' | 'document_idle';
  }>;
  permissions?: string[];
  host_permissions?: string[];
  web_accessible_resources?: Array<{
    resources: string[];
    matches: string[];
  }>;
  content_security_policy?: {
    extension_pages?: string;
    sandbox?: string;
  };
  options_page?: string;
  options_ui?: {
    page: string;
    open_in_tab?: boolean;
  };
  commands?: {
    [key: string]: {
      suggested_key?: {
        default?: string;
        mac?: string;
        linux?: string;
        windows?: string;
      };
      description?: string;
    };
  };
  storage?: {
    managed_schema?: string;
  };
}

export interface BuildConfig {
  name: string;
  version: string;
  description: string;
  entryPoints: {
    popup?: string;
    options?: string;
    background?: string;
    contentScripts?: string[];
  };
  permissions?: string[];
  hostPermissions?: string[];
  icons?: {
    [key: string]: string;
  };
  outputDir?: string;
}

export interface ChromeMessage {
  type: string;
  payload?: any;
}

export interface StorageData {
  [key: string]: any;
}

export type StorageArea = 'local' | 'sync' | 'session';
