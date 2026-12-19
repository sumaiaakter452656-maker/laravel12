import { useEffect } from 'react';
import { router, usePage } from '@inertiajs/react';
import { isDemo } from '../config';
import { useStore } from './store';
import { url } from './routes';

// Current user: Laravel's shared `auth.user` prop in server mode, the demo session otherwise.
export function useUser() {
  const page = usePage();
  const demoUser = useStore(s => s.user);
  if (!isDemo()) {
    const u = page.props?.auth?.user;
    return u ? { ...u, role: u.role || 'customer' } : null;
  }
  return demoUser;
}

// Client-side guard for demo mode. In server mode protect routes with
// Laravel middleware (auth, role:vendor, role:admin) — this hook then does nothing.
export function useRequireRole(roles) {
  const user = useUser();
  const { url: current } = usePage();
  const allowed = !!user && (!roles || [].concat(roles).includes(user.role));
  useEffect(() => {
    if (isDemo() && !allowed) router.visit(url.login(current), { replace: true });
  }, [allowed, current]);
  return allowed ? user : null;
}
