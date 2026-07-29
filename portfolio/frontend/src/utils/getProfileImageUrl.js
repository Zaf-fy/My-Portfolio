/**
 * Shared utility to resolve the active profile image URL across public and terminal templates.
 * Inspects profile.profileImage.url, profile.avatar.url, and profile.image.url.
 */
export const getProfileImageUrl = (profile) => {
  const url =
    profile?.profileImage?.url ||
    profile?.avatar?.url ||
    profile?.image?.url ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '') ||
    (typeof profile?.avatar === 'string' ? profile.avatar : '') ||
    '';

  if (import.meta.env.DEV) {
    console.log('[PROFILE IMAGE CHECK]', {
      resolvedUrl: url,
      profileUpdatedAt: profile?.updatedAt
    });
  }

  return url;
};
