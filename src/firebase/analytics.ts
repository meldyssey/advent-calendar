import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from 'firebase/analytics';
import { app } from './config';

// Analytics는 브라우저 환경에서만 동작하므로 지원 여부를 먼저 확인한다.
// 지원하지 않거나 초기화에 실패하면 null을 반환한다.
const analyticsReady: Promise<Analytics | null> = isSupported()
  .then((supported) => (supported ? getAnalytics(app) : null))
  .catch((error) => {
    console.error('Firebase Analytics 초기화 실패:', {
      error,
      userAgent: navigator.userAgent,
    });
    return null;
  });

type EventParams = Record<string, string | number | boolean>;

// 초기 page_view는 Firebase가 자동으로 전송하므로 여기서는 라우트 변경만 기록한다.
export async function trackPageView(pagePath: string): Promise<void> {
  const instance = await analyticsReady;
  if (!instance) return;

  logEvent(instance, 'page_view', {
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export async function trackEvent(name: string, params?: EventParams): Promise<void> {
  const instance = await analyticsReady;
  if (!instance) return;

  logEvent(instance, name, params);
}
