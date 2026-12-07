import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getMe,
  login as loginApi,
  logout as logoutApi,
  register as registerApi,
} from '../../../api/authApi';
import {
  ACCOUNT_INVALID_EVENT,
  AUTH_TOKEN_CHANGED_EVENT,
  ROLES,
  extractUserFromMeResponse,
  getDefaultRouteByUser,
  getToken,
  hasAnyRole,
  normalizeAuthPayload,
  removeToken,
  resolvePostLoginRoute,
  setToken,
} from '../../../utils/auth';
import useThongBaoRealtime from '../../thong-bao/hooks/useThongBaoRealtime';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  const [token, setTokenState] = useState(() => getToken());
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [postLoginRedirect, setPostLoginRedirect] = useState(null);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [toast, setToast] = useState({ isOpen: false, message: '', type: 'success' });

  const meQuery = useQuery({
    queryKey: ['authMe'],
    queryFn: getMe,
    enabled: Boolean(token),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });

  useEffect(() => {
    function handleTokenChange(event) {
      const nextToken = event?.detail?.token ?? getToken();
      setTokenState(nextToken || null);
      if (!nextToken) {
        queryClient.clear();
      }
    }

    window.addEventListener(AUTH_TOKEN_CHANGED_EVENT, handleTokenChange);
    return () => window.removeEventListener(AUTH_TOKEN_CHANGED_EVENT, handleTokenChange);
  }, [queryClient]);

  useEffect(() => {
    const status = meQuery.error?.response?.status;
    if (token && meQuery.isError && status === 401) {
      removeToken();
      setTokenState(null);
      queryClient.clear();
    }
  }, [token, meQuery.isError, meQuery.error, queryClient]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ isOpen: true, message, type });
  }, []);

  const closeToast = useCallback(() => {
    setToast((prev) => ({ ...prev, isOpen: false }));
  }, []);

  useEffect(() => {
    function handleAccountInvalid(event) {
      setIsLoginModalOpen(false);
      setIsRegisterModalOpen(false);
      setIsLogoutModalOpen(false);
      setPostLoginRedirect(null);
      navigate('/', { replace: true });
      showToast(event?.detail?.message, 'error');
    }

    window.addEventListener(ACCOUNT_INVALID_EVENT, handleAccountInvalid);
    return () => window.removeEventListener(ACCOUNT_INVALID_EVENT, handleAccountInvalid);
  }, [navigate, showToast]);

  const loginMutation = useMutation({
    mutationFn: loginApi,
  });

  const registerMutation = useMutation({
    mutationFn: registerApi,
  });

  const logoutMutation = useMutation({
    mutationFn: logoutApi,
  });

  const openLoginModal = useCallback(
    (redirectPath = null) => {
      if (location.pathname === '/dang-nhap') {
        return;
      }
      setIsRegisterModalOpen(false);
      setPostLoginRedirect(typeof redirectPath === 'string' ? redirectPath : null);
      setIsLoginModalOpen(true);
    },
    [location.pathname],
  );

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
    setPostLoginRedirect(null);
  }, []);

  const openRegisterModal = useCallback(() => {
    setIsLoginModalOpen(false);
    setPostLoginRedirect(null);
    setIsRegisterModalOpen(true);
  }, []);

  const closeRegisterModal = useCallback(() => {
    if (registerMutation.isPending) {
      return;
    }
    setIsRegisterModalOpen(false);
  }, [registerMutation.isPending]);

  const openLogoutModal = useCallback(() => {
    setIsLogoutModalOpen(true);
  }, []);

  const closeLogoutModal = useCallback(() => {
    if (logoutMutation.isPending) {
      return;
    }
    setIsLogoutModalOpen(false);
  }, [logoutMutation.isPending]);

  const handleLoginSuccess = useCallback(
    (apiResponse, explicitRedirect = null, customMessage = null) => {
      const { token: newToken, user: normalizedUser, message } = normalizeAuthPayload(apiResponse);

      if (newToken) {
        setToken(newToken);
        setTokenState(newToken);
        if (normalizedUser) {
          queryClient.setQueryData(['authMe'], { success: true, data: normalizedUser });
        }
        queryClient.invalidateQueries({ queryKey: ['authMe'] });
      }

      const targetRedirect = postLoginRedirect || explicitRedirect;

      setIsLoginModalOpen(false);
      setIsRegisterModalOpen(false);
      setPostLoginRedirect(null);
      showToast(customMessage || message || 'Đăng nhập thành công', 'success');

      if (targetRedirect) {
        navigate(resolvePostLoginRoute(normalizedUser, targetRedirect), { replace: true });
      } else if (hasAnyRole(normalizedUser, [ROLES.ADMIN, ROLES.NHAN_VIEN])) {
        navigate(getDefaultRouteByUser(normalizedUser), { replace: true });
      }
    },
    [navigate, postLoginRedirect, queryClient, showToast],
  );

  const confirmLogout = useCallback(() => {
    logoutMutation.mutate(undefined, {
      onSuccess: (responseData) => {
        navigate('/', { replace: true });
        removeToken();
        setTokenState(null);
        queryClient.clear();
        setIsLogoutModalOpen(false);
        showToast(responseData?.message || 'Đăng xuất thành công', 'success');
      },
      onError: (error) => {
        setIsLogoutModalOpen(false);
        showToast(
          error?.response?.data?.message || 'Không thể đăng xuất lúc này. Vui lòng thử lại.',
          'error',
        );
      },
    });
  }, [logoutMutation, navigate, queryClient, showToast]);

  const user = useMemo(() => extractUserFromMeResponse(meQuery.data), [meQuery.data]);
  const isUnauthorized = Boolean(
    token && meQuery.isError && meQuery.error?.response?.status === 401,
  );
  const isAuthError = Boolean(token && meQuery.isError && !isUnauthorized);
  const isLoggedIn = Boolean(token && !isUnauthorized);
  const isAuthLoading = Boolean(token && meQuery.isLoading);
  const isSellerStatusLoading = Boolean(
    token && (meQuery.isLoading || (meQuery.isFetching && user?.laKhBan === undefined)),
  );
  const isSellerStatusError = Boolean(token && meQuery.isError);

  const hasRole = useCallback((allowedRoles) => hasAnyRole(user, allowedRoles), [user]);
  const isKhachHang = hasAnyRole(user, [ROLES.KHACH_HANG]);

  useThongBaoRealtime({ token, isLoggedIn });

  const value = useMemo(
    () => ({
      user,
      isLoggedIn,
      isAuthLoading,
      isAuthError,
      isSellerStatusLoading,
      isSellerStatusError,
      refetchMe: meQuery.refetch,
      isKhachHang,
      hasRole,
      loginMutation,
      registerMutation,
      logoutMutation,
      handleLoginSuccess,
      isLoginModalOpen,
      openLoginModal,
      closeLoginModal,
      isRegisterModalOpen,
      openRegisterModal,
      closeRegisterModal,
      isLogoutModalOpen,
      openLogoutModal,
      closeLogoutModal,
      confirmLogout,
      toast,
      closeToast,
      showToast,
    }),
    [
      user,
      isLoggedIn,
      isAuthLoading,
      isAuthError,
      isSellerStatusLoading,
      isSellerStatusError,
      meQuery.refetch,
      isKhachHang,
      hasRole,
      loginMutation,
      registerMutation,
      logoutMutation,
      handleLoginSuccess,
      isLoginModalOpen,
      openLoginModal,
      closeLoginModal,
      isRegisterModalOpen,
      openRegisterModal,
      closeRegisterModal,
      isLogoutModalOpen,
      openLogoutModal,
      closeLogoutModal,
      confirmLogout,
      toast,
      closeToast,
      showToast,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
