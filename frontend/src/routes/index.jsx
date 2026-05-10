import { useRoutes } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../components/common/ProtectedRoute';

import HomePage from '../pages/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';
import DashboardPage from '../pages/DashboardPage';
import ProfilePage from '../pages/user/ProfilePage';
import RepoDetailPage from '../pages/repo/RepoDetailPage';
import CreateRepoPage from '../pages/repo/CreateRepoPage';
import ExplorePage from '../pages/ExplorePage';
import SettingsPage from '../pages/SettingsPage';
import NotFoundPage from '../pages/NotFoundPage';

const AppRoutes = () => {
  let element = useRoutes([
    {
      path: "/",
      element: <MainLayout><HomePage /></MainLayout>
    },
    {
      path: "/login",
      element: <LoginPage />
    },
    {
      path: "/signup",
      element: <SignupPage />
    },
    {
      path: "/dashboard",
      element: (
        <ProtectedRoute>
          <MainLayout><DashboardPage /></MainLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "/profile/:id",
      element: <MainLayout><ProfilePage /></MainLayout>
    },
    {
      path: "/repo/:id",
      element: <MainLayout><RepoDetailPage /></MainLayout>
    },
    {
      path: "/create",
      element: (
        <ProtectedRoute>
          <MainLayout><CreateRepoPage /></MainLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "/explore",
      element: <MainLayout><ExplorePage /></MainLayout>
    },
    {
      path: "/settings",
      element: (
        <ProtectedRoute>
          <MainLayout><SettingsPage /></MainLayout>
        </ProtectedRoute>
      )
    },
    {
      path: "*",
      element: <NotFoundPage />
    }
  ]);

  return element;
};

export default AppRoutes;
