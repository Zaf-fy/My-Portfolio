import React from 'react';
import { usePermission } from '../hooks/usePermission';

export const PermissionGuard = ({ module, action = 'view', children, fallback = null }) => {
  const hasPermission = usePermission(module, action);

  if (!hasPermission) {
    return fallback;
  }

  return <>{children}</>;
};
