export interface GitHubRepo {
  owner: string
  name: string
}

const REPO_URL = /^https:\/\/github\.com\/([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\/([A-Za-z0-9._-]{1,100}?)(?:\.git)?\/?$/

export function parseGitHubRepoUrl(input: string): GitHubRepo | null {
  const match = REPO_URL.exec(input.trim())
  if (!match) return null
  const [, owner, name] = match
  if (name === '.' || name === '..') return null
  return { owner, name }
}

export function validateRepoUrl(input: string): string | null {
  const value = input.trim()
  if (!value) return 'Paste a repository URL to begin.'
  if (!value.startsWith('https://')) return 'Use an https:// link.'
  if (!value.startsWith('https://github.com/')) return 'Only github.com repositories are supported.'
  if (!parseGitHubRepoUrl(value)) return 'Use the form https://github.com/owner/repo — no branches, files, or query strings.'
  return null
}

export function sourceUrl(repo: GitHubRepo, commit: string, path: string, line: number) {
  const encodedPath = path.split('/').map(encodeURIComponent).join('/')
  return `https://github.com/${repo.owner}/${repo.name}/blob/${commit}/${encodedPath}#L${line}`
}
