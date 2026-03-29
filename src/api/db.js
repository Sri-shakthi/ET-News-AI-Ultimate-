const createEntityClient = () => ({
  filter: async () => [],
  get: async () => null,
  create: async () => ({}),
  update: async () => ({}),
  delete: async () => ({})
});

const createStubDb = () => ({
  auth: {
    isAuthenticated: async () => false,
    me: async () => null
  },
  entities: new Proxy(
    {},
    {
      get: () => createEntityClient()
    }
  ),
  integrations: {
    Core: {
      UploadFile: async () => ({ file_url: '' })
    }
  }
});

const safeLocalStorageRemove = (key) => {
  try {
    window?.localStorage?.removeItem?.(key);
  } catch {
    // ignore
  }
};

const defaultLogout = (redirectUrl) => {
  safeLocalStorageRemove('base44_access_token');
  safeLocalStorageRemove('token');
  if (redirectUrl) window.location.href = redirectUrl;
};

const defaultRedirectToLogin = (redirectUrl) => {
  // Demo fallback: just go back to the app instead of a hosted login page.
  window.location.href = redirectUrl || '/onboarding';
};

const normalizeDb = (inputDb) => {
  const base = inputDb ?? createStubDb();
  const auth = base.auth ?? {};

  return {
    ...base,
    auth: {
      ...auth,
      isAuthenticated: auth.isAuthenticated ?? (async () => false),
      me: auth.me ?? (async () => null),
      logout: auth.logout ?? defaultLogout,
      redirectToLogin: auth.redirectToLogin ?? defaultRedirectToLogin
    },
    entities: base.entities ?? createStubDb().entities,
    integrations: base.integrations ?? createStubDb().integrations
  };
};

export const db = normalizeDb(globalThis.__B44_DB__);
export const base44 = db;
export default db;
