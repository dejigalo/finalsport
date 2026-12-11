// Tier helpers — Pro is invite-only

export type UserTier = 'lite' | 'pro';

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
}

export function canAccessPro(user: User | null): boolean {
  return user?.tier === 'pro';
}

export function gateFeature(user: User | null, feature: 'full-card' | 'chat' | 'history') {
  if (!user) return { allowed: false, message: 'Please log in' };
  if (feature !== 'full-card' && user.tier !== 'pro') {
    return { allowed: false, message: 'This feature is invite-only (Pro)' };
  }
  return { allowed: true };
}
