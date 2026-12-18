import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "out/**", "next-env.d.ts"] },
  ...next,
  ...typescript,
  // The portrait is already resized and compressed, and a static export has no image optimizer.
  { rules: { "@next/next/no-img-element": "off" } },
];

export default config;
