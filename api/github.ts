import { request, gql } from 'graphql-request';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { year, type } = req.query;
  const GITHUB_USERNAME = 'codewithdhruba01';
  // Use GITHUB_TOKEN instead of VITE_GITHUB_TOKEN
  const TOKEN = process.env.GITHUB_TOKEN || process.env.VITE_GITHUB_TOKEN; 

  if (!TOKEN) {
    return res.status(500).json({ error: 'GitHub token is missing' });
  }

  const endpoint = 'https://api.github.com/graphql';

  if (type === 'prs') {
    const prQuery = gql`
      query {
        user(login: "${GITHUB_USERNAME}") {
          merged: pullRequests(first: 15, states: MERGED, orderBy: { field: UPDATED_AT, direction: DESC }) {
            totalCount
            nodes {
              title
              url
              createdAt
              mergedAt
              additions
              deletions
              repository {
                nameWithOwner
                isPrivate
              }
            }
          }
          open: pullRequests(first: 15, states: OPEN, orderBy: { field: UPDATED_AT, direction: DESC }) {
            totalCount
            nodes {
              title
              url
              createdAt
              additions
              deletions
              repository {
                nameWithOwner
                isPrivate
              }
            }
          }
          closed: pullRequests(first: 15, states: CLOSED, orderBy: { field: UPDATED_AT, direction: DESC }) {
            totalCount
            nodes {
              title
              url
              createdAt
              closedAt
              additions
              deletions
              repository {
                nameWithOwner
                isPrivate
              }
            }
          }
        }
      }
    `;

    try {
      const data: any = await request(endpoint, prQuery, {}, { Authorization: `Bearer ${TOKEN}` });
      const filterPublic = (list: any[] = []) =>
        list.filter((pr) => pr?.repository && !pr.repository.isPrivate);

      const sanitized = {
        user: {
          merged: {
            totalCount: data?.user?.merged?.totalCount || 0,
            nodes: filterPublic(data?.user?.merged?.nodes),
          },
          open: {
            totalCount: data?.user?.open?.totalCount || 0,
            nodes: filterPublic(data?.user?.open?.nodes),
          },
          closed: {
            totalCount: data?.user?.closed?.totalCount || 0,
            nodes: filterPublic(data?.user?.closed?.nodes),
          },
        },
      };

      res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
      return res.status(200).json(sanitized);
    } catch (error) {
      console.error('GitHub PR API Error:', error);
      return res.status(500).json({ error: 'Failed to fetch GitHub pull requests' });
    }
  }

  const query = year === 'Default' || !year
    ? gql`
        query {
          user(login: "${GITHUB_USERNAME}") {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `
    : gql`
        query {
          user(login: "${GITHUB_USERNAME}") {
            contributionsCollection(
              from: "${year}-01-01T00:00:00Z"
              to: "${year}-12-31T23:59:59Z"
            ) {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                  }
                }
              }
            }
          }
        }
      `;

  try {
    const data = await request(endpoint, query, {}, { Authorization: `Bearer ${TOKEN}` });
    
    // Cache the response on Vercel Edge for 1 hour to prevent GitHub API rate limiting
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json(data);
  } catch (error) {
    console.error('GitHub API Error:', error);
    res.status(500).json({ error: 'Failed to fetch GitHub contributions' });
  }
}
