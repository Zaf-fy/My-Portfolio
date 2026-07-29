import React from 'react';
import { getActiveProfileImageUrl } from '../../utils/getActiveProfileImageUrl';
import { GitHubDotMatrix } from '../../pages/GitHubTerminalProfile/components/GitHubDotMatrix';

export const TerminalProfileVisual = ({ profile }) => {
  const activeImageUrl = getActiveProfileImageUrl(profile);
  return <GitHubDotMatrix avatarUrl={activeImageUrl} />;
};
