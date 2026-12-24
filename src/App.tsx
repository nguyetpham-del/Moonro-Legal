import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  signInWithGoogle,
  signOutAccount,
  testFirestoreConnection,
} from './lib/firebase';
import {
  ASSETS,
  DEMO_CONSULTATIONS,
  DEMO_CRM_LEADS,
  DEMO_ORDERS,
  SEEDED_BLOG_POSTS,
} from './data/legalData';
import type {
  BlogCategory,
  BlogPost,
  BlogStatus,
  ConsultationStatus,
  ConsultationTicket,
  CrmLead,
  HealthCheckPackage,
  LeadSource,
  LeadStage,
  OrderRecord,
  PageRoute,
  PaymentStatus,
  RiskLevel,
  ServiceTab,
} from './types/legal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CorporateServicesPage } from './components/CorporateServicesPage';
import { HealthCheckPage } from './components/HealthCheckPage';
import { LegalLookupPage } from './components/LegalLookupPage';
import { ConsultPage } from './components/ConsultPage';
import { BlogPage } from './components/BlogPage';
import { WorkingPrinciplesPage } from './components/WorkingPrinciplesPage';
import { CrmDashboard } from './components/CrmDashboard';
import { CheckoutModal } from './components/CheckoutModal';
import { BlogEditorModal } from './components/BlogEditorModal';
import { PRINCIPLES_SHARE_SLUG } from './data/workingPrinciples';
import { applySeoMeta, getSeoForRoute } from './utils/seo';

