import { auth } from "./config";
import { trackEvent } from "./analytics";
import {
  GoogleAuthProvider,
  setPersistence,
  browserSessionPersistence,
  signInWithRedirect,
  getRedirectResult,
  signInWithPopup,
  type User,
} from "firebase/auth";

// 리다이렉트 로그인 직전에 남기는 표시. 복귀 후 sign_in 기록 여부를 판단한다.
const PENDING_SIGN_IN_KEY = 'pending_sign_in_event';

// 구글 로그인
export const signInWithGoogle = async (): Promise<void> => {
  const provider = new GoogleAuthProvider();
  try {

    await setPersistence(auth, browserSessionPersistence);

    if (import.meta.env.MODE === 'production') {
      sessionStorage.setItem(PENDING_SIGN_IN_KEY, 'true');
      await signInWithRedirect(auth, provider);
    } else {
      await signInWithPopup(auth, provider);
      void trackEvent('sign_in', { login_method: 'google' });
    }
  } catch (error) {
    console.error('로그인 실패', error);
    throw error;
  }
};

// 리다이렉트 로그인 복귀 후 로그인 사용자가 확인되면 호출한다.
// 세션 플래그가 있을 때만 sign_in을 한 번 기록한다.
export const trackPendingSignIn = (): void => {
  if (sessionStorage.getItem(PENDING_SIGN_IN_KEY) !== 'true') return;
  sessionStorage.removeItem(PENDING_SIGN_IN_KEY);
  void trackEvent('sign_in', { login_method: 'google' });
};

// 구글 리다이렉트 결과
export const getGoogleRedirectResult = async (): Promise<User | null> => {
  try {
    const result = await getRedirectResult(auth);
    return result ? result.user : null;
  } catch (error) {
    console.error('리다이렉트 결과 가져오기 실패', error);
    throw error;
  }
};

// 로그아웃
export const logout = async (): Promise<void> => {
  try{
    await auth.signOut();
  } catch (error) {
    console.error('로그아웃 실패', error);
    throw error;
  }
}
