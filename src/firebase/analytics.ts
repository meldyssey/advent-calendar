import {
  getAnalytics,
  isSupported,
  logEvent,
  type Analytics,
} from 'firebase/analytics';
import { app } from './config';

let analyticsInstance: Analytics | null = null;

// Analytics는 브라우저 환경에서만 동작하므로 지원 여부를 먼저 확인한다.
// 초기 page_view는 Firebase가 자동으로 전송하므로 여기서는 라우트 변경만 기록한다.
const analyticsReady: Promise<boolean> = isSupported()
  .then((supported) => {
    if (supported) {
      analyticsInstance = getAnalytics(app);
    }
    return supported;
  })
  .catch((error) => {
    console.error('Firebase Analytics 초기화 실패:', error);
    return false;
  });

export function trackPageView(pagePath: string): void {
  analyticsReady.then((supported) => {
    if (!supported || !analyticsInstance) return;
    logEvent(analyticsInstance, 'page_view', {
      page_path: pagePath,
      page_location: window.location.href,
      page_title: document.title,
    });
  });
}
