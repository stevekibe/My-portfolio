export interface GithubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  stargazers_count: number;
  language: string;
  topics: string[];
  updated_at: string;
 forks_count: number;

}

export async function getGithubRepos(username: string): Promise<GithubRepo[]> {
  const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
    next: { revalidate: 3600 } // Cache data for 1 hour
  });

  if (!res.ok) throw new Error('Failed to fetch repos');
  
  return res.json();
}