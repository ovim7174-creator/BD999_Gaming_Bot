'use client';
import { useAuth } from '@/components/AuthProvider';
import { useNotifications } from '@/hooks/useFirestoreRealtime';
export function NotificationBell() {
  const { user } = useAuth();
  const { data, loading, error } = useNotifications(user?.uid || null);
  const unread = data.filter((item) => item.read !== true).length;
  if (!user) return null;
  return <a className="notificationBell" href="/notifications" aria-label={`${unread} unread notifications`} title={error || (loading ? 'Loading notifications' : 'Live notifications')}>
    <span>♢</span>{unread > 0 && <b>{unread > 99 ? '99+' : unread}</b>}
  </a>;
}
