import type { NextConfig } from "next";
import { basePath } from "./src/config/site";

// Static export: `npm run build` writes plain files to ./out, deployable on any host.
const config: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default config;
