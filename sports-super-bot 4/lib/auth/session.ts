// Simple invite-only auth for development
// Pro access is manually granted (invite-only)

import { cookies } from 'next/headers';

export type UserTier = 'lite' | 'pro';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
}

// Manually approved Pro users (add emails here for invites)
const PRO_INVITES = new Set([
  'pro@example.com',
  // Add real invited emails here
]);

const DEMO_USERS: Record<string, User> = {
  lite: { id: 'lite-user', email: 'lite@example.com', name: 'Lite User', tier: 'lite' },
  pro: { id: 'pro-user', email: 'pro@example.com', name: 'Pro User', tier: 'pro' },
};

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const tier = cookieStore.get('demo-tier')?.value as UserTier | undefined;
  if (tier && DEMO_USERS[tier]) return DEMO_USERS[tier];
  return null;
}

export function isInvitedToPro(email: string): boolean {
  return PRO_INVITES.has(email.toLowerCase());
}

export function canAccessPro(user: User | null): boolean {
  return user?.tier === 'pro';
}
