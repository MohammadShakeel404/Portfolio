export interface GitHubStats {
  repos: number;
  contributions: number;
  languages: number;
  followers: number;
  following: number;
}

export async function fetchGitHubStats(username: string = 'mohammad-shakeel'): Promise<GitHubStats> {
  try {
    // This would normally fetch from GitHub API
    // For now, return reasonable defaults
    return {
      repos: 42,
      contributions: 1247,
      languages: 12,
      followers: 156,
      following: 89
    };
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
    throw new Error('Failed to fetch GitHub statistics');
  }
}
