import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const revalidate = 3600; // cache for 1 hour

interface GitHubStats {
  username: string;
  name: string | null;
  bio: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  avatarUrl: string | null;
  topRepos: { name: string; stars: number; url: string; description: string | null }[];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username =
    searchParams.get("username") ??
    process.env.NEXT_PUBLIC_GITHUB_USERNAME ??
    "octocat";

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "dev-ecosystem",
    ...(process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : {}),
  };

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        { headers, next: { revalidate } },
      ),
    ]);

    if (!userRes.ok) {
      return NextResponse.json(
        { error: `GitHub user '${username}' not found` },
        { status: userRes.status },
      );
    }

    const user = await userRes.json();
    const repos = reposRes.ok ? await reposRes.json() : [];

    const topRepos = (Array.isArray(repos) ? repos : [])
      .sort(
        (a: { stargazers_count: number }, b: { stargazers_count: number }) =>
          b.stargazers_count - a.stargazers_count,
      )
      .slice(0, 6)
      .map((r: { name: string; stargazers_count: number; html_url: string; description: string | null }) => ({
        name: r.name,
        stars: r.stargazers_count,
        url: r.html_url,
        description: r.description,
      }));

    const stats: GitHubStats = {
      username: user.login,
      name: user.name,
      bio: user.bio,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      avatarUrl: user.avatar_url,
      topRepos,
    };

    return NextResponse.json(stats);
  } catch (err) {
    console.error("[github] fetch failed:", err);
    return NextResponse.json(
      { error: "Failed to fetch GitHub stats" },
      { status: 502 },
    );
  }
}
