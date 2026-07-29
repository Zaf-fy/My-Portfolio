import { useAdminAuth } from '../context/AdminAuthContext';

export const usePermission = (moduleName, action = 'view') => {
  const { admin } = useAdminAuth();

  if (!admin) return false;
  if (admin.role === 'super_admin') return true;

  const modulePermissions = admin.permissions?.[moduleName];
  if (!modulePermissions) return false;

  return !!modulePermissions[action];
};
