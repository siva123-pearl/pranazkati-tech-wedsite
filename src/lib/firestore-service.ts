import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { isValidImageSrc, MAX_STORED_PHOTO_LENGTH } from './image-upload';

export const PORTFOLIO_CATEGORIES = [
  'Web Development',
  'Mobile Applications',
  'Healthcare Software',
  'ERP Solutions',
  'AI Projects',
  'AI Advertisements',
  'Films and Commercials',
  '3D Animations',
  'Digital Marketing',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type EnquiryStatus = 'new' | 'in_review' | 'responded' | 'archived';

export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  sourcePage: string;
  website?: string; // honeypot
}

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  sourcePage: string;
  status: EnquiryStatus;
  createdAt?: Timestamp | null;
}

export interface PortfolioProjectRecord {
  id: string;
  title: string;
  slug: string;
  category: PortfolioCategory;
  summary: string;
  details: string;
  mediaType: 'image' | 'video';
  mediaUrl?: string;
  thumbnailUrl?: string;
  projectUrl?: string;
  deliverables?: string[];
  published: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type EmploymentStatus = 'active' | 'on_leave' | 'inactive';

export interface EmployeeRecord {
  id: string;
  fullName: string;
  employeeCode?: string;
  designation: string;
  department: string;
  email?: string;
  phone?: string;
  joiningDate?: string;
  employmentStatus: EmploymentStatus;
  skills?: string;
  bio?: string;
  photoUrl?: string;
  showOnWebsite: boolean;
  sortOrder: number;
  updatedBy: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface TeamMemberPublicRecord {
  id: string;
  fullName: string;
  designation: string;
  department: string;
  bio?: string;
  photoUrl?: string;
  sortOrder: number;
  published: boolean;
  updatedBy: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface CmsServiceRecord {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
  updatedBy: string;
  updatedAt?: Timestamp | null;
}

export interface ArticleRecord {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  published: boolean;
  authorUid: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface SiteSettingsRecord {
  companyName: string;
  email?: string;
  phone?: string;
  whatsappNumber?: string;
  address?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsRecord = {
  companyName: 'PranaZakti Technology',
  email: 'hello@pranazaktitechnogang.in',
  phone: '+91 88077 88881 / +91 97878 57456',
  whatsappNumber: '918807788881',
  address: 'Salem, Tamil Nadu, India',
  linkedinUrl: '',
  instagramUrl: 'https://www.instagram.com/reel/DgrIZEOKWYH/?evlk=MWVlMmRzZ2s1YjFoMA==',
  youtubeUrl: 'https://www.youtube.com/@pranazaktitechnogang?si=6Zt92Rti2rJNBqsc',
  xUrl: '',
};

function makeId(prefix: string): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 14);
  return `${prefix}_${Date.now()}_${random}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<{ id: string }> {
  const validateRes = await fetch('/api/enquiries/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const validateJson = (await validateRes.json()) as {
    ok: boolean;
    error?: string;
    sanitized?: {
      name: string;
      email: string;
      phone: string;
      company: string;
      service: string;
      budget: string;
      message: string;
      sourcePage: string;
    };
  };

  if (!validateRes.ok || !validateJson.ok || !validateJson.sanitized) {
    throw new Error(validateJson.error || 'Please check your form details and try again.');
  }

  const clean = validateJson.sanitized;
  const enquiryId = makeId('enq');
  const docPath = 'enquiries';

  try {
    await setDoc(doc(db, docPath, enquiryId), {
      name: clean.name.slice(0, 120),
      email: clean.email.slice(0, 160),
      phone: clean.phone.slice(0, 30),
      company: clean.company.slice(0, 120),
      service: clean.service.slice(0, 100),
      budget: clean.budget.slice(0, 60),
      message: clean.message.slice(0, 3000),
      sourcePage: clean.sourcePage.slice(0, 120),
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return { id: enquiryId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${docPath}/${enquiryId}`);
  }
}

export async function fetchPublicSiteSettings(): Promise<SiteSettingsRecord> {
  const path = 'site_settings/public_profile';
  try {
    const snap = await getDoc(doc(db, 'site_settings', 'public_profile'));
    if (!snap.exists()) {
      return DEFAULT_SITE_SETTINGS;
    }
    const data = snap.data() as Partial<SiteSettingsRecord>;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
    };
  } catch (error) {
    console.warn('Using default public site profile:', error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function fetchPublishedPortfolio(): Promise<PortfolioProjectRecord[]> {
  const path = 'portfolio_projects';
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      orderBy('createdAt', 'desc'),
      limit(50),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PortfolioProjectRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedArticles(): Promise<ArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      orderBy('createdAt', 'desc'),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ArticleRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedCmsServices(): Promise<CmsServiceRecord[]> {
  const path = 'cms_services';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CmsServiceRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// --- Admin CRUD ---

export async function fetchAllEnquiries(): Promise<EnquiryRecord[]> {
  const path = 'enquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await updateDoc(doc(db, 'enquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  const path = `enquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'enquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllPortfolioAdmin(): Promise<PortfolioProjectRecord[]> {
  const path = 'portfolio_projects';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PortfolioProjectRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePortfolioProject(
  project: Omit<PortfolioProjectRecord, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'> & { id?: string },
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = project.id || makeId('prj');
  const path = `portfolio_projects/${id}`;
  const rawSlug = project.slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
  const cleanSlug = rawSlug.length >= 2 ? rawSlug : 'project';

  const deliverables = (project.deliverables ?? []).slice(0, 10).map((d) => d.trim().slice(0, 100)).filter(Boolean);

  try {
    if (project.id) {
      await updateDoc(doc(db, 'portfolio_projects', id), {
        title: project.title.trim().slice(0, 160),
        slug: cleanSlug,
        category: project.category,
        summary: project.summary.trim().slice(0, 400),
        details: project.details.trim().slice(0, 4000),
        mediaType: project.mediaType,
        mediaUrl: (project.mediaUrl || '').trim().slice(0, 500),
        thumbnailUrl: (project.thumbnailUrl || '').trim().slice(0, 500),
        projectUrl: (project.projectUrl || '').trim().slice(0, 500),
        deliverables,
        published: Boolean(project.published),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'portfolio_projects', id), {
        title: project.title.trim().slice(0, 160),
        slug: cleanSlug,
        category: project.category,
        summary: project.summary.trim().slice(0, 400),
        details: project.details.trim().slice(0, 4000),
        mediaType: project.mediaType,
        mediaUrl: (project.mediaUrl || '').trim().slice(0, 500),
        thumbnailUrl: (project.thumbnailUrl || '').trim().slice(0, 500),
        projectUrl: (project.projectUrl || '').trim().slice(0, 500),
        deliverables,
        published: Boolean(project.published),
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, project.id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deletePortfolioProject(id: string): Promise<void> {
  const path = `portfolio_projects/${id}`;
  try {
    await deleteDoc(doc(db, 'portfolio_projects', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchAllCmsServicesAdmin(): Promise<CmsServiceRecord[]> {
  const path = 'cms_services';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CmsServiceRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCmsService(
  serviceData: Omit<CmsServiceRecord, 'id' | 'updatedBy' | 'updatedAt'> & { id?: string },
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const cleanSlug = serviceData.slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  const id = (serviceData.id || cleanSlug).replace(/[^a-zA-Z0-9_-]/g, '');
  const path = `cms_services/${id}`;

  try {
    await setDoc(doc(db, 'cms_services', id), {
      slug: cleanSlug,
      title: serviceData.title.trim().slice(0, 140),
      tagline: serviceData.tagline.trim().slice(0, 240),
      seoTitle: serviceData.seoTitle.trim().slice(0, 160),
      seoDescription: serviceData.seoDescription.trim().slice(0, 320),
      published: Boolean(serviceData.published),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAllArticlesAdmin(): Promise<ArticleRecord[]> {
  const path = 'articles';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ArticleRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveArticle(
  article: Omit<ArticleRecord, 'id' | 'authorUid' | 'createdAt' | 'updatedAt'> & { id?: string },
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = article.id || makeId('art');
  const path = `articles/${id}`;
  const rawSlug = article.slug
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
  const cleanSlug = rawSlug.length >= 2 ? rawSlug : 'article';

  try {
    if (article.id) {
      await updateDoc(doc(db, 'articles', id), {
        title: article.title.trim().slice(0, 180),
        slug: cleanSlug,
        category: article.category.trim().slice(0, 60),
        excerpt: article.excerpt.trim().slice(0, 400),
        content: article.content.trim().slice(0, 15000),
        published: Boolean(article.published),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'articles', id), {
        title: article.title.trim().slice(0, 180),
        slug: cleanSlug,
        category: article.category.trim().slice(0, 60),
        excerpt: article.excerpt.trim().slice(0, 400),
        content: article.content.trim().slice(0, 15000),
        published: Boolean(article.published),
        authorUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, article.id ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteArticle(id: string): Promise<void> {
  const path = `articles/${id}`;
  try {
    await deleteDoc(doc(db, 'articles', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveSiteSettings(settings: SiteSettingsRecord): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const path = 'site_settings/public_profile';
  try {
    await setDoc(doc(db, 'site_settings', 'public_profile'), {
      companyName: settings.companyName.trim().slice(0, 120) || 'PranaZakti Technology',
      email: (settings.email || '').trim().slice(0, 160),
      phone: (settings.phone || '').trim().slice(0, 40),
      whatsappNumber: (settings.whatsappNumber || '').trim().slice(0, 40),
      address: (settings.address || '').trim().slice(0, 240),
      linkedinUrl: (settings.linkedinUrl || '').trim().slice(0, 300),
      instagramUrl: (settings.instagramUrl || '').trim().slice(0, 300),
      youtubeUrl: (settings.youtubeUrl || '').trim().slice(0, 300),
      xUrl: (settings.xUrl || '').trim().slice(0, 300),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// --- Public Team Showcase & Admin Employee Directory ---

export async function fetchPublishedTeamMembers(): Promise<TeamMemberPublicRecord[]> {
  const path = 'team_members';
  try {
    const q = query(collection(db, path), where('published', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<TeamMemberPublicRecord, 'id'>) }))
      .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  } catch (error) {
    console.warn('Using bundled default team members:', error);
    return [];
  }
}

export async function fetchAllEmployeesAdmin(): Promise<EmployeeRecord[]> {
  const path = 'employees';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<EmployeeRecord, 'id'>) }))
      .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveEmployeeRecord(
  employee: Omit<EmployeeRecord, 'id' | 'updatedBy' | 'createdAt' | 'updatedAt'> & { id?: string },
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const id = (employee.id || makeId('emp')).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
  const path = `employees/${id}`;
  const sortOrder = Math.max(0, Math.min(9999, Math.round(Number(employee.sortOrder) || 0)));

  const cleanFullName = employee.fullName.trim().slice(0, 120);
  const cleanCode = (employee.employeeCode || '').trim().slice(0, 40);
  const cleanDesignation = employee.designation.trim().slice(0, 120);
  const cleanDepartment = employee.department.trim().slice(0, 120);
  const cleanEmail = (employee.email || '').trim().slice(0, 160);
  const cleanPhone = (employee.phone || '').trim().slice(0, 40);
  const cleanJoiningDate = (employee.joiningDate || '').trim().slice(0, 30);
  const cleanSkills = (employee.skills || '').trim().slice(0, 300);
  const cleanBio = (employee.bio || '').trim().slice(0, 1500);
  const rawPhotoUrl = (employee.photoUrl || '').trim();
  if (rawPhotoUrl) {
    if (rawPhotoUrl.length > MAX_STORED_PHOTO_LENGTH) {
      throw new Error('Employee photo exceeds the maximum stored size. Please upload a smaller image.');
    }
    if (!isValidImageSrc(rawPhotoUrl)) {
      throw new Error('Employee photo must be a valid image URL or uploaded JPG, PNG, or WebP photo.');
    }
  }
  const cleanPhotoUrl = rawPhotoUrl;
  const showOnWebsite = Boolean(employee.showOnWebsite);

  try {
    const empRef = doc(db, 'employees', id);
    const existingEmp = employee.id ? await getDoc(empRef) : null;
    if (existingEmp && existingEmp.exists()) {
      await updateDoc(empRef, {
        fullName: cleanFullName,
        employeeCode: cleanCode,
        designation: cleanDesignation,
        department: cleanDepartment,
        email: cleanEmail,
        phone: cleanPhone,
        joiningDate: cleanJoiningDate,
        employmentStatus: employee.employmentStatus,
        skills: cleanSkills,
        bio: cleanBio,
        photoUrl: cleanPhotoUrl,
        showOnWebsite,
        sortOrder,
        updatedBy: uid,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(empRef, {
        fullName: cleanFullName,
        employeeCode: cleanCode,
        designation: cleanDesignation,
        department: cleanDepartment,
        email: cleanEmail,
        phone: cleanPhone,
        joiningDate: cleanJoiningDate,
        employmentStatus: employee.employmentStatus,
        skills: cleanSkills,
        bio: cleanBio,
        photoUrl: cleanPhotoUrl,
        showOnWebsite,
        sortOrder,
        updatedBy: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, employee.id ? OperationType.WRITE : OperationType.CREATE, path);
  }

  // Synchronize split non-PII public showcase document in team_members
  const publicDocRef = doc(db, 'team_members', id);
  const publicPath = `team_members/${id}`;
  try {
    if (showOnWebsite) {
      const existingPublic = await getDoc(publicDocRef);
      if (existingPublic.exists()) {
        await updateDoc(publicDocRef, {
          fullName: cleanFullName,
          designation: cleanDesignation,
          department: cleanDepartment,
          bio: cleanBio,
          photoUrl: cleanPhotoUrl,
          sortOrder,
          published: true,
          updatedBy: uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(publicDocRef, {
          fullName: cleanFullName,
          designation: cleanDesignation,
          department: cleanDepartment,
          bio: cleanBio,
          photoUrl: cleanPhotoUrl,
          sortOrder,
          published: true,
          updatedBy: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      const existingPublic = await getDoc(publicDocRef);
      if (existingPublic.exists()) {
        await deleteDoc(publicDocRef);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, publicPath);
  }

  return id;
}

export async function deleteEmployeeRecord(id: string): Promise<void> {
  const path = `employees/${id}`;
  try {
    await deleteDoc(doc(db, 'employees', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }

  try {
    const publicRef = doc(db, 'team_members', id);
    const snap = await getDoc(publicRef);
    if (snap.exists()) {
      await deleteDoc(publicRef);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `team_members/${id}`);
  }
}
