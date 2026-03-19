import { useMemo } from 'react';
import { useAppSelector } from './useRedux';
import { getRolePermissions } from '../utils/permissions';
import type { Permission } from '../types';

const usePermissions = (): Permission => {
  const user = useAppSelector((state) => state.auth.user);

  const permissions = useMemo(() => {
    if (!user) return { canCreate: false, canUpdate: false, canDelete: false, canRead: false };
    return getRolePermissions(user.role);
  }, [user]);

  return permissions;
};

export default usePermissions;
