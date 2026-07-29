/**
 * Shared resolver for active profile image URL across all portfolio components.
 * Inspects profile.avatar.url, profile.profileImage.url, and profile.image.url.
 */
export const getActiveProfileImageUrl = (profile) => {
  const resolvedUrl =
    profile?.avatar?.url ||
    profile?.profileImage?.url ||
    profile?.image?.url ||
    (typeof profile?.avatar === 'string' ? profile.avatar : '') ||
    (typeof profile?.profileImage === 'string' ? profile.profileImage : '') ||
    (typeof profile?.image === 'string' ? profile.image : '') ||
    '';

  return typeof resolvedUrl === 'string' ? resolvedUrl.trim() : '';
};
