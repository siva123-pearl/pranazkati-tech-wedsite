import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  FolderPlus,
  Inbox,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';
import { useAuth } from '../context/AuthContext';
import { optimizePortraitImage } from '../lib/image-upload';
import { useSite } from '../context/SiteContext';
import {
  deleteArticle,
  deleteEmployeeRecord,
  deleteEnquiry,
  deletePortfolioProject,
  fetchAllArticlesAdmin,
  fetchAllCmsServicesAdmin,
  fetchAllEmployeesAdmin,
  fetchAllEnquiries,
  fetchAllPortfolioAdmin,
  PORTFOLIO_CATEGORIES,
  saveArticle,
  saveCmsService,
  saveEmployeeRecord,
  savePortfolioProject,
  saveSiteSettings,
  updateEnquiryStatus,
  type ArticleRecord,
  type CmsServiceRecord,
  type EmployeeRecord,
  type EmploymentStatus,
  type EnquiryRecord,
  type EnquiryStatus,
  type PortfolioCategory,
  type PortfolioProjectRecord,
  type SiteSettingsRecord,
} from '../lib/firestore-service';
import { GENERATED_ASSETS, SERVICE_DEFINITIONS, TEAM_MEMBERS } from '../data/siteContent';

type AdminTab = 'enquiries' | 'portfolio' | 'employees' | 'services' | 'articles' | 'settings';

const TEAM_PORTRAIT_PRESETS = [
  { label: 'Raja Raja Cholan', url: '/src/assets/team/raja_raja_cholan.png' },
  { label: 'Prabu', url: '/src/assets/team/prabu.png' },
  { label: 'Sivaraman', url: '/src/assets/team/sivaraman.png' },
] as const;

const PORTFOLIO_THUMBNAIL_PRESETS = [
  { label: 'Software Studio', url: GENERATED_ASSETS.divisionTechnology },
  { label: 'Mobile Apps', url: GENERATED_ASSETS.serviceMobileApps },
  { label: 'Web Flagship', url: GENERATED_ASSETS.aboutWorkspace },
  { label: 'AI Automation', url: GENERATED_ASSETS.serviceAiAutomation },
  { label: 'Healthcare HMS', url: GENERATED_ASSETS.showcaseHealthcareErp },
  { label: 'ERP Workstation', url: GENERATED_ASSETS.serviceErpWarehouse },
  { label: 'AI Creative Stage', url: GENERATED_ASSETS.divisionCreativeStudio },
  { label: '4K & Drone Cinema', url: GENERATED_ASSETS.serviceDroneCinema },
  { label: '3D Animation', url: GENERATED_ASSETS.showcaseCreative3dFilm },
  { label: 'Digital Growth', url: GENERATED_ASSETS.divisionDigitalGrowth },
  { label: 'Social & Branding', url: GENERATED_ASSETS.serviceSocialBranding },
  { label: 'SEO & Search', url: GENERATED_ASSETS.serviceSeoSearch },
] as const;

