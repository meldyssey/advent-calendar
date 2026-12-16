import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { trackPageView } from '../firebase/analytics';

// SPA 라우트 변경마다 page_view를 기록한다.
// 마운트 시점의 경로는 Firebase 자동 수집이 이미 기록하므로 건너뛴다.
export function usePageViewTracking(): void {
  const { pathname, search } = useLocation();
  const lastPathRef = useRef<string>(pathname + search);

  useEffect(() => {
    const currentPath = pathname + search;
    if (lastPathRef.current === currentPath) return;
    lastPathRef.current = currentPath;
    trackPageView(currentPath);
  }, [pathname, search]);
}
