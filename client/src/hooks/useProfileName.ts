import { useCallback, useEffect, useState } from 'react';
import { logger } from '@lark-apaas/client-toolkit/logger';
import { getProfile } from '@/api/profile';

const STORAGE_KEY = 'career-local-user-name';
const EVENT_NAME = 'career-profile-updated';

/** 让右上角用户名与个人资料保持同步：页面加载时拉取 profile，保存后通过事件广播。 */
export function notifyProfileUpdated(name: string): void {
  const trimmed = (name || '').trim();
  if (!trimmed) return;
  try {
    localStorage.setItem(STORAGE_KEY, trimmed);
  } catch {
    // ignore
  }
  window.dispatchEvent(
    new CustomEvent<string>(EVENT_NAME, { detail: trimmed }),
  );
}

export function useProfileName(): string {
  const [name, setName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '于子程';
    } catch {
      return '于子程';
    }
  });

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const profile = await getProfile();
        if (!cancelled && profile?.name) {
          setName(profile.name);
          try {
            localStorage.setItem(STORAGE_KEY, profile.name);
          } catch {
            // ignore
          }
        }
      } catch (error) {
        logger.error('获取用户名失败', error as Error);
      }
    })();

    const onUpdate = (event: Event): void => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) setName(detail);
    };
    window.addEventListener(EVENT_NAME, onUpdate);

    return () => {
      cancelled = true;
      window.removeEventListener(EVENT_NAME, onUpdate);
    };
  }, []);

  return name;
}

export const refreshProfileName = notifyProfileUpdated;
