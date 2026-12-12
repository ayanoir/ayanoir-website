
interface Env {
  ASSETS: Fetcher;
  ayanoir_blog_db: D1Database;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // ブログ記事一覧を取得
    if (url.pathname === "/api/posts" && request.method === "GET") {
      const result = await env.ayanoir_blog_db
        .prepare(
          "SELECT id, title, content, image_url, created_at, updated_at FROM posts ORDER BY created_at DESC"
        )
        .all();

      return Response.json(result.results, {
        headers: {
          "Cache-Control": "no-store",
        },
      });
    }

    // それ以外はHTMLや画像などを表示
    return env.ASSETS.fetch(request);
  },
};
