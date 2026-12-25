import { redirect } from 'next/navigation';

// 워크샵 목록은 활동 목록 페이지에 합쳐짐. 기존 링크로 들어온 경우를 위해 남겨 둠
export default function Page() {
  redirect('/activitylist#workshop');
}
