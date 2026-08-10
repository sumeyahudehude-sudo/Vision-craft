import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface MediaAsset {
  logoUrl?: string;
  introVideoUrl?: string;
  attachedTo: 'web' | 'mobile' | 'both' | 'none';
  logoPrompt?: string;
  videoPrompt?: string;
  updatedAt?: string;
}

export interface ErrorLog {
  id: string;
  timestamp: string;
  type: 'runtime_exception' | 'broken_layout' | 'script_crash' | 'auto_fix_success';
  message: string;
  file?: string;
  line?: number;
  trace?: string;
  fixedByAi: boolean;
  fixDetails?: string;
}

export interface GoogleDevAccount {
  isConnected: boolean;
  email: string;
  devAccountId: string;
  grantedAt: string | null;
  playPublishingScope: boolean;
  authMethod?: 'oauth' | 'service_account';
}

export interface PlayStoreRelease {
  packageId: string;
  track: 'production' | 'internal' | 'beta' | 'alpha';
  status: 'not_submitted' | 'compiling' | 'signing' | 'uploading' | 'in_review' | 'published';
  versionName: string;
  versionCode: number;
  releaseNotes: string;
  lastSubmittedAt?: string;
  playConsoleUrl?: string;
  storeListingUrl?: string;
}

export interface Project {
  id: string;
  name: string;
  prompt: string;
  target: 'web' | 'android' | 'parallel';
  enable3D: boolean;
  folderId?: string;
  isDraft: boolean;
  version: string;
  createdAt: string;
  lastUpdated: string;
  status: 'draft' | 'synthesizing' | 'preview' | 'published' | 'error';
  mediaAssets: MediaAsset;
  subdomain?: string;
  customDomain?: string;
  customDomainSsl?: 'active' | 'provisioning' | 'failed' | 'none';
  codeFiles: Record<string, string>;
  revenueData: {
    totalEarned: number;
    ads: number;
    subscriptions: number;
    inApp: number;
  };
  needsUpgradeWarning?: boolean;
  banishmentWarningDate?: string;
  apkDownloadUrl?: string;
  webPublishUrl?: string;
  playStoreRelease?: PlayStoreRelease;
  domainMode?: 'free_subdomain' | 'paid_custom_domain';
}

export interface Folder {
  id: string;
  name: string;
  color?: string;
}

export interface UserSession {
  isAuthenticated: boolean;
  email: string;
  name: string;
  passkeyRegistered: boolean;
  provider?: string;
  avatarUrl?: string;
}

export interface ApiKeys {
  geminiKey: string;
  openaiKey: string;
  claudeKey: string;
  customEndpoint: string;
}

export interface Telemetry {
  grossIncome: number;
  platformFeeRate: number; // 0.30
  netIncome: number;
  payoutSchedule: string;
  nextPayoutDate: string;
  payoutMethod: string;
  history: Array<{
    id: string;
    date: string;
    amount: number;
    appName: string;
    type: 'ads' | 'subscription' | 'in_app';
    status: 'paid' | 'pending';
  }>;
}

interface VisionCraftState {
  // Navigation & Theme
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;

