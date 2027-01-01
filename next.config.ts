import type { NextConfig } from "next";

// Builds plain files into /out. The enquiry form is handled by worker/index.ts.
const nextConfig: NextConfig = { output: "export" };

export default nextConfig;
