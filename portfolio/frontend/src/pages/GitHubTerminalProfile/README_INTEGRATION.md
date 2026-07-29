# GitHub Terminal Profile Integration Guide (`Zaf-fy`)

This is a self-contained, standalone GitHub-powered Terminal Profile module for React / Vite projects. It converts your GitHub user profile, top public repositories, contribution heatmap, and stats into a cyberpunk terminal portfolio.

---

## 1. Directory Structure

```text
src/pages/GitHubTerminalProfile/
├── GitHubTerminalProfile.jsx      # Main Page Component
├── components/
│   ├── GitHubProfileCard.jsx      # Left Identity Card with GitHub Avatar
│   ├── GitHubDotMatrix.jsx        # 2D Canvas Dot Matrix Engine (Portrait & Symbols)
│   ├── GitHubDetailsMatrix.jsx    # 4-Column Basic Info Matrix
│   ├── GitHubStatsCards.jsx       # Repos, Followers, Stars, Top Language
│   ├── GitHubRepositoryGrid.jsx   # Top 6 Ranked Repositories Container
│   ├── GitHubRepositoryCard.jsx   # Terminal Repository Card Component
│   └── GitHubContributionPanel.jsx# 52-Week Terminal Contribution Heatmap
├── hooks/
│   ├── useGitHubProfile.js        # Profile Fetching & Caching Hook
│   └── useGitHubRepositories.js   # Repositories Fetching & Ranking Hook
├── services/
│   └── githubService.js           # REST API Service with localStorage Caching
├── utils/
│   ├── repositoryRanking.js       # Repository Scoring & Selection Utility
│   └── githubFormatters.js        # Formatters for Numbers, Dates, Languages
└── config/
    └── githubProfileConfig.js     # User Configuration File (Username: Zaf-fy)
```

---

## 2. Route Configuration

Access live via routes:
- `/github-terminal-profile`
- `/github-profile`

---

## 3. Customizing Username & Details

To change the GitHub username or customize role/location defaults, update `src/pages/GitHubTerminalProfile/config/githubProfileConfig.js`:

```javascript
export const githubProfileConfig = {
  username: "Zaf-fy",
  role: "Full-Stack Web Developer",
  status: "Available for contract & hire",
  location: "Bangalore, India",
  preferredRepositories: [], // e.g. ["my-fav-repo"]
  repositoryLimit: 6,
  profileCacheMinutes: 60,
  repositoryCacheMinutes: 30
};
```

---

## 4. Top Repository Ranking Score

Repositories are ranked dynamically using:
$$\text{Score} = (\text{Stars} \times 10) + (\text{Forks} \times 5) + (\text{Watchers} \times 2) + \text{DescriptionBonus} + \text{HomepageBonus} + \text{RecencyBonus}$$

---

## 5. Security & Rate Limiting

- Uses public GitHub REST API endpoints (`https://api.github.com/users/Zaf-fy`).
- **No GitHub Personal Access Token is exposed in frontend code.**
- Utilizes `localStorage` caching (60m profile / 30m repos) to prevent GitHub rate-limiting.