function tsToIso(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

const LOCAL_BLOG_STORAGE_KEY = 'moonro_local_blog_posts_v1';

function readLocalBlogPosts(): BlogPost[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_BLOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalBlogPosts(posts: BlogPost[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_BLOG_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage quota or iframe restrictions
  }
}

function isPrinciplesShareLocation(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    params.get('muc') === PRINCIPLES_SHARE_SLUG ||
    window.location.hash === `#${PRINCIPLES_SHARE_SLUG}`
  );
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    isPrinciplesShareLocation() ? 'principles' : 'home'
  );
  const [standalonePrinciples, setStandalonePrinciples] = useState<boolean>(() =>
    isPrinciplesShareLocation()
  );
  const [serviceTab, setServiceTab] = useState<ServiceTab>('incorporation');
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [toast, setToast] = useState<string>('');

  const [checkoutPackage, setCheckoutPackage] = useState<HealthCheckPackage | null>(null);
  const [blogEditorOpen, setBlogEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Domain state (synced from Firestore when authenticated; localStorage persistence for guest blog posts)
  const [remoteBlogPosts, setRemoteBlogPosts] = useState<BlogPost[]>([]);
  const [sessionBlogPosts, setSessionBlogPosts] = useState<BlogPost[]>(() => readLocalBlogPosts());
  const [syncingLocalBlogs, setSyncingLocalBlogs] = useState(false);
  const [leads, setLeads] = useState<CrmLead[]>(DEMO_CRM_LEADS);
  const [orders, setOrders] = useState<OrderRecord[]>(DEMO_ORDERS);
  const [consultations, setConsultations] = useState<ConsultationTicket[]>(DEMO_CONSULTATIONS);

  const isAdmin = isAdminUser(user);

  const showNotice = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 4500);
  }, []);

  // Test Firestore connection once on boot
  useEffect(() => {
    testFirestoreConnection();
  }, []);

  // Dynamically sync SEO title/description/OG tags per active route & service tab
  useEffect(() => {
    applySeoMeta(getSeoForRoute(route, serviceTab));
  }, [route, serviceTab]);

  // Listen to browser navigation changes for the standalone shareable link
  useEffect(() => {
    const syncFromUrl = () => {
      if (isPrinciplesShareLocation()) {
        setRoute('principles');
        setStandalonePrinciples(true);
      } else {
        setStandalonePrinciples(false);
      }
    };
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const enterStandalonePrinciples = useCallback(() => {
    setRoute('principles');
    setStandalonePrinciples(true);
    if (typeof window !== 'undefined') {
      const nextUrl = `${window.location.pathname}?muc=${PRINCIPLES_SHARE_SLUG}`;
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const exitStandaloneToRoute = useCallback((nextRoute: PageRoute) => {
    setStandalonePrinciples(false);
    setRoute(nextRoute);
    if (typeof window !== 'undefined' && isPrinciplesShareLocation()) {
      window.history.pushState(null, '', window.location.pathname);
    }
  }, []);

  // Persist local (pre-login) blog posts so page reloads never lose drafts or published posts
  useEffect(() => {
    writeLocalBlogPosts(sessionBlogPosts);
  }, [sessionBlogPosts]);

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthLoading(false);
    });
    return unsub;
  }, []);

  // Load published blogs publicly (and user's own drafts when signed in)
  const loadPublicBlogs = useCallback(async (activeUser: User | null) => {
    try {
      const pubQuery = query(
        collection(db, 'blogPosts'),
        where('status', '==', 'published'),
        limit(30)
      );
      const snap = await getDocs(pubQuery);
      const items: BlogPost[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title || ''),
          slug: String(data.slug || ''),
          category: (data.category || 'phap_ly_doanh_nghiep') as BlogCategory,
          excerpt: String(data.excerpt || ''),
          content: String(data.content || ''),
          coverImage: String(data.coverImage || ASSETS.blogMaStrategy),
          authorUid: String(data.authorUid || ''),
          authorName: String(data.authorName || 'Moonro Legal'),
          authorTitle: String(data.authorTitle || ''),
          tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          readTimeMinutes: Number(data.readTimeMinutes || 3),
          status: (data.status || 'published') as BlogStatus,
          publishedAt: data.publishedAt ? tsToIso(data.publishedAt) : null,
          createdAt: tsToIso(data.createdAt),
          updatedAt: tsToIso(data.updatedAt),
        };
      });

      if (activeUser && activeUser.emailVerified) {
        const admin = isAdminUser(activeUser);
        const ownQuery = admin
          ? query(collection(db, 'blogPosts'), limit(50))
          : query(
              collection(db, 'blogPosts'),
              where('authorUid', '==', activeUser.uid),
              limit(30)
            );
        try {
          const ownSnap = await getDocs(ownQuery);
          const mergedMap = new Map<string, BlogPost>();
          for (const it of items) mergedMap.set(it.id, it);
          for (const d of ownSnap.docs) {
            const data = d.data();
            mergedMap.set(d.id, {
              id: d.id,
              title: String(data.title || ''),
              slug: String(data.slug || ''),
              category: (data.category || 'phap_ly_doanh_nghiep') as BlogCategory,
              excerpt: String(data.excerpt || ''),
              content: String(data.content || ''),
              coverImage: String(data.coverImage || ASSETS.blogMaStrategy),
              authorUid: String(data.authorUid || ''),
              authorName: String(data.authorName || 'Moonro Legal'),
              authorTitle: String(data.authorTitle || ''),
              tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
              readTimeMinutes: Number(data.readTimeMinutes || 3),
              status: (data.status || 'draft') as BlogStatus,
              publishedAt: data.publishedAt ? tsToIso(data.publishedAt) : null,
              createdAt: tsToIso(data.createdAt),
              updatedAt: tsToIso(data.updatedAt),
            });
          }
          setRemoteBlogPosts(Array.from(mergedMap.values()));
          return;
        } catch {
          // Non-fatal fallback to public posts list
        }
      }

      setRemoteBlogPosts(items);
    } catch {
      // Quietly keep seeded articles visible if Firestore is unreachable or empty
    }
  }, []);

  // Load authenticated CRM / Orders / Consultations
  const loadPrivateWorkspace = useCallback(async (activeUser: User) => {
    if (!activeUser.emailVerified) return;
    const admin = isAdminUser(activeUser);

    try {
      const leadsQ = admin
        ? query(collection(db, 'crmLeads'), limit(50))
        : query(collection(db, 'crmLeads'), where('ownerId', '==', activeUser.uid), limit(50));
      const ordersQ = admin
        ? query(collection(db, 'orders'), limit(50))
        : query(collection(db, 'orders'), where('ownerId', '==', activeUser.uid), limit(50));
      const consultQ = admin
        ? query(collection(db, 'consultations'), limit(50))
        : query(collection(db, 'consultations'), where('ownerId', '==', activeUser.uid), limit(50));

      const [leadsSnap, ordersSnap, consultSnap] = await Promise.all([
        getDocs(leadsQ),
        getDocs(ordersQ),
        getDocs(consultQ),
      ]);

      const fetchedLeads: CrmLead[] = leadsSnap.docs.map((d) => {
        const x = d.data();
        return {
          id: d.id,
          ownerId: String(x.ownerId || ''),
          companyName: String(x.companyName || ''),
          contactName: String(x.contactName || ''),
          email: String(x.email || ''),
          phone: String(x.phone || ''),
          taxCode: String(x.taxCode || ''),
          packageInterest: String(x.packageInterest || ''),
          riskScore: Number(x.riskScore || 0),
          riskLevel: (x.riskLevel || 'chua_danh_gia') as RiskLevel | 'chua_danh_gia',
          stage: (x.stage || 'moi') as LeadStage,
          source: (x.source || 'crm_manual') as CrmLead['source'],
          notes: String(x.notes || ''),
          createdAt: tsToIso(x.createdAt),
          updatedAt: tsToIso(x.updatedAt),
        };
      });

      const fetchedOrders: OrderRecord[] = ordersSnap.docs.map((d) => {
        const x = d.data();
        return {
          id: d.id,
          orderCode: String(x.orderCode || ''),
          ownerId: String(x.ownerId || ''),
          companyName: String(x.companyName || ''),
          contactName: String(x.contactName || ''),
          email: String(x.email || ''),
          phone: String(x.phone || ''),
          taxCode: String(x.taxCode || ''),
          packageId: String(x.packageId || ''),
          packageName: String(x.packageName || ''),
          subtotal: Number(x.subtotal || 0),
          discountCode: String(x.discountCode || ''),
          discountAmount: Number(x.discountAmount || 0),
          vatAmount: Number(x.vatAmount || 0),
          totalAmount: Number(x.totalAmount || 0),
          paymentMethod: (x.paymentMethod || 'vietqr') as OrderRecord['paymentMethod'],
          paymentStatus: (x.paymentStatus || 'cho_thanh_toan') as PaymentStatus,
          createdAt: tsToIso(x.createdAt),
          updatedAt: tsToIso(x.updatedAt),
        };
      });

      const fetchedConsults: ConsultationTicket[] = consultSnap.docs.map((d) => {
        const x = d.data();
        return {
          id: d.id,
          ticketCode: String(x.ticketCode || ''),
          ownerId: String(x.ownerId || ''),
          clientName: String(x.clientName || ''),
          companyName: String(x.companyName || ''),
          email: String(x.email || ''),
          domain: String(x.domain || ''),
          urgency: (x.urgency || 'uu_tien') as ConsultationTicket['urgency'],
          subject: String(x.subject || ''),
          summary: String(x.summary || ''),
          ndaAccepted: Boolean(x.ndaAccepted),
          status: (x.status || 'cho_phan_hoi') as ConsultationStatus,
          createdAt: tsToIso(x.createdAt),
          updatedAt: tsToIso(x.updatedAt),
        };
      });

      setLeads(fetchedLeads.length > 0 ? fetchedLeads : DEMO_CRM_LEADS);
      setOrders(fetchedOrders.length > 0 ? fetchedOrders : DEMO_ORDERS);
      setConsultations(fetchedConsults.length > 0 ? fetchedConsults : DEMO_CONSULTATIONS);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'crmLeads/orders/consultations');
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    loadPublicBlogs(user);
    if (user && user.emailVerified) {
      loadPrivateWorkspace(user).catch(() => {
        // Error already logged cleanly via handleFirestoreError
      });
    } else {
      setLeads(DEMO_CRM_LEADS);
      setOrders(DEMO_ORDERS);
      setConsultations(DEMO_CONSULTATIONS);
    }
  }, [authLoading, user, loadPublicBlogs, loadPrivateWorkspace]);

  const combinedBlogPosts = [...sessionBlogPosts, ...remoteBlogPosts, ...SEEDED_BLOG_POSTS]
    .filter((post, idx, arr) => arr.findIndex((p) => p.id === post.id) === idx)
    .sort((a, b) => {
      const timeA = Date.parse(a.publishedAt || a.updatedAt || a.createdAt) || 0;
      const timeB = Date.parse(b.publishedAt || b.updatedAt || b.createdAt) || 0;
      return timeB - timeA;
    });

  const canManagePost = useCallback(
    (post: BlogPost): boolean => {
      if (post.isSeeded) return false;
      if (sessionBlogPosts.some((p) => p.id === post.id)) return true;
      if (!user || !user.emailVerified) return false;
      return isAdmin || post.authorUid === user.uid;
    },
    [user, isAdmin, sessionBlogPosts]
  );

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
      showNotice('Đăng nhập thành công. Dữ liệu CRM đã được đồng bộ.');
    } catch (err) {
      showNotice(err instanceof Error ? 'Đăng nhập chưa hoàn tất. Vui lòng thử lại.' : 'Lỗi đăng nhập.');
    }
  };

  const handleSignOut = async () => {
    await signOutAccount();
    showNotice('Đã đăng xuất khỏi cổng quản trị.');
  };

  // Save Lead from Health Check Diagnostic
  const handleSaveHealthCheckLead = async (payload: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    riskScore: number;
    riskLevel: RiskLevel;
  }) => {
    const nowIso = new Date().toISOString();
    if (user && user.emailVerified) {
      try {
        const ref = await addDoc(collection(db, 'crmLeads'), {
          ownerId: user.uid,
          companyName: payload.companyName.slice(0, 160),
          contactName: payload.contactName.slice(0, 120),
          email: payload.email.slice(0, 160),
          phone: payload.phone.slice(0, 24),
          packageInterest: payload.packageInterest.slice(0, 120),
          riskScore: payload.riskScore,
          riskLevel: payload.riskLevel,
          stage: 'moi',
          source: 'kham_phap_ly',
          notes: `Kết quả sàng lọc nhanh: ${payload.riskScore}/100 điểm.`,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setLeads((prev) => [
          {
            id: ref.id,
            ownerId: user.uid,
            ...payload,
            taxCode: '',
            stage: 'moi',
            source: 'kham_phap_ly',
            notes: `Kết quả sàng lọc nhanh: ${payload.riskScore}/100 điểm.`,
            createdAt: nowIso,
            updatedAt: nowIso,
          },
          ...prev.filter((x) => !x.isDemo),
        ]);
        showNotice('Đã lưu kết quả khám pháp lý vào CRM.');
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'crmLeads');
      }
    }

    setLeads((prev) => [
      {
        id: `session-lead-${Date.now()}`,
        ownerId: 'guest',
        ...payload,
        taxCode: '',
        stage: 'moi',
        source: 'kham_phap_ly',
        notes: `Kết quả sàng lọc nhanh: ${payload.riskScore}/100 điểm.`,
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
    showNotice('Đã ghi nhận hồ sơ vào phiên hiện tại. Đăng nhập CRM để đồng bộ đám mây.');
  };

  // Save Lead from Business Incorporation / IP & Brand Services
  const handleSaveServiceLead = async (payload: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    riskScore: number;
    riskLevel: RiskLevel | 'chua_danh_gia';
    source: LeadSource;
    notes: string;
  }) => {
    const nowIso = new Date().toISOString();
    if (user && user.emailVerified) {
      try {
        const ref = await addDoc(collection(db, 'crmLeads'), {
          ownerId: user.uid,
          companyName: payload.companyName.slice(0, 160),
          contactName: payload.contactName.slice(0, 120),
          email: payload.email.slice(0, 160),
          phone: payload.phone.slice(0, 24),
          packageInterest: payload.packageInterest.slice(0, 120),
          riskScore: payload.riskScore,
          riskLevel: payload.riskLevel,
          stage: 'moi',
          source: payload.source,
          notes: payload.notes.slice(0, 2000),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setLeads((prev) => [
          {
            id: ref.id,
            ownerId: user.uid,
            ...payload,
            taxCode: '',
            stage: 'moi',
            createdAt: nowIso,
            updatedAt: nowIso,
          },
          ...prev.filter((x) => !x.isDemo),
        ]);
        showNotice('Đã lưu yêu cầu dịch vụ vào Firestore CRM.');
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'crmLeads');
      }
    }

    setLeads((prev) => [
      {
        id: `session-lead-${Date.now()}`,
        ownerId: 'guest',
        ...payload,
        taxCode: '',
        stage: 'moi',
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
    showNotice('Đã ghi nhận yêu cầu dịch vụ vào phiên hiện tại. Đăng nhập CRM để đồng bộ đám mây.');
  };

  const openServiceTab = (tab: ServiceTab) => {
    setServiceTab(tab);
    setRoute('services');
  };

  // Manual Lead in CRM
  const handleCreateManualLead = async (payload: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    notes: string;
  }) => {
    const nowIso = new Date().toISOString();
    if (user && user.emailVerified) {
      try {
        const ref = await addDoc(collection(db, 'crmLeads'), {
          ownerId: user.uid,
          companyName: payload.companyName.slice(0, 160),
          contactName: payload.contactName.slice(0, 120),
          email: payload.email.slice(0, 160),
          phone: payload.phone.slice(0, 24),
          packageInterest: payload.packageInterest.slice(0, 120),
          riskScore: 0,
          riskLevel: 'chua_danh_gia',
          stage: 'moi',
          source: 'crm_manual',
          notes: payload.notes.slice(0, 2000),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setLeads((prev) => [
          {
            id: ref.id,
            ownerId: user.uid,
            ...payload,
            taxCode: '',
            riskScore: 0,
            riskLevel: 'chua_danh_gia',
            stage: 'moi',
            source: 'crm_manual',
            createdAt: nowIso,
            updatedAt: nowIso,
          },
          ...prev.filter((x) => !x.isDemo),
        ]);
        showNotice('Đã thêm khách hàng mới vào Firestore CRM.');
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'crmLeads');
      }
    }

    setLeads((prev) => [
      {
        id: `session-lead-${Date.now()}`,
        ownerId: 'guest',
        ...payload,
        taxCode: '',
        riskScore: 0,
        riskLevel: 'chua_danh_gia',
        stage: 'moi',
        source: 'crm_manual',
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
    showNotice('Đã thêm khách hàng vào phiên trải nghiệm.');
  };

  const handleUpdateLeadStage = async (lead: CrmLead, stage: LeadStage) => {
    if (!lead.isDemo && user && isAdmin) {
      try {
        await updateDoc(doc(db, 'crmLeads', lead.id), {
          stage,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `crmLeads/${lead.id}`);
      }
    }
    setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, stage } : l)));
  };

  // Online Payment Order
  const handleConfirmOrder = async (
    orderPayload: Omit<OrderRecord, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>
  ) => {
    const nowIso = new Date().toISOString();
    if (user && user.emailVerified) {
      try {
        const ref = await addDoc(collection(db, 'orders'), {
          ...orderPayload,
          ownerId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await addDoc(collection(db, 'crmLeads'), {
          ownerId: user.uid,
          companyName: orderPayload.companyName.slice(0, 160),
          contactName: orderPayload.contactName.slice(0, 120),
          email: orderPayload.email.slice(0, 160),
          phone: orderPayload.phone.slice(0, 24),
          taxCode: orderPayload.taxCode.slice(0, 20),
          packageInterest: orderPayload.packageName.slice(0, 120),
          riskScore: 0,
          riskLevel: 'chua_danh_gia',
          stage: 'da_bao_gia',
          source: 'thanh_toan',
          notes: `Đặt gói ${orderPayload.packageName}, mã đơn ${orderPayload.orderCode}.`,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setOrders((prev) => [
          { id: ref.id, ownerId: user.uid, ...orderPayload, createdAt: nowIso, updatedAt: nowIso },
          ...prev.filter((o) => !o.isDemo),
        ]);
        showNotice(`Đơn hàng ${orderPayload.orderCode} đã đồng bộ vào CRM.`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'orders');
      }
    }

    setOrders((prev) => [
      {
        id: `session-order-${Date.now()}`,
        ownerId: 'guest',
        ...orderPayload,
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
    setLeads((prev) => [
      {
        id: `session-lead-ord-${Date.now()}`,
        ownerId: 'guest',
        companyName: orderPayload.companyName,
        contactName: orderPayload.contactName,
        email: orderPayload.email,
        phone: orderPayload.phone,
        taxCode: orderPayload.taxCode,
        packageInterest: orderPayload.packageName,
        riskScore: 0,
        riskLevel: 'chua_danh_gia',
        stage: 'da_bao_gia',
        source: 'thanh_toan',
        notes: `Đơn hàng mô phỏng ${orderPayload.orderCode}.`,
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const handleUpdateOrderStatus = async (order: OrderRecord, status: PaymentStatus) => {
    if (!order.isDemo && user && isAdmin) {
      try {
        await updateDoc(doc(db, 'orders', order.id), {
          paymentStatus: status,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${order.id}`);
      }
    }
    setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, paymentStatus: status } : o)));
  };

  // Confidential Consultation Ticket
  const handleCreateTicket = async (
    payload: Omit<ConsultationTicket, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>
  ) => {
    const nowIso = new Date().toISOString();
    if (user && user.emailVerified) {
      try {
        const ref = await addDoc(collection(db, 'consultations'), {
          ...payload,
          ownerId: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setConsultations((prev) => [
          { id: ref.id, ownerId: user.uid, ...payload, createdAt: nowIso, updatedAt: nowIso },
          ...prev.filter((c) => !c.isDemo),
        ]);
        showNotice(`Phiếu tư vấn ${payload.ticketCode} đã lưu bảo mật.`);
        return;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'consultations');
      }
    }

    setConsultations((prev) => [
      {
        id: `session-consult-${Date.now()}`,
        ownerId: 'guest',
        ...payload,
        createdAt: nowIso,
        updatedAt: nowIso,
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const handleUpdateConsultationStatus = async (
    ticket: ConsultationTicket,
    status: ConsultationStatus
  ) => {
    if (!ticket.isDemo && user && isAdmin) {
      try {
        await updateDoc(doc(db, 'consultations', ticket.id), {
          status,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `consultations/${ticket.id}`);
      }
    }
    setConsultations((prev) => prev.map((c) => (c.id === ticket.id ? { ...c, status } : c)));
  };

  // Blog Write / Publish / Edit / Delete
  const handleSaveBlogPost = async (payload: {
    id?: string;
    title: string;
    slug: string;
    category: BlogCategory;
    excerpt: string;
    content: string;
    coverImage: string;
    authorName: string;
    authorTitle: string;
    tags: string[];
    readTimeMinutes: number;
    status: BlogStatus;
  }) => {
    const nowIso = new Date().toISOString();

    if (user && user.emailVerified) {
      try {
        const isExistingRemote = Boolean(payload.id && !payload.id.startsWith('session-blog-'));
        if (isExistingRemote && payload.id) {
          await updateDoc(doc(db, 'blogPosts', payload.id), {
            title: payload.title,
            slug: payload.slug,
            category: payload.category,
            excerpt: payload.excerpt,
            content: payload.content,
            coverImage: payload.coverImage,
            authorName: payload.authorName,
            authorTitle: payload.authorTitle,
            tags: payload.tags,
            readTimeMinutes: payload.readTimeMinutes,
            status: payload.status,
            publishedAt: payload.status === 'published' ? serverTimestamp() : null,
            updatedAt: serverTimestamp(),
          });
          setRemoteBlogPosts((prev) =>
            prev.map((p) =>
              p.id === payload.id
                ? {
                    ...p,
                    ...payload,
                    publishedAt: payload.status === 'published' ? nowIso : null,
                    updatedAt: nowIso,
                  }
                : p
            )
          );
          showNotice(payload.status === 'published' ? 'Đã cập nhật & đăng bài viết!' : 'Đã lưu thay đổi bản nháp.');
          return;
        }

        const ref = await addDoc(collection(db, 'blogPosts'), {
          title: payload.title,
          slug: payload.slug,
          category: payload.category,
          excerpt: payload.excerpt,
          content: payload.content,
          coverImage: payload.coverImage,
          authorUid: user.uid,
          authorName: payload.authorName,
          authorTitle: payload.authorTitle,
          tags: payload.tags,
          readTimeMinutes: payload.readTimeMinutes,
          status: payload.status,
          publishedAt: payload.status === 'published' ? serverTimestamp() : null,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        if (payload.id?.startsWith('session-blog-')) {
          setSessionBlogPosts((prev) => prev.filter((p) => p.id !== payload.id));
        }
        setRemoteBlogPosts((prev) => [
          {
            id: ref.id,
            ...payload,
            authorUid: user.uid,
            publishedAt: payload.status === 'published' ? nowIso : null,
            createdAt: nowIso,
            updatedAt: nowIso,
          },
          ...prev,
        ]);
        showNotice(payload.status === 'published' ? 'Bài viết đã được xuất bản công khai!' : 'Đã lưu bản nháp vào đám mây.');
        return;
      } catch (err) {
        handleFirestoreError(err, payload.id ? OperationType.UPDATE : OperationType.CREATE, 'blogPosts');
      }
    }

    // Guest session blog preview (allows instant writing/publishing UX before signing in)
    if (payload.id) {
      setSessionBlogPosts((prev) =>
        prev.map((p) =>
          p.id === payload.id
            ? {
                ...p,
                ...payload,
                publishedAt: payload.status === 'published' ? nowIso : null,
                updatedAt: nowIso,
              }
            : p
        )
      );
      showNotice('Đã cập nhật bài viết trong phiên hiện tại.');
    } else {
      setSessionBlogPosts((prev) => [
        {
          id: `session-blog-${Date.now()}`,
          ...payload,
          authorUid: 'session-guest',
          publishedAt: payload.status === 'published' ? nowIso : null,
          createdAt: nowIso,
          updatedAt: nowIso,
        },
        ...prev,
      ]);
      showNotice(
        payload.status === 'published'
          ? 'Đã lưu bài trên trình duyệt này. Đăng nhập Google để xuất bản công khai.'
          : 'Đã lưu bản nháp trên trình duyệt này.'
      );
    }
  };

  const handleSyncLocalBlogsToCloud = async () => {
    if (!user || !user.emailVerified) {
      await handleSignIn();
      return;
    }
    if (sessionBlogPosts.length === 0) return;

    setSyncingLocalBlogs(true);
    const syncedIds: string[] = [];
    const addedRemote: BlogPost[] = [];
    const nowIso = new Date().toISOString();

    try {
      for (const localPost of sessionBlogPosts) {
        const safeSlug = localPost.slug.length >= 3 ? localPost.slug.slice(0, 180) : `${localPost.slug}-bai-viet`;
        const ref = await addDoc(collection(db, 'blogPosts'), {
          title: localPost.title.slice(0, 200),
          slug: safeSlug,
          category: localPost.category,
          excerpt: localPost.excerpt.slice(0, 500),
          content: localPost.content.slice(0, 30000),
          coverImage: localPost.coverImage,
          authorUid: user.uid,
          authorName: localPost.authorName.slice(0, 120),
          authorTitle: localPost.authorTitle.slice(0, 120),
          tags: localPost.tags.slice(0, 8),
          readTimeMinutes: localPost.readTimeMinutes,
          status: localPost.status,
          publishedAt: localPost.status === 'published' ? serverTimestamp() : null,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        syncedIds.push(localPost.id);
        addedRemote.push({
          ...localPost,
          id: ref.id,
          authorUid: user.uid,
          publishedAt: localPost.status === 'published' ? nowIso : null,
          createdAt: nowIso,
          updatedAt: nowIso,
        });
      }
      if (addedRemote.length > 0) {
        setRemoteBlogPosts((prev) => [...addedRemote, ...prev]);
        setSessionBlogPosts((prev) => prev.filter((p) => !syncedIds.includes(p.id)));
        showNotice(`Đã đồng bộ ${addedRemote.length} bài viết lên hệ thống!`);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'blogPosts');
      showNotice('Đồng bộ chưa hoàn tất. Vui lòng thử lại.');
    } finally {
      setSyncingLocalBlogs(false);
    }
  };

  const handleTogglePublishBlog = async (post: BlogPost) => {
    const nextStatus: BlogStatus = post.status === 'published' ? 'draft' : 'published';
    const nowIso = new Date().toISOString();
    if (post.id.startsWith('session-blog-')) {
      setSessionBlogPosts((prev) =>
        prev.map((p) =>
          p.id === post.id ? { ...p, status: nextStatus, publishedAt: nextStatus === 'published' ? nowIso : null } : p
        )
      );
      return;
    }
    if (user && user.emailVerified) {
      try {
        await updateDoc(doc(db, 'blogPosts', post.id), {
          status: nextStatus,
          publishedAt: nextStatus === 'published' ? serverTimestamp() : null,
          updatedAt: serverTimestamp(),
        });
        setRemoteBlogPosts((prev) =>
          prev.map((p) =>
            p.id === post.id ? { ...p, status: nextStatus, publishedAt: nextStatus === 'published' ? nowIso : null } : p
          )
        );
        showNotice(nextStatus === 'published' ? 'Đã xuất bản bài viết.' : 'Đã chuyển về bản nháp.');
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `blogPosts/${post.id}`);
      }
    }
  };

  const handleDeleteBlog = async (post: BlogPost) => {
    if (post.id.startsWith('session-blog-')) {
      setSessionBlogPosts((prev) => prev.filter((p) => p.id !== post.id));
      showNotice('Đã xóa bài viết.');
      return;
    }
    if (user && user.emailVerified) {
      try {
        await deleteDoc(doc(db, 'blogPosts', post.id));
        setRemoteBlogPosts((prev) => prev.filter((p) => p.id !== post.id));
        showNotice('Đã xóa bài viết khỏi hệ thống.');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `blogPosts/${post.id}`);
      }
    }
  };

  const openEditor = (post: BlogPost | null = null) => {
    setEditingPost(post);
    setBlogEditorOpen(true);
  };

  if (route === 'principles' && standalonePrinciples) {
    return (
      <WorkingPrinciplesPage
        standalone
        onExitToHome={() => exitStandaloneToRoute('home')}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#0B1628]">
      <Navbar
        currentRoute={route}
        currentServiceTab={serviceTab}
        onNavigate={exitStandaloneToRoute}
        onOpenServiceTab={openServiceTab}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 z-50 max-w-sm rounded-md border border-[#9A7B3E]/50 bg-white px-4 py-3 text-sm font-medium text-[#0B1628] shadow-xl"
        >
          {toast}
        </div>
      )}

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={setRoute}
            onOpenServiceTab={openServiceTab}
            onSelectPackage={setCheckoutPackage}
            onSaveLead={handleSaveHealthCheckLead}
            latestPosts={combinedBlogPosts.filter((p) => p.status === 'published')}
            onOpenBlogEditor={() => openEditor(null)}
          />
        )}

        {route === 'services' && (
          <CorporateServicesPage
            activeTab={serviceTab}
            onChangeTab={setServiceTab}
            onSelectPackage={setCheckoutPackage}
            onSaveServiceLead={handleSaveServiceLead}
            onNavigateConsult={() => setRoute('consult')}
          />
        )}

        {route === 'health-check' && (
          <HealthCheckPage
            onSelectPackage={setCheckoutPackage}
            onSaveLead={handleSaveHealthCheckLead}
          />
        )}

        {route === 'lookup' && (
          <LegalLookupPage onEscalateToConsult={() => setRoute('consult')} />
        )}

        {route === 'consult' && (
          <ConsultPage
            onCreateTicket={handleCreateTicket}
            isAuthenticated={Boolean(user && user.emailVerified)}
            defaultEmail={user?.email ?? ''}
            defaultName={user?.displayName ?? ''}
          />
        )}

        {route === 'blog' && (
          <BlogPage
            posts={combinedBlogPosts}
            localPostCount={sessionBlogPosts.length}
            isAuthenticated={Boolean(user && user.emailVerified)}
            syncingLocal={syncingLocalBlogs}
            onSyncLocal={handleSyncLocalBlogsToCloud}
            onOpenEditor={openEditor}
            onDeletePost={handleDeleteBlog}
            canManagePost={canManagePost}
          />
        )}

        {route === 'principles' && (
          <WorkingPrinciplesPage
            onEnterStandalone={enterStandalonePrinciples}
            onExitToHome={() => exitStandaloneToRoute('home')}
          />
        )}

        {route === 'crm' && (
          <CrmDashboard
            user={user}
            isAdmin={isAdmin}
            authLoading={authLoading}
            onSignIn={handleSignIn}
            onSignOut={handleSignOut}
            leads={leads}
            orders={orders}
            consultations={consultations}
            blogPosts={combinedBlogPosts}
            onCreateManualLead={handleCreateManualLead}
            onUpdateLeadStage={handleUpdateLeadStage}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateConsultationStatus={handleUpdateConsultationStatus}
            onOpenBlogEditor={openEditor}
            onTogglePublishBlog={handleTogglePublishBlog}
            onDeleteBlog={handleDeleteBlog}
            canManagePost={canManagePost}
          />
        )}
      </main>

      <Footer onNavigate={setRoute} onOpenServiceTab={openServiceTab} />

      <CheckoutModal
        selectedPackage={checkoutPackage}
        onClose={() => setCheckoutPackage(null)}
        onConfirmOrder={handleConfirmOrder}
        isAuthenticated={Boolean(user && user.emailVerified)}
        defaultEmail={user?.email ?? ''}
        defaultName={user?.displayName ?? ''}
      />

      {blogEditorOpen && (
        <BlogEditorModal
          initialPost={editingPost}
          defaultAuthorName={user?.displayName ?? 'Ban Biên tập Moonro Legal'}
          isAuthenticated={Boolean(user && user.emailVerified)}
          onSignIn={handleSignIn}
          onClose={() => {
            setBlogEditorOpen(false);
            setEditingPost(null);
          }}
          onSavePost={handleSaveBlogPost}
        />
      )}
    </div>
  );
}
