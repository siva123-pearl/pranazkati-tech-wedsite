import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicSiteSettings,
  fetchPublishedCmsServices,
  type CmsServiceRecord,
  type SiteSettingsRecord,
} from '../lib/firestore-service';

interface SiteContextValue {
  siteSettings: SiteSettingsRecord;
  refreshSettings: () => Promise<void>;
  cmsServiceOverrides: Record<string, CmsServiceRecord>;
  refreshCmsServices: () => Promise<void>;
  enquiryDrawerOpen: boolean;
  preselectedService: string;
  openEnquiryDrawer: (serviceName?: string) => void;
  closeEnquiryDrawer: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [siteSettings, setSiteSettings] = useState<SiteSettingsRecord>(DEFAULT_SITE_SETTINGS);
  const [cmsServiceOverrides, setCmsServiceOverrides] = useState<Record<string, CmsServiceRecord>>({});
  const [enquiryDrawerOpen, setEnquiryDrawerOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('Software Development');

  const refreshSettings = useCallback(async () => {
    const data = await fetchPublicSiteSettings();
    setSiteSettings(data);
  }, []);

  const refreshCmsServices = useCallback(async () => {
    try {
      const items = await fetchPublishedCmsServices();
      const map: Record<string, CmsServiceRecord> = {};
      for (const item of items) {
        map[item.slug] = item;
      }
      setCmsServiceOverrides(map);
    } catch {
      // Public CMS overrides are optional; fall back to static definitions gracefully
    }
  }, []);

  useEffect(() => {
    void refreshSettings();
    void refreshCmsServices();
  }, [refreshSettings, refreshCmsServices]);

  const openEnquiryDrawer = useCallback((serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setEnquiryDrawerOpen(true);
  }, []);

  const closeEnquiryDrawer = useCallback(() => {
    setEnquiryDrawerOpen(false);
  }, []);

  return (
    <SiteContext.Provider
      value={{
        siteSettings,
        refreshSettings,
        cmsServiceOverrides,
        refreshCmsServices,
        enquiryDrawerOpen,
        preselectedService,
        openEnquiryDrawer,
        closeEnquiryDrawer,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
