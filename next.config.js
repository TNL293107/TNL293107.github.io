/**
 * GitHub Pages user site: served from the domain root, so no basePath.
 * The upstream template targets a Node server ("standalone", i18n, next-pwa);
 * Pages only serves files, so this build is a static export instead.
 *
 * @type {import('next').NextConfig}
 */
const config = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default config;
