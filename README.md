## Submissions API

Set `POD_SUBMISSIONS_READ_SECRET` in the dashboard's Vercel environment to match the serverless project and redeploy. Keep this value server-side. Without it the dashboard continues to read Val Town during migration. With it all requests use Vercel, including Best Sellers date filters. An invalid token fails without falling back to Val Town.
