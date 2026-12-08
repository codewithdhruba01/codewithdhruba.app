import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'

// Custom plugin to run our Vercel API function locally
const apiFallback = () => ({
  name: 'api-fallback',
  configureServer(server: any) {
    server.middlewares.use('/api/github', async (req: any, res: any) => {
      try {
        const { request, gql } = await import('graphql-request');
        const env = loadEnv('', process.cwd(), '');
        const TOKEN = env.GITHUB_TOKEN || env.VITE_GITHUB_TOKEN;
        
        if (!TOKEN) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Missing GITHUB_TOKEN in .env' }));
          return;
        }

        const url = new URL(req.originalUrl, `http://${req.headers.host}`);
        const type = url.searchParams.get('type');
        const year = url.searchParams.get('year') || 'Default';
        const GITHUB_USERNAME = 'codewithdhruba01';

        if (type === 'prs') {
          const prQuery = gql`
            query {
              user(login: "${GITHUB_USERNAME}") {
                merged: pullRequests(first: 15, states: MERGED, orderBy: { field: UPDATED_AT, direction: DESC }) {
                  totalCount
                  nodes { title url createdAt mergedAt additions deletions repository { nameWithOwner isPrivate } }
                }
                open: pullRequests(first: 15, states: OPEN, orderBy: { field: UPDATED_AT, direction: DESC }) {
                  totalCount
                  nodes { title url createdAt additions deletions repository { nameWithOwner isPrivate } }
                }
                closed: pullRequests(first: 15, states: CLOSED, orderBy: { field: UPDATED_AT, direction: DESC }) {
                  totalCount
                  nodes { title url createdAt closedAt additions deletions repository { nameWithOwner isPrivate } }
                }
              }
            }
          `;
          const data: any = await request('https://api.github.com/graphql', prQuery, {}, { Authorization: `Bearer ${TOKEN}` });
          const filterPublic = (list: any[] = []) =>
            list.filter((pr) => pr?.repository && !pr.repository.isPrivate);

          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              user: {
                merged: { totalCount: data?.user?.merged?.totalCount || 0, nodes: filterPublic(data?.user?.merged?.nodes) },
                open: { totalCount: data?.user?.open?.totalCount || 0, nodes: filterPublic(data?.user?.open?.nodes) },
                closed: { totalCount: data?.user?.closed?.totalCount || 0, nodes: filterPublic(data?.user?.closed?.nodes) },
              },
            })
          );
          return;
        }

        const query = year === 'Default'
          ? gql`query { user(login: "${GITHUB_USERNAME}") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`
          : gql`query { user(login: "${GITHUB_USERNAME}") { contributionsCollection(from: "${year}-01-01T00:00:00Z" to: "${year}-12-31T23:59:59Z") { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }`;

        const data = await request('https://api.github.com/graphql', query, {}, { Authorization: `Bearer ${TOKEN}` });
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(data));
      } catch (e) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: 'Failed' }));
      }
    });
  }
});

export default defineConfig({
  plugins: [
    { enforce: 'pre', ...mdx() },
    react(),
    apiFallback()
  ],
})