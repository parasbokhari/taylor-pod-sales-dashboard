// Retain the existing source until the dashboard has its server-side credential.
export const API_BASE = process.env.POD_SUBMISSIONS_READ_SECRET
  ? "https://taylor-serverless-functions.vercel.app/api/pod-get-submissions"
  : "https://bokhariLovesYou--ff56c21e4e1e11f18be9ee650bb23af1.web.val.run";
