import { createHashRouter, Navigate, Outlet, ScrollRestoration } from 'react-router';
import { ElderPage } from '@/pages/elder';
import { InvitationPage } from '@/pages/invitation';
import { ROUTES } from '@/shared/config';
import { Toaster } from '@/shared/ui';

function RootLayout() {
  return (
    <>
      <Outlet />
      <Toaster />
      <ScrollRestoration />
    </>
  );
}

/** GitHub Pages 는 서버 라우팅이 없어 해시 라우터 사용 (#/ 친구용, #/elder 어르신용) */
export const router = createHashRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.friends, element: <InvitationPage /> },
      { path: ROUTES.elder, element: <ElderPage /> },
      { path: '*', element: <Navigate to={ROUTES.friends} replace /> },
    ],
  },
]);
