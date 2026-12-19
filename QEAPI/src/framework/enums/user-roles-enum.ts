export enum UserRoles {
  SYSTEM_ADMIN = 'System Administrator',
  ENGAGEMENT_ADMIN = 'Engagement Administrator',
  ENGAGEMENT_USER = 'Engagement User',
  EXTERNAL_CHECKLIST_USER = 'External Checklist User',
  EXTERNAL_TEMP_USER = 'External Temp User',
}

export const USER_ROLE_CODES: Record<UserRoles, string> = {
  [UserRoles.SYSTEM_ADMIN]: 'SA',
  [UserRoles.ENGAGEMENT_ADMIN]: 'EA',
  [UserRoles.ENGAGEMENT_USER]: 'EU',
  [UserRoles.EXTERNAL_CHECKLIST_USER]: 'XR',
  [UserRoles.EXTERNAL_TEMP_USER]: 'XT',
};
