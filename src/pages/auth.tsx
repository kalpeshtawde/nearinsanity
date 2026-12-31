import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? '';
const TOKEN_KEY = 'ni-auth-token';
const ACCOUNT_KEY = 'ni-auth-account';

export interface Membership {
  status: 'none' | 'active' | 'past_due' | 'canceled';
  active: boolean;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
}

export interface Account {
  email: string;
  credits: number;
  /** Plan size the credits came from (1/10/50). */
  tier: number;
  /** All-Access subscription. Absent on accounts cached before it existed. */
  membership?: Membership;
  /** False for a guest account that never chose a password. */
  has_password?: boolean;
}

export interface CheckoutResult {
  orderId: string;
  credits: number;
}

/**
 * What came back from exchanging a guest Checkout session for an account.
 *
 * - `claimed`          the session was paid and the token is now in storage
 * - `existing_account` the email already had an account, so no token is issued
 * - `already_claimed`  this session was already set up in another browser
 * - `pending`          Stripe has not settled the payment yet
 */
export type ClaimResult =
  | {
      status: 'claimed';
      email: string;
      credits: number;
      account: Account;
      /** Whether the "set a password" email actually went out. */
      welcomeEmailSent: boolean;
    }
  | { status: 'existing_account'; email: string }
  | { status: 'already_claimed'; email: string; detail?: string }
  | { status: 'pending' };

interface AuthContextValue {
  token: string | null;
  account: Account | null;
  loading: boolean;
  /** Whether the backend has Stripe keys configured. */
  stripeEnabled: boolean;
  register: (email: string, password: string) => Promise<Account>;
  login: (email: string, password: string) => Promise<Account>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  /** Buy a funnel plan; returns the new credit balance. */
  subscribe: (planSize: number) => Promise<number>;
  /** Redirect to Stripe Checkout for a plan purchase. */
  startStripeCheckout: (planSize: number) => Promise<void>;
  /** Redirect to Stripe Checkout for a plan purchase with no account first. */
  startGuestCheckout: (planSize: number) => Promise<void>;
  /** Turn a paid guest Checkout session into a signed-in account. */
  claimPurchase: (sessionId: string) => Promise<ClaimResult>;
  /** Give the account a password (guest buyers start without one). */
  setPassword: (password: string) => Promise<void>;
  /** Finish the emailed "set a password" link and sign in. */
  setPasswordWithToken: (
    uid: string,
    token: string,
    password: string,
  ) => Promise<Account>;
  /** Redirect to Stripe Checkout for the All-Access membership. */
  startMembershipCheckout: () => Promise<void>;
  /** Redirect to Stripe's billing portal to manage or cancel the membership. */
  openBillingPortal: () => Promise<void>;
  /** Spend credits on the selected images. */
  checkout: (
    imageIds: string[],
    engraving: boolean,
    url?: string,
  ) => Promise<CheckoutResult>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Pull the first human-readable message out of a DRF error body.
 *
 * DRF nests field errors arbitrarily deep — `{"image_ids": {"0": ["…"]}}` for
 * a list field — so walk the whole payload rather than only the first level,
 * otherwise the shopper is left with a bare "Request failed (400)".
 */
function firstError(data: unknown, fallback: string): string {
  if (typeof data === 'string') return data;
  if (Array.isArray(data)) {
    for (const item of data) {
      const found = firstError(item, '');
      if (found) return found;
    }
    return fallback;
  }
  if (data && typeof data === 'object') {
    const record = data as Record<string, unknown>;
    if (typeof record.detail === 'string') return record.detail;
    for (const value of Object.values(record)) {
      const found = firstError(value, '');
      if (found) return found;
    }
  }
  return fallback;
}

async function api<T>(
  path: string,
  opts: { method?: string; token?: string | null; body?: unknown } = {},
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: opts.method ?? 'GET',
    // The storefront uses token auth only. Omitting cookies prevents a
    // Django admin session in the same browser from triggering DRF's
    // session-auth CSRF check on POSTs.
    credentials: 'omit',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(opts.token ? { Authorization: `Token ${opts.token}` } : {}),
    },
    body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
  });
  if (res.status === 204) return undefined as T;
  const data: unknown = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(firstError(data, `Request failed (${res.status})`));
  return data as T;
}

