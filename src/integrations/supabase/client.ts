import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const SUPABASE_PROJECT_ID = process.env.NEXT_PUBLIC_SUPABASE_PROJECT_ID;

function readProjectRefFromKey(key: string | undefined) {
  if (!key) return undefined;

  try {
    const payload = key.split('.')[1];
    const normalizedPayload = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(normalizedPayload);
    const parsed = JSON.parse(json) as { ref?: string };
    return parsed.ref;
  } catch {
    return undefined;
  }
}

export function getSupabaseDiagnostics() {
  const keyProjectRef = readProjectRefFromKey(SUPABASE_PUBLISHABLE_KEY);
  const configuredHost = SUPABASE_URL ? new URL(SUPABASE_URL).host : undefined;
  const configuredProjectRef = configuredHost?.replace('.supabase.co', '');

  return {
    url: SUPABASE_URL,
    projectId: SUPABASE_PROJECT_ID,
    configuredProjectRef,
    keyProjectRef,
    hasPublishableKey: Boolean(SUPABASE_PUBLISHABLE_KEY),
    projectRefMismatch: Boolean(
      configuredProjectRef &&
      keyProjectRef &&
      configuredProjectRef !== keyProjectRef
    ),
  };
}

export async function verifySupabaseProjectReachable() {
  if (!SUPABASE_URL) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL. Google login cannot start.');
  }

  const diagnostics = getSupabaseDiagnostics();

  console.log('Supabase URL:', diagnostics.url);
  console.log('Supabase project ID:', diagnostics.projectId);
  console.log('Supabase key project ref:', diagnostics.keyProjectRef);

  if (diagnostics.projectRefMismatch) {
    throw new Error(
      `Supabase project mismatch. NEXT_PUBLIC_SUPABASE_URL uses "${diagnostics.configuredProjectRef}", but the anon key belongs to "${diagnostics.keyProjectRef}".`
    );
  }

  try {
    await fetch(`${SUPABASE_URL}/auth/v1/health`, {
      method: 'HEAD',
      mode: 'no-cors',
      cache: 'no-store',
    });
  } catch (error) {
    console.error('Supabase configuration error:', error);
    throw new Error(
      `Supabase project URL is unreachable: ${SUPABASE_URL}. Check NEXT_PUBLIC_SUPABASE_URL and confirm the Supabase project still exists.`
    );
  }
}

function createSupabaseClient() {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    const missing = [
      ...(!SUPABASE_URL ? ['SUPABASE_URL'] : []),
      ...(!SUPABASE_PUBLISHABLE_KEY ? ['SUPABASE_PUBLISHABLE_KEY'] : []),
    ];
    const message = `Missing Supabase environment variable(s): ${missing.join(', ')}.`;
    console.error(`[Supabase] ${message}`);
    throw new Error(message);
  }

  return createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: typeof window !== 'undefined' ? localStorage : undefined,
      persistSession: true,
      autoRefreshToken: true,
    }
  });
}

let _supabase: ReturnType<typeof createSupabaseClient> | undefined;

export const supabase = new Proxy({} as ReturnType<typeof createSupabaseClient>, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase, prop, receiver);
  },
});
