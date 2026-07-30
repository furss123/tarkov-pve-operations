import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const repositoryPath = "/tarkov-pve-operations";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : undefined,
  basePath: isGitHubPages ? repositoryPath : "",
  assetPrefix: isGitHubPages ? `${repositoryPath}/` : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