export const AdminPage: React.FC = () => {
  const { authReady, user, isAdmin, signIn, signOutUser } = useAuth();
  const { siteSettings, refreshSettings, refreshCmsServices } = useSite();

  const [tab, setTab] = useState<AdminTab>('enquiries');
  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [projects, setProjects] = useState<PortfolioProjectRecord[]>([]);
  const [employees, setEmployees] = useState<EmployeeRecord[]>([]);
  const [cmsServices, setCmsServices] = useState<CmsServiceRecord[]>([]);
  const [articles, setArticles] = useState<ArticleRecord[]>([]);

  // Portfolio form state
  const [editingProjectId, setEditingProjectId] = useState<string | undefined>(undefined);
  const [prjTitle, setPrjTitle] = useState('');
  const [prjSlug, setPrjSlug] = useState('');
  const [prjCategory, setPrjCategory] = useState<PortfolioCategory>('Web Development');
  const [prjSummary, setPrjSummary] = useState('');
  const [prjDetails, setPrjDetails] = useState('');
  const [prjMediaType, setPrjMediaType] = useState<'image' | 'video'>('image');
  const [prjThumbUrl, setPrjThumbUrl] = useState('');
  const [prjMediaUrl, setPrjMediaUrl] = useState('');
  const [prjProjectUrl, setPrjProjectUrl] = useState('');
  const [prjDeliverables, setPrjDeliverables] = useState('');
  const [prjPublished, setPrjPublished] = useState(true);

  // Employee Details form & filter state
  const [editingEmployeeId, setEditingEmployeeId] = useState<string | undefined>(undefined);
  const [empFullName, setEmpFullName] = useState('');
  const [empCode, setEmpCode] = useState('');
  const [empDesignation, setEmpDesignation] = useState('');
  const [empDepartment, setEmpDepartment] = useState('PranaZakti Technology');
  const [empEmail, setEmpEmail] = useState('');
  const [empPhone, setEmpPhone] = useState('');
  const [empJoiningDate, setEmpJoiningDate] = useState('');
  const [empStatus, setEmpStatus] = useState<EmploymentStatus>('active');
  const [empSkills, setEmpSkills] = useState('');
  const [empBio, setEmpBio] = useState('');
  const [empPhotoUrl, setEmpPhotoUrl] = useState('');
  const [empPhotoUploading, setEmpPhotoUploading] = useState(false);
  const [empPhotoNote, setEmpPhotoNote] = useState<string | null>(null);
  const empPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const [empShowOnWebsite, setEmpShowOnWebsite] = useState(true);
  const [empSortOrder, setEmpSortOrder] = useState<number>(1);
  const [empSearch, setEmpSearch] = useState('');
  const [empStatusFilter, setEmpStatusFilter] = useState<'all' | EmploymentStatus>('all');
  const [syncingEmployees, setSyncingEmployees] = useState(false);

  // Article form state
  const [editingArticleId, setEditingArticleId] = useState<string | undefined>(undefined);
  const [artTitle, setArtTitle] = useState('');
  const [artSlug, setArtSlug] = useState('');
  const [artCategory, setArtCategory] = useState('Engineering');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artPublished, setArtPublished] = useState(true);

  // Service SEO override state
  const [srvSlug, setSrvSlug] = useState(SERVICE_DEFINITIONS[0].slug);
  const [srvTitle, setSrvTitle] = useState(SERVICE_DEFINITIONS[0].title);
  const [srvTagline, setSrvTagline] = useState(SERVICE_DEFINITIONS[0].tagline);
  const [srvSeoTitle, setSrvSeoTitle] = useState(SERVICE_DEFINITIONS[0].seoTitle);
  const [srvSeoDesc, setSrvSeoDesc] = useState(SERVICE_DEFINITIONS[0].seoDescription);
  const [srvPublished, setSrvPublished] = useState(true);

  // Site settings form state
  const [settingsForm, setSettingsForm] = useState<SiteSettingsRecord>(siteSettings);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  const [signingIn, setSigningIn] = useState(false);

  const handleSignIn = async () => {
    setSigningIn(true);
    setFeedback(null);
    try {
      await signIn();
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      const rawMessage =
        err instanceof Error
          ? err.message
          : 'Unable to sign in with Google. Please allow popups and try again.';

      if (code === 'auth/unauthorized-domain' || rawMessage.includes('auth/unauthorized-domain')) {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setFeedback({
          type: 'err',
          text: `Google Sign-In blocked (${host} is not in Firebase Authorized Domains). Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains.`,
        });
      } else {
        setFeedback({
          type: 'err',
          text: rawMessage,
        });
      }
    } finally {
      setSigningIn(false);
    }
  };

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    try {
      const results = await Promise.allSettled([
        fetchAllEnquiries(),
        fetchAllPortfolioAdmin(),
        fetchAllEmployeesAdmin(),
        fetchAllCmsServicesAdmin(),
        fetchAllArticlesAdmin(),
      ]);

      const errors: string[] = [];
      if (results[0].status === 'fulfilled') setEnquiries(results[0].value);
      else errors.push('enquiries');

      if (results[1].status === 'fulfilled') setProjects(results[1].value);
      else errors.push('portfolio');

      if (results[2].status === 'fulfilled') setEmployees(results[2].value);
      else errors.push('employees');

      if (results[3].status === 'fulfilled') setCmsServices(results[3].value);
      else errors.push('services');

      if (results[4].status === 'fulfilled') setArticles(results[4].value);
      else errors.push('articles');

      if (errors.length > 0) {
        setFeedback({
          type: 'err',
          text: `Some collections could not be loaded (${errors.join(', ')}). Check Firestore rules or refresh.`,
        });
      }
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to load admin records.',
      });
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAdmin, loadAdminData]);

  useEffect(() => {
    const existing = cmsServices.find((s) => s.slug === srvSlug);
    const fallback = SERVICE_DEFINITIONS.find((s) => s.slug === srvSlug);
    if (existing) {
      setSrvTitle(existing.title);
      setSrvTagline(existing.tagline);
      setSrvSeoTitle(existing.seoTitle);
      setSrvSeoDesc(existing.seoDescription);
      setSrvPublished(existing.published);
    } else if (fallback) {
      setSrvTitle(fallback.title);
      setSrvTagline(fallback.tagline);
      setSrvSeoTitle(fallback.seoTitle);
      setSrvSeoDesc(fallback.seoDescription);
      setSrvPublished(true);
    }
  }, [srvSlug, cmsServices]);

  const handleEnquiryStatusChange = async (id: string, status: EnquiryStatus) => {
    try {
      await updateEnquiryStatus(id, status);
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
      setFeedback({ type: 'ok', text: 'Enquiry status updated.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Update failed.' });
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    try {
      await deleteEnquiry(id);
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      setFeedback({ type: 'ok', text: 'Enquiry deleted.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await savePortfolioProject({
        id: editingProjectId,
        title: prjTitle,
        slug: prjSlug || prjTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: prjCategory,
        summary: prjSummary,
        details: prjDetails,
        mediaType: prjMediaType,
        thumbnailUrl: prjThumbUrl,
        mediaUrl: prjMediaUrl,
        projectUrl: prjProjectUrl,
        deliverables: prjDeliverables
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        published: prjPublished,
      });
      setEditingProjectId(undefined);
      setPrjTitle('');
      setPrjSlug('');
      setPrjSummary('');
      setPrjDetails('');
      setPrjThumbUrl('');
      setPrjMediaUrl('');
      setPrjProjectUrl('');
      setPrjDeliverables('');
      await loadAdminData();
      setFeedback({ type: 'ok', text: 'Portfolio project saved.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save project.' });
    }
  };

  const resetEmployeeForm = () => {
    setEditingEmployeeId(undefined);
    setEmpFullName('');
    setEmpCode('');
    setEmpDesignation('');
    setEmpDepartment('PranaZakti Technology');
    setEmpEmail('');
    setEmpPhone('');
    setEmpJoiningDate('');
    setEmpStatus('active');
    setEmpSkills('');
    setEmpBio('');
    setEmpPhotoUrl('');
    setEmpPhotoNote(null);
    if (empPhotoInputRef.current) {
      empPhotoInputRef.current.value = '';
    }
    setEmpShowOnWebsite(true);
    setEmpSortOrder(employees.length + 1);
  };

  const handleEmployeePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEmpPhotoUploading(true);
    setEmpPhotoNote(null);
    setFeedback(null);
    try {
      const { dataUrl, sizeKb } = await optimizePortraitImage(file);
      setEmpPhotoUrl(dataUrl);
      setEmpPhotoNote(`Uploaded photo ready (${sizeKb} KB)`);
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to process the selected photo.',
      });
    } finally {
      setEmpPhotoUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveEmployeeRecord({
        id: editingEmployeeId,
        fullName: empFullName,
        employeeCode: empCode,
        designation: empDesignation,
        department: empDepartment,
        email: empEmail,
        phone: empPhone,
        joiningDate: empJoiningDate,
        employmentStatus: empStatus,
        skills: empSkills,
        bio: empBio,
        photoUrl: empPhotoUrl,
        showOnWebsite: empShowOnWebsite,
        sortOrder: empSortOrder,
      });
      const wasEditing = Boolean(editingEmployeeId);
      resetEmployeeForm();
      await loadAdminData();
      setFeedback({
        type: 'ok',
        text: wasEditing
          ? 'Employee details updated and public team showcase synchronized.'
          : 'Employee added to directory.',
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to save employee details.',
      });
    }
  };

  const handleToggleEmployeeVisibility = async (emp: EmployeeRecord) => {
    try {
      await saveEmployeeRecord({
        id: emp.id,
        fullName: emp.fullName,
        employeeCode: emp.employeeCode,
        designation: emp.designation,
        department: emp.department,
        email: emp.email,
        phone: emp.phone,
        joiningDate: emp.joiningDate,
        employmentStatus: emp.employmentStatus,
        skills: emp.skills,
        bio: emp.bio,
        photoUrl: emp.photoUrl,
        showOnWebsite: !emp.showOnWebsite,
        sortOrder: emp.sortOrder,
      });
      await loadAdminData();
      setFeedback({
        type: 'ok',
        text: `${emp.fullName} is now ${!emp.showOnWebsite ? 'visible on' : 'hidden from'} the public website.`,
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to update visibility.',
      });
    }
  };

  const handleDeleteEmployee = async (emp: EmployeeRecord) => {
    try {
      await deleteEmployeeRecord(emp.id);
      if (editingEmployeeId === emp.id) {
        resetEmployeeForm();
      }
      await loadAdminData();
      setFeedback({ type: 'ok', text: `${emp.fullName} removed from employee directory.` });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to remove employee.',
      });
    }
  };

  const handleSyncDefaultEmployees = async () => {
    setSyncingEmployees(true);
    try {
      const existingIds = new Set(employees.map((e) => e.id));
      let createdCount = 0;
      for (let i = 0; i < TEAM_MEMBERS.length; i += 1) {
        const tm = TEAM_MEMBERS[i];
        if (!existingIds.has(tm.id)) {
          await saveEmployeeRecord({
            id: tm.id,
            fullName: tm.fullName,
            employeeCode: tm.employeeCode,
            designation: tm.designation,
            department: tm.department,
            email: '',
            phone: '',
            joiningDate: '',
            employmentStatus: 'active',
            skills: tm.skills,
            bio: '',
            photoUrl: tm.photoUrl,
            showOnWebsite: true,
            sortOrder: i + 1,
          });
          createdCount += 1;
        }
      }
      await loadAdminData();
      setFeedback({
        type: 'ok',
        text:
          createdCount > 0
            ? `Imported ${createdCount} default PranaZakti team member profile(s) into Employee Details.`
            : 'All default PranaZakti team profiles are already in your Employee Directory.',
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to sync default team profiles.',
      });
    } finally {
      setSyncingEmployees(false);
    }
  };

  const filteredEmployees = useMemo(() => {
    const q = empSearch.trim().toLowerCase();
    return employees.filter((emp) => {
      if (empStatusFilter !== 'all' && emp.employmentStatus !== empStatusFilter) return false;
      if (!q) return true;
      return (
        emp.fullName.toLowerCase().includes(q) ||
        (emp.employeeCode || '').toLowerCase().includes(q) ||
        emp.designation.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q) ||
        (emp.email || '').toLowerCase().includes(q) ||
        (emp.phone || '').toLowerCase().includes(q) ||
        (emp.skills || '').toLowerCase().includes(q)
      );
    });
  }, [employees, empSearch, empStatusFilter]);

  const handleSaveServiceOverride = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveCmsService({
        slug: srvSlug,
        title: srvTitle,
        tagline: srvTagline,
        seoTitle: srvSeoTitle,
        seoDescription: srvSeoDesc,
        published: srvPublished,
      });
      await loadAdminData();
      await refreshCmsServices();
      setFeedback({ type: 'ok', text: 'Service content & SEO metadata saved.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save service.' });
    }
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveArticle({
        id: editingArticleId,
        title: artTitle,
        slug: artSlug || artTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: artCategory,
        excerpt: artExcerpt,
        content: artContent,
        published: artPublished,
      });
      setEditingArticleId(undefined);
      setArtTitle('');
      setArtSlug('');
      setArtExcerpt('');
      setArtContent('');
      await loadAdminData();
      setFeedback({ type: 'ok', text: 'Article saved.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save article.' });
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await saveSiteSettings(settingsForm);
      await refreshSettings();
      setFeedback({ type: 'ok', text: 'Company contact and social settings updated.' });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Failed to save settings.' });
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Console | Pranazakti Technology"
        description="Secure administration dashboard for managing Pranazakti Technology enquiries, portfolio projects, services, articles, and company settings."
        canonicalPath="/admin"
      />

      <section className="pt-28 pb-20 min-h-screen bg-[#080D1B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs font-medium text-[#22D3EE]">CMS &amp; Enquiry Administration</p>
              <h1 className="font-display text-3xl font-semibold text-white">Pranazakti Admin Console</h1>
            </div>
            {user && (
              <div className="flex flex-wrap items-center gap-3">
                {isAdmin && (
                  <button
                    type="button"
                    disabled={loadingData}
                    onClick={() => void loadAdminData()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#22D3EE] bg-[#121D38] border border-[#22D3EE]/30 hover:bg-[#1B2B52] rounded-lg transition-colors disabled:opacity-60"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                    Refresh Data
                  </button>
                )}
                <span className="text-xs text-slate-300">{user.email}</span>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#121D38] border border-white/15 hover:border-white/30 rounded-lg transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {!authReady ? (
            <div className="py-16 flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-[#22D3EE] animate-spin" />
            </div>
          ) : !user ? (
            <div className="max-w-md mx-auto bg-[#0E162B] border border-white/10 rounded-2xl p-8 text-center space-y-5">
              <ShieldCheck className="w-10 h-10 text-[#22D3EE] mx-auto" />
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-white">Administrator Sign-In</h2>
                <p className="text-sm text-slate-400">
                  Sign in with your verified administrator Google account to manage customer enquiries, portfolio
                  items, employees, service SEO metadata, and company details.
                </p>
              </div>
              {feedback && feedback.type === 'err' && (
                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200 text-left">
                  {feedback.text}
                </div>
              )}
              <button
                type="button"
                disabled={signingIn}
                onClick={() => void handleSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors disabled:opacity-60"
              >
                {signingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
                {signingIn ? 'Signing In...' : 'Sign In with Google'}
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-lg mx-auto bg-[#0E162B] border border-rose-500/30 rounded-2xl p-8 text-center space-y-4">
              <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
              <h2 className="font-display text-xl font-semibold text-white">Access Restricted</h2>
              <p className="text-sm text-slate-300">
                The signed-in account ({user.email}) is not listed as a verified administrator for Pranazakti
                Technology.
              </p>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#121D38] border border-white/15 hover:border-white/30 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Switch Google Account
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Overview KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className="text-left bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-4 space-y-1 transition-colors"
                >
                  <p className="text-xs text-slate-400">Customer Enquiries</p>
                  <p className="font-display text-2xl font-semibold text-white font-mono-tabular">
                    {enquiries.length}
                  </p>
                  <p className="text-[11px] text-[#22D3EE]">
                    {enquiries.filter((e) => e.status === 'new').length} new awaiting review
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('portfolio')}
                  className="text-left bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-4 space-y-1 transition-colors"
                >
                  <p className="text-xs text-slate-400">Portfolio Projects</p>
                  <p className="font-display text-2xl font-semibold text-white font-mono-tabular">
                    {projects.length}
                  </p>
                  <p className="text-[11px] text-emerald-400">
                    {projects.filter((p) => p.published).length} published live
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('employees')}
                  className="text-left bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-4 space-y-1 transition-colors"
                >
                  <p className="text-xs text-slate-400">Employee Directory</p>
                  <p className="font-display text-2xl font-semibold text-white font-mono-tabular">
                    {employees.length}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {employees.filter((emp) => emp.showOnWebsite).length} shown on website
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('articles')}
                  className="text-left bg-[#0E162B] border border-white/10 hover:border-[#2563EB]/60 rounded-xl p-4 space-y-1 transition-colors"
                >
                  <p className="text-xs text-slate-400">Insights &amp; Articles</p>
                  <p className="font-display text-2xl font-semibold text-white font-mono-tabular">
                    {articles.length}
                  </p>
                  <p className="text-[11px] text-slate-300">
                    {articles.filter((a) => a.published).length} published articles
                  </p>
                </button>
              </div>
              {feedback && (
                <div
                  className={`flex items-center justify-between p-4 rounded-xl border text-sm ${
                    feedback.type === 'ok'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {feedback.type === 'ok' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-rose-400" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeedback(null)}
                    className="text-xs underline opacity-80 hover:opacity-100"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              {/* Navigation Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
                {(
                  [
                    { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
                    { id: 'portfolio', label: `Portfolio (${projects.length})`, icon: FolderPlus },
                    { id: 'employees', label: `Employees (${employees.length})`, icon: Users },
                    { id: 'services', label: 'Services & SEO', icon: ShieldCheck },
                    { id: 'articles', label: `Articles (${articles.length})`, icon: Plus },
                    { id: 'settings', label: 'Company Profile', icon: Settings },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = tab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#2563EB] text-white border-[#2563EB]'
                          : 'bg-[#0E162B] text-slate-300 border-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {loadingData && (
                <div className="py-8 flex items-center gap-2 text-sm text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" />
                  Loading records...
                </div>
              )}

              {/* TAB: ENQUIRIES */}
              {tab === 'enquiries' && (
                <div className="space-y-4">
                  {enquiries.length === 0 ? (
                    <div className="bg-[#0E162B] border border-white/10 rounded-xl p-10 text-center text-sm text-slate-400">
                      No customer enquiries submitted yet.
                    </div>
                  ) : (
                    enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-[#0E162B] border border-white/10 rounded-xl p-6 space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <h3 className="font-display text-lg font-semibold text-white">
                              {enq.name}{' '}
                              {enq.company ? <span className="text-slate-400 font-normal">· {enq.company}</span> : null}
                            </h3>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {enq.email}
                              {enq.phone ? ` · ${enq.phone}` : ''}
                              {' · '}
                              <span className="text-[#22D3EE]">{enq.service}</span>
                              {enq.budget ? ` · ${enq.budget}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`Status for ${enq.name}`}
                              value={enq.status}
                              onChange={(e) =>
                                void handleEnquiryStatusChange(enq.id, e.target.value as EnquiryStatus)
                              }
                              className="px-3 py-1.5 text-xs bg-[#080D1B] border border-white/15 rounded-lg text-white"
                            >
                              <option value="new">New</option>
                              <option value="in_review">In Review</option>
                              <option value="responded">Responded</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              type="button"
                              aria-label={`Delete enquiry from ${enq.name}`}
                              onClick={() => void handleDeleteEnquiry(enq.id)}
                              className="p-2 text-slate-400 hover:text-rose-400 rounded-lg border border-white/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-slate-200 leading-relaxed">{enq.message}</p>
                        <p className="font-mono-tabular text-xs text-slate-500">Source: {enq.sourcePage}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB: PORTFOLIO */}
              {tab === 'portfolio' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form
                    onSubmit={(e) => void handleSaveProject(e)}
                    className="lg:col-span-5 bg-[#0E162B] border border-white/10 rounded-xl p-6 space-y-4 self-start"
                  >
                    <h2 className="font-display text-lg font-semibold text-white">
                      {editingProjectId ? 'Edit Portfolio Project' : 'Add Portfolio Project'}
                    </h2>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={160}
                      value={prjTitle}
                      onChange={(e) => setPrjTitle(e.target.value)}
                      placeholder="Project Title (2-160 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <input
                      type="text"
                      maxLength={160}
                      value={prjSlug}
                      onChange={(e) => setPrjSlug(e.target.value)}
                      placeholder="url-slug (auto-generated if blank)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <select
                      value={prjCategory}
                      onChange={(e) => setPrjCategory(e.target.value as PortfolioCategory)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    >
                      {PORTFOLIO_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <select
                      value={prjMediaType}
                      onChange={(e) => setPrjMediaType(e.target.value as 'image' | 'video')}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    >
                      <option value="image">Image Showcase</option>
                      <option value="video">Video Showcase</option>
                    </select>
                    <div className="space-y-2">
                      <label className="block text-xs text-slate-400">Thumbnail Image</label>
                      <div className="flex items-start gap-3">
                        <div className="w-24 aspect-[16/10] rounded-lg overflow-hidden border border-white/15 bg-[#080D1B] shrink-0">
                          <MediaFrame
                            src={prjThumbUrl}
                            alt={prjTitle || 'Thumbnail preview'}
                            fallbackTitle="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <input
                          type="text"
                          maxLength={500}
                          value={prjThumbUrl}
                          onChange={(e) => setPrjThumbUrl(e.target.value)}
                          placeholder="Thumbnail URL (e.g. /src/assets/images/...)"
                          className="flex-1 px-3.5 py-2.5 text-xs bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {PORTFOLIO_THUMBNAIL_PRESETS.map((preset) => (
                          <button
                            key={preset.url}
                            type="button"
                            onClick={() => setPrjThumbUrl(preset.url)}
                            className={`px-2 py-1 text-[11px] rounded-md border transition-colors ${
                              prjThumbUrl === preset.url
                                ? 'bg-[#2563EB]/25 text-white border-[#2563EB]'
                                : 'text-slate-300 hover:text-white bg-[#121D38] border-white/10'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      type="text"
                      maxLength={500}
                      value={prjMediaUrl}
                      onChange={(e) => setPrjMediaUrl(e.target.value)}
                      placeholder="Video MP4 or Full Image URL (optional)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <input
                      type="url"
                      maxLength={500}
                      value={prjProjectUrl}
                      onChange={(e) => setPrjProjectUrl(e.target.value)}
                      placeholder="Live Project / Channel URL (optional)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <input
                      type="text"
                      value={prjDeliverables}
                      onChange={(e) => setPrjDeliverables(e.target.value)}
                      placeholder="Deliverables (comma-separated, max 10)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <textarea
                      required
                      minLength={10}
                      maxLength={400}
                      rows={2}
                      value={prjSummary}
                      onChange={(e) => setPrjSummary(e.target.value)}
                      placeholder="Short summary (10-400 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <textarea
                      required
                      minLength={10}
                      maxLength={4000}
                      rows={4}
                      value={prjDetails}
                      onChange={(e) => setPrjDetails(e.target.value)}
                      placeholder="Full project overview and architecture notes (min 10 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <label className="flex items-center gap-2 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={prjPublished}
                        onChange={(e) => setPrjPublished(e.target.checked)}
                      />
                      Publish on live website
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
                      >
                        {editingProjectId ? 'Update Project' : 'Save Project'}
                      </button>
                      {editingProjectId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProjectId(undefined);
                            setPrjTitle('');
                            setPrjSlug('');
                            setPrjSummary('');
                            setPrjDetails('');
                            setPrjThumbUrl('');
                            setPrjMediaUrl('');
                            setPrjProjectUrl('');
                            setPrjDeliverables('');
                          }}
                          className="px-4 py-2.5 text-xs text-slate-300 border border-white/15 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="lg:col-span-7 space-y-4">
                    {projects.length === 0 ? (
                      <div className="bg-[#0E162B] border border-white/10 rounded-xl p-8 text-sm text-slate-400">
                        No custom portfolio projects added yet. Studio Capability showcases remain active on the
                        public site until you publish projects here.
                      </div>
                    ) : (
                      projects.map((prj) => (
                        <div
                          key={prj.id}
                          className="bg-[#0E162B] border border-white/10 rounded-xl p-5 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <p className="text-xs text-[#22D3EE]">
                              {prj.category} · {prj.published ? 'Published' : 'Draft'}
                            </p>
                            <h3 className="font-display text-base font-semibold text-white">{prj.title}</h3>
                            <p className="text-sm text-slate-300">{prj.summary}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingProjectId(prj.id);
                                setPrjTitle(prj.title);
                                setPrjSlug(prj.slug);
                                setPrjCategory(prj.category);
                                setPrjSummary(prj.summary);
                                setPrjDetails(prj.details);
                                setPrjMediaType(prj.mediaType);
                                setPrjThumbUrl(prj.thumbnailUrl || '');
                                setPrjMediaUrl(prj.mediaUrl || '');
                                setPrjProjectUrl(prj.projectUrl || '');
                                setPrjDeliverables((prj.deliverables || []).join(', '));
                                setPrjPublished(prj.published);
                              }}
                              className="px-3 py-1.5 text-xs text-slate-200 border border-white/15 rounded-lg"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${prj.title}`}
                              onClick={async () => {
                                try {
                                  await deletePortfolioProject(prj.id);
                                  await loadAdminData();
                                  setFeedback({ type: 'ok', text: `Deleted project "${prj.title}".` });
                                } catch (err) {
                                  setFeedback({
                                    type: 'err',
                                    text: err instanceof Error ? err.message : 'Failed to delete project.',
                                  });
                                }
                              }}
                              className="p-1.5 text-slate-400 hover:text-rose-400 border border-white/10 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB: EMPLOYEE DETAILS */}
              {tab === 'employees' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form
                    onSubmit={(e) => void handleSaveEmployee(e)}
                    className="lg:col-span-5 bg-[#0E162B] border border-white/10 rounded-xl p-6 space-y-4 self-start lg:sticky lg:top-24"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold text-white">
                        {editingEmployeeId ? 'Edit Employee Details' : 'Add Employee Details'}
                      </h2>
                      {editingEmployeeId && (
                        <button
                          type="button"
                          onClick={resetEmployeeForm}
                          className="text-xs text-slate-400 hover:text-white underline"
                        >
                          Clear Form
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-slate-400 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          value={empFullName}
                          onChange={(e) => setEmpFullName(e.target.value)}
                          placeholder="e.g. Raja Raja Cholan"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Employee ID</label>
                        <input
                          type="text"
                          maxLength={40}
                          value={empCode}
                          onChange={(e) => setEmpCode(e.target.value)}
                          placeholder="PZ-001"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white font-mono-tabular"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Designation / Role *</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          value={empDesignation}
                          onChange={(e) => setEmpDesignation(e.target.value)}
                          placeholder="e.g. Lead Software Engineer"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Department *</label>
                        <input
                          type="text"
                          required
                          minLength={2}
                          maxLength={120}
                          list="pz-departments"
                          value={empDepartment}
                          onChange={(e) => setEmpDepartment(e.target.value)}
                          placeholder="Technology Solutions"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                        <datalist id="pz-departments">
                          <option value="PranaZakti Technology" />
                          <option value="Technology Solutions" />
                          <option value="AI & Creative Studio" />
                          <option value="Digital Growth" />
                          <option value="Media & 4K Production" />
                          <option value="Operations & HR" />
                        </datalist>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Work Email (Admin Only)</label>
                        <input
                          type="email"
                          maxLength={160}
                          value={empEmail}
                          onChange={(e) => setEmpEmail(e.target.value)}
                          placeholder="name@pranazaktitechnogang.in"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Phone Number (Admin Only)</label>
                        <input
                          type="text"
                          maxLength={40}
                          value={empPhone}
                          onChange={(e) => setEmpPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Joining Date</label>
                        <input
                          type="date"
                          value={empJoiningDate}
                          onChange={(e) => setEmpJoiningDate(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Status</label>
                        <select
                          value={empStatus}
                          onChange={(e) => setEmpStatus(e.target.value as EmploymentStatus)}
                          className="w-full px-3 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        >
                          <option value="active">Active</option>
                          <option value="on_leave">On Leave</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Display Order</label>
                        <input
                          type="number"
                          min={0}
                          max={9999}
                          value={empSortOrder}
                          onChange={(e) => setEmpSortOrder(Math.max(0, Number(e.target.value) || 0))}
                          className="w-full px-3 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white font-mono-tabular"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Skills &amp; Specializations</label>
                      <input
                        type="text"
                        maxLength={300}
                        value={empSkills}
                        onChange={(e) => setEmpSkills(e.target.value)}
                        placeholder="React, Node.js, Android, 4K Drone, AI Video..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Profile Bio / Notes</label>
                      <textarea
                        rows={3}
                        maxLength={1500}
                        value={empBio}
                        onChange={(e) => setEmpBio(e.target.value)}
                        placeholder="Brief role overview shown when published on the website team grid..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs text-slate-400">Employee Portrait Photo</label>
                      <div className="flex items-start gap-3">
                        <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden border border-white/15 bg-[#080D1B] shrink-0">
                          <MediaFrame
                            src={empPhotoUrl}
                            alt={empFullName || 'Employee portrait preview'}
                            fallbackTitle={empFullName || 'Photo'}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 space-y-2">
                          <input
                            ref={empPhotoInputRef}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(e) => void handleEmployeePhotoUpload(e)}
                            className="hidden"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              disabled={empPhotoUploading}
                              onClick={() => empPhotoInputRef.current?.click()}
                              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#121D38] hover:bg-[#1B2B52] border border-[#22D3EE]/35 rounded-lg transition-colors disabled:opacity-60"
                            >
                              {empPhotoUploading ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#22D3EE]" />
                              ) : (
                                <Upload className="w-3.5 h-3.5 text-[#22D3EE]" />
                              )}
                              {empPhotoUploading ? 'Optimizing...' : 'Upload Photo'}
                            </button>
                            {empPhotoUrl && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEmpPhotoUrl('');
                                  setEmpPhotoNote(null);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs text-slate-300 hover:text-rose-300 border border-white/15 rounded-lg transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            )}
                          </div>

                          {empPhotoUrl.startsWith('data:image/') ? (
                            <div className="px-3 py-2 text-xs bg-[#080D1B] border border-[#22D3EE]/30 rounded-lg text-slate-200">
                              {empPhotoNote || 'Uploaded portrait photo attached (click Save/Update to publish).'}
                            </div>
                          ) : (
                            <input
                              type="text"
                              maxLength={500}
                              value={empPhotoUrl}
                              onChange={(e) => {
                                setEmpPhotoUrl(e.target.value);
                                setEmpPhotoNote(null);
                              }}
                              placeholder="Or paste photo URL (/src/assets/team/... or https://...)"
                              className="w-full px-3.5 py-2 text-xs bg-[#080D1B] border border-white/15 rounded-lg text-white"
                            />
                          )}

                          <div className="flex flex-wrap gap-1.5">
                            {TEAM_PORTRAIT_PRESETS.map((preset) => (
                              <button
                                key={preset.url}
                                type="button"
                                onClick={() => {
                                  setEmpPhotoUrl(preset.url);
                                  setEmpPhotoNote(null);
                                }}
                                className="px-2 py-1 text-[11px] text-slate-300 hover:text-white bg-[#121D38] border border-white/10 rounded-md"
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 text-xs text-slate-300 pt-1">
                      <input
                        type="checkbox"
                        checked={empShowOnWebsite}
                        onChange={(e) => setEmpShowOnWebsite(e.target.checked)}
                        className="mt-0.5"
                      />
                      <span>
                        Show profile card on public Team sections (Home &amp; About). Email, phone, employee ID, and
                        joining date remain private to Admin only.
                      </span>
                    </label>

                    <div className="flex gap-3 pt-1">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
                      >
                        {editingEmployeeId ? 'Update Employee' : 'Save Employee'}
                      </button>
                      {editingEmployeeId && (
                        <button
                          type="button"
                          onClick={resetEmployeeForm}
                          className="px-4 py-2.5 text-xs text-slate-300 border border-white/15 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="bg-[#0E162B] border border-white/10 rounded-xl p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">Employee Directory</h3>
                          <p className="text-xs text-slate-400">
                            Manage staff contact records, roles, and public website visibility.
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={syncingEmployees}
                          onClick={() => void handleSyncDefaultEmployees()}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#22D3EE] bg-[#121D38] hover:bg-[#1B2B52] border border-[#22D3EE]/30 rounded-lg transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                        >
                          {syncingEmployees ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <RefreshCw className="w-3.5 h-3.5" />
                          )}
                          Sync Default Team ({TEAM_MEMBERS.length})
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            value={empSearch}
                            onChange={(e) => setEmpSearch(e.target.value)}
                            placeholder="Search by name, ID, role, skills, phone..."
                            className="w-full pl-9 pr-3 py-2 text-xs bg-[#080D1B] border border-white/15 rounded-lg text-white"
                          />
                        </div>
                        <select
                          aria-label="Filter employees by status"
                          value={empStatusFilter}
                          onChange={(e) => setEmpStatusFilter(e.target.value as 'all' | EmploymentStatus)}
                          className="px-3 py-2 text-xs bg-[#080D1B] border border-white/15 rounded-lg text-white"
                        >
                          <option value="all">All Statuses</option>
                          <option value="active">Active</option>
                          <option value="on_leave">On Leave</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>
                    </div>

                    {filteredEmployees.length === 0 ? (
                      <div className="bg-[#0E162B] border border-white/10 rounded-xl p-8 text-sm text-slate-400 space-y-2">
                        <p>
                          {employees.length === 0
                            ? 'No employee records stored in Firestore yet. Add an employee on the left or click "Sync Default Team" above to import Raja Raja Cholan, Prabu, and Sivaraman.'
                            : 'No employee records match your current search filter.'}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredEmployees.map((emp) => (
                          <div
                            key={emp.id}
                            className="bg-[#0E162B] border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row items-start justify-between gap-4"
                          >
                            <div className="flex items-start gap-4 flex-1 min-w-0">
                              <div className="w-16 aspect-[3/4] rounded-lg overflow-hidden border border-white/10 bg-[#121D38] shrink-0">
                                <MediaFrame
                                  src={emp.photoUrl}
                                  alt={emp.fullName}
                                  fallbackTitle={emp.fullName}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>

                              <div className="space-y-1.5 min-w-0">
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                                  {emp.employeeCode && (
                                    <span className="font-mono-tabular text-[#22D3EE]">{emp.employeeCode}</span>
                                  )}
                                  <span
                                    className={
                                      emp.employmentStatus === 'active'
                                        ? 'text-emerald-400 font-medium'
                                        : emp.employmentStatus === 'on_leave'
                                          ? 'text-amber-300 font-medium'
                                          : 'text-slate-400 font-medium'
                                    }
                                  >
                                    {emp.employmentStatus === 'active'
                                      ? 'Active'
                                      : emp.employmentStatus === 'on_leave'
                                        ? 'On Leave'
                                        : 'Inactive'}
                                  </span>
                                  <span className="text-slate-500">·</span>
                                  <span className={emp.showOnWebsite ? 'text-slate-300' : 'text-slate-500'}>
                                    {emp.showOnWebsite ? 'Shown on Website' : 'Internal Only'}
                                  </span>
                                </div>

                                <h4 className="font-display text-base font-semibold text-white">
                                  {emp.fullName}
                                </h4>
                                <p className="text-xs text-slate-300">
                                  {emp.designation} · {emp.department}
                                </p>

                                <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                                  {emp.email && (
                                    <span className="inline-flex items-center gap-1.5">
                                      <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
                                      {emp.email}
                                    </span>
                                  )}
                                  {emp.phone && (
                                    <span className="inline-flex items-center gap-1.5">
                                      <Phone className="w-3.5 h-3.5 text-[#22D3EE]" />
                                      {emp.phone}
                                    </span>
                                  )}
                                  {emp.joiningDate && (
                                    <span className="inline-flex items-center gap-1.5">
                                      <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                                      Joined {emp.joiningDate}
                                    </span>
                                  )}
                                </div>

                                {emp.skills && (
                                  <p className="text-xs text-slate-300 pt-1">
                                    <span className="text-slate-500">Skills:</span> {emp.skills}
                                  </p>
                                )}
                                {emp.bio && (
                                  <p className="text-xs text-slate-400 line-clamp-2">{emp.bio}</p>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                              <button
                                type="button"
                                title={emp.showOnWebsite ? 'Hide from public website' : 'Show on public website'}
                                aria-label={
                                  emp.showOnWebsite
                                    ? `Hide ${emp.fullName} from public website`
                                    : `Show ${emp.fullName} on public website`
                                }
                                onClick={() => void handleToggleEmployeeVisibility(emp)}
                                className="p-1.5 text-slate-300 hover:text-[#22D3EE] border border-white/10 rounded-lg"
                              >
                                {emp.showOnWebsite ? (
                                  <Eye className="w-4 h-4" />
                                ) : (
                                  <EyeOff className="w-4 h-4" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingEmployeeId(emp.id);
                                  setEmpFullName(emp.fullName);
                                  setEmpCode(emp.employeeCode || '');
                                  setEmpDesignation(emp.designation);
                                  setEmpDepartment(emp.department);
                                  setEmpEmail(emp.email || '');
                                  setEmpPhone(emp.phone || '');
                                  setEmpJoiningDate(emp.joiningDate || '');
                                  setEmpStatus(emp.employmentStatus);
                                  setEmpSkills(emp.skills || '');
                                  setEmpBio(emp.bio || '');
                                  setEmpPhotoUrl(emp.photoUrl || '');
                                  setEmpPhotoNote(null);
                                  setEmpShowOnWebsite(emp.showOnWebsite);
                                  setEmpSortOrder(emp.sortOrder ?? 1);
                                }}
                                className="px-3 py-1.5 text-xs text-slate-200 border border-white/15 rounded-lg hover:border-white/30"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${emp.fullName}`}
                                onClick={() => void handleDeleteEmployee(emp)}
                                className="p-1.5 text-slate-400 hover:text-rose-400 border border-white/10 rounded-lg"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB: SERVICES & SEO */}
              {tab === 'services' && (
                <form
                  onSubmit={(e) => void handleSaveServiceOverride(e)}
                  className="max-w-2xl bg-[#0E162B] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4"
                >
                  <h2 className="font-display text-lg font-semibold text-white">
                    Edit Service Copy &amp; SEO Metadata
                  </h2>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Select Service Page</label>
                    <select
                      value={srvSlug}
                      onChange={(e) => setSrvSlug(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    >
                      {SERVICE_DEFINITIONS.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title} ({s.division})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Service Display Title</label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={140}
                      value={srvTitle}
                      onChange={(e) => setSrvTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Hero Tagline</label>
                    <input
                      type="text"
                      required
                      minLength={5}
                      maxLength={240}
                      value={srvTagline}
                      onChange={(e) => setSrvTagline(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">SEO Meta Title</label>
                    <input
                      type="text"
                      required
                      minLength={5}
                      maxLength={160}
                      value={srvSeoTitle}
                      onChange={(e) => setSrvSeoTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">SEO Meta Description</label>
                    <textarea
                      rows={3}
                      required
                      minLength={10}
                      maxLength={320}
                      value={srvSeoDesc}
                      onChange={(e) => setSrvSeoDesc(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
                  >
                    Save Service SEO Override
                  </button>
                </form>
              )}

              {/* TAB: ARTICLES */}
              {tab === 'articles' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <form
                    onSubmit={(e) => void handleSaveArticle(e)}
                    className="lg:col-span-5 bg-[#0E162B] border border-white/10 rounded-xl p-6 space-y-4 self-start"
                  >
                    <h2 className="font-display text-lg font-semibold text-white">
                      {editingArticleId ? 'Edit Article' : 'Publish New Article'}
                    </h2>
                    <input
                      type="text"
                      required
                      minLength={4}
                      maxLength={180}
                      value={artTitle}
                      onChange={(e) => setArtTitle(e.target.value)}
                      placeholder="Article Headline (4-180 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <input
                      type="text"
                      maxLength={160}
                      value={artSlug}
                      onChange={(e) => setArtSlug(e.target.value)}
                      placeholder="article-slug (auto-generated if blank)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={60}
                      value={artCategory}
                      onChange={(e) => setArtCategory(e.target.value)}
                      placeholder="Category (e.g. AI, Healthcare, Engineering)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <textarea
                      required
                      minLength={10}
                      maxLength={400}
                      rows={2}
                      value={artExcerpt}
                      onChange={(e) => setArtExcerpt(e.target.value)}
                      placeholder="Excerpt (10-400 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <textarea
                      required
                      minLength={20}
                      maxLength={15000}
                      rows={5}
                      value={artContent}
                      onChange={(e) => setArtContent(e.target.value)}
                      placeholder="Full article body (min 20 chars)"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                    <label className="flex items-center gap-2 text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={artPublished}
                        onChange={(e) => setArtPublished(e.target.checked)}
                      />
                      Publish immediately
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
                      >
                        {editingArticleId ? 'Update Article' : 'Save Article'}
                      </button>
                      {editingArticleId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingArticleId(undefined);
                            setArtTitle('');
                            setArtSlug('');
                            setArtExcerpt('');
                            setArtContent('');
                          }}
                          className="px-4 py-2.5 text-xs text-slate-300 border border-white/15 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="lg:col-span-7 space-y-4">
                    {articles.length === 0 ? (
                      <div className="bg-[#0E162B] border border-white/10 rounded-xl p-8 text-sm text-slate-400">
                        No articles published yet. Use the form on the left to publish insights for the website.
                      </div>
                    ) : (
                      articles.map((art) => (
                        <div
                          key={art.id}
                          className="bg-[#0E162B] border border-white/10 rounded-xl p-5 flex items-start justify-between gap-4"
                        >
                          <div>
                            <p className="text-xs text-[#22D3EE]">
                              {art.category} · {art.published ? 'Published' : 'Draft'}
                            </p>
                            <h3 className="font-display text-base font-semibold text-white">{art.title}</h3>
                            <p className="text-sm text-slate-300 mt-1">{art.excerpt}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingArticleId(art.id);
                                setArtTitle(art.title);
                                setArtSlug(art.slug);
                                setArtCategory(art.category);
                                setArtExcerpt(art.excerpt);
                                setArtContent(art.content);
                                setArtPublished(art.published);
                              }}
                              className="px-3 py-1.5 text-xs text-slate-200 border border-white/15 rounded-lg"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete ${art.title}`}
                              onClick={async () => {
                                try {
                                  await deleteArticle(art.id);
                                  await loadAdminData();
                                  setFeedback({ type: 'ok', text: `Deleted article "${art.title}".` });
                                } catch (err) {
                                  setFeedback({
                                    type: 'err',
                                    text: err instanceof Error ? err.message : 'Failed to delete article.',
                                  });
                                }
                              }}
                              className="p-1.5 text-slate-400 hover:text-rose-400 border border-white/10 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* TAB: COMPANY SETTINGS */}
              {tab === 'settings' && (
                <form
                  onSubmit={(e) => void handleSaveSettings(e)}
                  className="max-w-2xl bg-[#0E162B] border border-white/10 rounded-xl p-6 sm:p-8 space-y-4"
                >
                  <h2 className="font-display text-lg font-semibold text-white">
                    Verified Company Contact &amp; Social Profile
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Company Name</label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        maxLength={120}
                        value={settingsForm.companyName}
                        onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Contact Email</label>
                      <input
                        type="email"
                        maxLength={160}
                        value={settingsForm.email || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Phone Number</label>
                      <input
                        type="text"
                        maxLength={40}
                        value={settingsForm.phone || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                        placeholder="+91 ..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">WhatsApp Number (with country code)</label>
                      <input
                        type="text"
                        maxLength={40}
                        value={settingsForm.whatsappNumber || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                        placeholder="9198XXXXXXXX"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Office Address</label>
                    <input
                      type="text"
                      maxLength={240}
                      value={settingsForm.address || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">LinkedIn URL</label>
                      <input
                        type="url"
                        value={settingsForm.linkedinUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, linkedinUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Instagram URL</label>
                      <input
                        type="url"
                        value={settingsForm.instagramUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, instagramUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">YouTube URL</label>
                      <input
                        type="url"
                        value={settingsForm.youtubeUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, youtubeUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">X / Twitter URL</label>
                      <input
                        type="url"
                        value={settingsForm.xUrl || ''}
                        onChange={(e) => setSettingsForm({ ...settingsForm, xUrl: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg"
                  >
                    Save Company Profile
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