interface AuthResponse {
  token: string;
  user: Account;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() =>
    window.localStorage.getItem(TOKEN_KEY),
  );
  const [account, setAccount] = useState<Account | null>(() => {
    if (!window.localStorage.getItem(TOKEN_KEY)) return null;
    try {
      const raw = window.localStorage.getItem(ACCOUNT_KEY);
      return raw ? (JSON.parse(raw) as Account) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [stripeEnabled, setStripeEnabled] = useState(false);

  // Public runtime config: is Stripe configured on the backend?
  useEffect(() => {
    api<{ stripe_enabled: boolean }>('/api/v1/config/')
      .then((cfg) => setStripeEnabled(Boolean(cfg.stripe_enabled)))
      .catch(() => setStripeEnabled(false));
  }, []);

  const refresh = useCallback(async () => {
    if (!token) {
      setAccount(null);
      setLoading(false);
      return;
    }
    try {
      setAccount(await api<Account>('/api/v1/me/', { token }));
    } catch {
      // Invalid/expired token — clear it.
      window.localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setAccount(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Cache the account so a full page navigation shows the signed-in header
  // immediately, while /api/v1/me/ revalidates in the background.
  useEffect(() => {
    if (account) {
      window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } else {
      window.localStorage.removeItem(ACCOUNT_KEY);
    }
  }, [account]);

  const register = useCallback(async (email: string, password: string) => {
    const res = await api<AuthResponse>('/api/v1/auth/register/', {
      method: 'POST',
      body: { email, password },
    });
    window.localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setAccount(res.user);
    return res.user;
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api<AuthResponse>('/api/v1/auth/login/', {
      method: 'POST',
      body: { email, password },
    });
    window.localStorage.setItem(TOKEN_KEY, res.token);
    setToken(res.token);
    setAccount(res.user);
    return res.user;
  }, []);

  const logout = useCallback(async () => {
    try {
      if (token) await api('/api/v1/auth/logout/', { method: 'POST', token });
    } catch {
      /* token may already be invalid */
    } finally {
      window.localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setAccount(null);
    }
  }, [token]);

  const subscribe = useCallback(
    async (planSize: number) => {
      const res = await api<{ credits: number }>('/api/v1/subscribe/', {
        method: 'POST',
        token,
        body: { plan_size: planSize },
      });
      setAccount((prev) => (prev ? { ...prev, credits: res.credits } : prev));
      return res.credits;
    },
    [token],
  );

  const startStripeCheckout = useCallback(
    async (planSize: number) => {
      const res = await api<{ url: string }>(
        '/api/v1/stripe/checkout-session/',
        { method: 'POST', token, body: { plan_size: planSize } },
      );
      window.location.assign(res.url);
    },
    [token],
  );

  const startGuestCheckout = useCallback(async (planSize: number) => {
    const res = await api<{ url: string }>(
      '/api/v1/stripe/guest-checkout-session/',
      { method: 'POST', body: { plan_size: planSize } },
    );
    window.location.assign(res.url);
  }, []);

  const claimPurchase = useCallback(
    async (sessionId: string): Promise<ClaimResult> => {
      // Hand-rolled fetch: a 409 ("already claimed") is an answer, not an
      // error, so the generic api() helper would throw it away.
      const res = await fetch(`${API_BASE}/api/v1/stripe/claim/`, {
        method: 'POST',
        credentials: 'omit',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ session_id: sessionId }),
      });
      const data: unknown = await res.json().catch(() => ({}));

      if (res.status === 409) {
        const body = data as { email?: string; detail?: string };
        return {
          status: 'already_claimed',
          email: body.email ?? '',
          detail: body.detail,
        };
      }
      if (!res.ok) {
        throw new Error(firstError(data, `Request failed (${res.status})`));
      }

      const body = data as {
        status: string;
        token?: string;
        email?: string;
        credits?: number;
        user?: Account;
        welcome_email_sent?: boolean;
      };
      if (body.status === 'claimed' && body.token && body.user) {
        window.localStorage.setItem(TOKEN_KEY, body.token);
        setToken(body.token);
        setAccount(body.user);
        return {
          status: 'claimed',
          email: body.email ?? body.user.email,
          credits: body.credits ?? body.user.credits,
          account: body.user,
          welcomeEmailSent: Boolean(body.welcome_email_sent),
        };
      }
      if (body.status === 'existing_account') {
        return { status: 'existing_account', email: body.email ?? '' };
      }
      return { status: 'pending' };
    },
    [],
  );

  const setPassword = useCallback(
    async (password: string) => {
      await api('/api/v1/auth/set-password/', {
        method: 'POST',
        token,
        body: { password },
      });
    },
    [token],
  );

  const setPasswordWithToken = useCallback(
    async (uid: string, resetToken: string, password: string) => {
      const res = await api<{ token: string; user: Account }>(
        '/api/v1/auth/set-password-with-token/',
        { method: 'POST', body: { uid, token: resetToken, password } },
      );
      window.localStorage.setItem(TOKEN_KEY, res.token);
      setToken(res.token);
      setAccount(res.user);
      return res.user;
    },
    [],
  );

  const startMembershipCheckout = useCallback(async () => {
    const res = await api<{ url: string }>('/api/v1/stripe/membership-session/', {
      method: 'POST',
      token,
    });
    window.location.assign(res.url);
  }, [token]);

  const openBillingPortal = useCallback(async () => {
    const res = await api<{ url: string }>('/api/v1/stripe/portal/', {
      method: 'POST',
      token,
    });
    window.location.assign(res.url);
  }, [token]);

  const checkout = useCallback(
    async (imageIds: string[], engraving: boolean, url?: string) => {
      const res = await api<{ order: { id: string }; credits: number }>(
        '/api/v1/checkout/',
        {
          method: 'POST',
          token,
          body: {
            image_ids: imageIds,
            engraving,
            url: engraving ? url ?? '' : '',
          },
        },
      );
      setAccount((prev) => (prev ? { ...prev, credits: res.credits } : prev));
      return { orderId: res.order.id, credits: res.credits };
    },
    [token],
  );

  const value = useMemo(
    () => ({
      token,
      account,
      loading,
      stripeEnabled,
      register,
      login,
      logout,
      refresh,
      subscribe,
      startStripeCheckout,
      startGuestCheckout,
      claimPurchase,
      setPassword,
      setPasswordWithToken,
      startMembershipCheckout,
      openBillingPortal,
      checkout,
    }),
    [
      token,
      account,
      loading,
      stripeEnabled,
      register,
      login,
      logout,
      refresh,
      subscribe,
      startStripeCheckout,
      startGuestCheckout,
      claimPurchase,
      setPassword,
      setPasswordWithToken,
      startMembershipCheckout,
      openBillingPortal,
      checkout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

/** Add an address to the Friday cartoon list (no account needed). */
export async function subscribeToNewsletter(
  email: string,
  source = 'site',
): Promise<void> {
  await api('/api/v1/newsletter/', {
    method: 'POST',
    body: { email, source },
  });
}