  // Projects & Folders
  projects: Project[];
  folders: Folder[];
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
  createProject: (projectData: Partial<Project>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  clearUnfinishedDrafts: () => void;
  
  // Folder Actions
  createFolder: (name: string) => void;
  deleteFolder: (id: string) => void;

  // Media Attachment
  attachMediaToProject: (projectId: string, media: Partial<MediaAsset>) => void;

  // Active Synthesis & Auto-Healing
  activeBuild: {
    isBuilding: boolean;
    stage: 'idle' | 'prompt_parsing' | 'branding_assembly' | 'code_synthesis' | 'auto_healing' | 'ready';
    progress: number;
    currentLog: string;
    hasErrors: boolean;
  };
  setActiveBuild: (buildData: Partial<VisionCraftState['activeBuild']>) => void;
  
  // Runtime Error Logs
  errorLogs: ErrorLog[];
  addErrorLog: (log: Omit<ErrorLog, 'id' | 'timestamp'>) => void;
  clearErrorLogs: () => void;

  // User & Auth
  userSession: UserSession;
  setUserSession: (session: Partial<UserSession>) => void;
  logout: () => void;

  // API Keys
  apiKeys: ApiKeys;
  setApiKeys: (keys: Partial<ApiKeys>) => void;

  // Telemetry & Revenue
  telemetry: Telemetry;
  updateRevenue: (earned: number) => void;

  // Google Developer Account & Play Store Direct Publishing
  googleDevAccount: GoogleDevAccount;
  connectGoogleDevAccount: (data?: Partial<GoogleDevAccount>) => void;
  disconnectGoogleDevAccount: () => void;
  updatePlayStoreRelease: (projectId: string, release: Partial<PlayStoreRelease>) => void;

  // Custom Domain Permission (Free Subdomain vs Paid Custom Domain)
  customDomainPermission: {
    isPaid: boolean;
    planTier: 'Free' | 'Pro' | 'Enterprise';
    activatedAt: string | null;
  };
  grantCustomDomainPermission: (planTier?: 'Pro' | 'Enterprise') => void;
  revokeCustomDomainPermission: () => void;

  // System Status
  systemStatus: {
    geminiStatus: 'Operational' | 'Degraded';
    autoHealerStatus: 'Active' | 'Standby';
    publishingNode: 'Connected' | 'Offline';
  };
}

const initialProjects: Project[] = [
  {
    id: 'proj-demo-1',
    name: 'Nexus SaaS Billing Console',
    prompt: 'A modern AI-powered billing dashboard with real-time analytics, subscription management, and invoice export.',
    target: 'parallel',
    enable3D: true,
    isDraft: false,
    version: '1.2.0',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    lastUpdated: new Date(Date.now() - 3600000 * 4).toISOString(),
    status: 'published',
    subdomain: 'nexus-billing.visioncraft.new',
    customDomain: 'billing.nexus.io',
    customDomainSsl: 'active',
    webPublishUrl: 'https://nexus-billing.visioncraft.new',
    apkDownloadUrl: 'https://visioncraft.new/downloads/nexus-billing-v1.2.apk',
    mediaAssets: {
      logoUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="%236366f1"/><path d="M20 44L32 20L44 44H36L32 32L28 44H20Z" fill="white"/></svg>',
      introVideoUrl: '',
      attachedTo: 'both',
    },
    codeFiles: {
      'App.tsx': '// Nexus SaaS Billing Console\nimport React from "react";\n\nexport default function App() { return <div>Nexus Billing Live</div>; }'
    },
    revenueData: {
      totalEarned: 1240.50,
      ads: 320.10,
      subscriptions: 780.40,
      inApp: 140.00,
    },
    needsUpgradeWarning: true,
    banishmentWarningDate: new Date(Date.now() + 86400000 * 12).toISOString(),
  },
  {
    id: 'proj-demo-2',
    name: '3D Cyber Spatial Viewer',
    prompt: 'An interactive 3D WebGL showroom with particle physics, gesture controls, and AR mode.',
    target: 'web',
    enable3D: true,
    isDraft: true,
    version: '1.0.0-draft',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    lastUpdated: new Date(Date.now() - 1800000).toISOString(),
    status: 'draft',
    subdomain: 'cyberspace.craft.site',
    mediaAssets: {
      attachedTo: 'web',
    },
    codeFiles: {
      'App.tsx': '// 3D Cyber Spatial Draft\nexport default function App() { return <div>3D Canvas</div>; }'
    },
    revenueData: {
      totalEarned: 0,
      ads: 0,
      subscriptions: 0,
      inApp: 0,
    },
  }
];

const initialFolders: Folder[] = [
  { id: 'fld-1', name: 'SaaS Products', color: 'text-indigo-400' },
  { id: 'fld-2', name: 'Mobile Prototypes', color: 'text-emerald-400' },
  { id: 'fld-3', name: '3D & Gaming', color: 'text-amber-400' },
];

export const useVisionCraftStore = create<VisionCraftState>()(
  persist(
    (set, get) => ({
      // Sidebar & Theme
      isSidebarOpen: true,
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (open) => set({ isSidebarOpen: open }),
      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      // Projects & Folders
      projects: initialProjects,
      folders: initialFolders,
      activeProjectId: 'proj-demo-1',
      setActiveProjectId: (id) => set({ activeProjectId: id }),

      createProject: (projectData) => {
        const id = `proj-${Date.now()}`;
        const newProj: Project = {
          id,
          name: projectData.name || 'Untitled VisionCraft App',
          prompt: projectData.prompt || '',
          target: projectData.target || 'parallel',
          enable3D: projectData.enable3D ?? false,
          folderId: projectData.folderId,
          isDraft: true,
          version: '1.0.0',
          createdAt: new Date().toISOString(),
          lastUpdated: new Date().toISOString(),
          status: 'draft',
          mediaAssets: projectData.mediaAssets || { attachedTo: 'none' },
          codeFiles: projectData.codeFiles || {
            'App.tsx': `export default function App() {\n  return (\n    <div className="p-8 bg-slate-900 text-white min-h-screen">\n      <h1 className="text-2xl font-bold">${projectData.name || 'VisionCraft App'}</h1>\n      <p className="mt-2 text-slate-400">Generated via prompt: "${projectData.prompt || 'Custom App'}"</p>\n    </div>\n  );\n}`
          },
          revenueData: { totalEarned: 0, ads: 0, subscriptions: 0, inApp: 0 },
          subdomain: `${(projectData.name || 'app').toLowerCase().replace(/[^a-z0-9]/g, '')}-${Math.floor(Math.random()*1000)}.visioncraft.new`,
        };

        set((state) => ({
          projects: [newProj, ...state.projects],
          activeProjectId: id,
        }));

        return newProj;
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id
              ? { ...p, ...updates, lastUpdated: new Date().toISOString() }
              : p
          ),
        }));
      },

      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          activeProjectId: state.activeProjectId === id ? (state.projects[0]?.id || null) : state.activeProjectId,
        }));
      },

      clearUnfinishedDrafts: () => {
        set((state) => ({
          projects: state.projects.filter((p) => !p.isDraft && p.status !== 'draft'),
        }));
      },

      createFolder: (name) => {
        const newFolder: Folder = { id: `fld-${Date.now()}`, name };
        set((state) => ({ folders: [...state.folders, newFolder] }));
      },

      deleteFolder: (id) => {
        set((state) => ({
          folders: state.folders.filter((f) => f.id !== id),
          projects: state.projects.map((p) => p.folderId === id ? { ...p, folderId: undefined } : p),
        }));
      },

      attachMediaToProject: (projectId, media) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  mediaAssets: { ...p.mediaAssets, ...media, updatedAt: new Date().toISOString() },
                  lastUpdated: new Date().toISOString(),
                }
              : p
          ),
        }));
      },

      // Active Build
      activeBuild: {
        isBuilding: false,
        stage: 'idle',
        progress: 0,
        currentLog: '',
        hasErrors: false,
      },
      setActiveBuild: (buildData) => {
        set((state) => ({
          activeBuild: { ...state.activeBuild, ...buildData },
        }));
      },

      // Error Logs
      errorLogs: [
        {
          id: 'err-1',
          timestamp: new Date(Date.now() - 120000).toLocaleTimeString(),
          type: 'runtime_exception',
          message: 'TypeError: Cannot read properties of undefined (reading "map")',
          file: 'components/Dashboard.tsx',
          line: 42,
          trace: 'at Dashboard (components/Dashboard.tsx:42:18)\nat App (App.tsx:12:5)',
          fixedByAi: true,
          fixDetails: 'Auto-healed by VisionCraft AI: Added fallback optional chaining array check.',
        },
      ],
      addErrorLog: (log) => {
        const newLog: ErrorLog = {
          ...log,
          id: `err-${Date.now()}`,
          timestamp: new Date().toLocaleTimeString(),
        };
        set((state) => ({ errorLogs: [newLog, ...state.errorLogs] }));
      },
      clearErrorLogs: () => set({ errorLogs: [] }),

      // User & Auth
      userSession: {
        isAuthenticated: true,
        email: 'architect@visioncraft.new',
        name: 'Vision Architect',
        passkeyRegistered: true,
        provider: 'Passkey / Hardware Biometrics',
        avatarUrl: 'https://picsum.photos/seed/architect/100/100',
      },
      setUserSession: (session) =>
        set((state) => ({
          userSession: { ...state.userSession, ...session },
        })),
      logout: () =>
        set({
          userSession: {
            isAuthenticated: false,
            email: '',
            name: '',
            passkeyRegistered: false,
          },
        }),

      // API Keys
      apiKeys: {
        geminiKey: '',
        openaiKey: '',
        claudeKey: '',
        customEndpoint: '',
      },
      setApiKeys: (keys) =>
        set((state) => ({
          apiKeys: { ...state.apiKeys, ...keys },
        })),

      // Telemetry & Revenue
      telemetry: {
        grossIncome: 1240.50,
        platformFeeRate: 0.30,
        netIncome: 868.35,
        payoutSchedule: 'Bi-Weekly (1st & 15th)',
        nextPayoutDate: new Date(Date.now() + 86400000 * 6).toLocaleDateString(),
        payoutMethod: 'Stripe Direct Connect',
        history: [
          {
            id: 'pay-101',
            date: new Date(Date.now() - 86400000 * 14).toLocaleDateString(),
            amount: 450.00,
            appName: 'Nexus SaaS Billing Console',
            type: 'subscription',
            status: 'paid',
          },
          {
            id: 'pay-102',
            date: new Date(Date.now() - 86400000 * 2).toLocaleDateString(),
            amount: 180.20,
            appName: 'Nexus SaaS Billing Console',
            type: 'ads',
            status: 'pending',
          },
        ],
      },
      updateRevenue: (earned) => {
        set((state) => {
          const gross = state.telemetry.grossIncome + earned;
          const net = gross * (1 - state.telemetry.platformFeeRate);
          return {
            telemetry: {
              ...state.telemetry,
              grossIncome: gross,
              netIncome: net,
            },
          };
        });
      },

      // System Status
      systemStatus: {
        geminiStatus: 'Operational',
        autoHealerStatus: 'Active',
        publishingNode: 'Connected',
      },

      // Google Developer Account & Play Store Publishing Implementation
      googleDevAccount: {
        isConnected: false,
        email: '',
        devAccountId: '',
        grantedAt: null,
        playPublishingScope: false,
      },

      connectGoogleDevAccount: (data) =>
        set((state) => ({
          googleDevAccount: {
            isConnected: true,
            email: data?.email || 'dev.publisher@gmail.com',
            devAccountId: data?.devAccountId || 'DEV-89320491823',
            grantedAt: new Date().toISOString(),
            playPublishingScope: true,
            authMethod: data?.authMethod || 'oauth',
          },
        })),

      disconnectGoogleDevAccount: () =>
        set({
          googleDevAccount: {
            isConnected: false,
            email: '',
            devAccountId: '',
            grantedAt: null,
            playPublishingScope: false,
          },
        }),

      updatePlayStoreRelease: (projectId, release) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            const existingRelease = p.playStoreRelease || {
              packageId: `com.visioncraft.${p.name.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
              track: 'production',
              status: 'not_submitted',
              versionName: p.version || '1.0.0',
              versionCode: 1,
              releaseNotes: 'Initial production release built with VisionCraft Engine.',
            };
            return {
              ...p,
              playStoreRelease: { ...existingRelease, ...release },
              lastUpdated: new Date().toISOString(),
            };
          }),
        })),
    }),
    {
      name: 'visioncraft-storage-v1',
      partialize: (state) => ({
        projects: state.projects,
        folders: state.folders,
        activeProjectId: state.activeProjectId,
        userSession: state.userSession,
        apiKeys: state.apiKeys,
        telemetry: state.telemetry,
        theme: state.theme,
        googleDevAccount: state.googleDevAccount,
      }),
    }
  )
);
