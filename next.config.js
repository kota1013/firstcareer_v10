/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // デプロイ時のエラーハンドリング
  eslint: {
    // ビルド時にESLintエラーを無視（警告のみ）
    ignoreDuringBuilds: false,
  },
  typescript: {
    // ビルド時にTypeScriptエラーがあっても続行しない（厳密にチェック）
    ignoreBuildErrors: false,
  },
  // 画像の最適化設定
  images: {
    remotePatterns: [],
  },
}

module.exports = nextConfig
