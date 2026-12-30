import assert from "node:assert/strict";
import { test } from "node:test";
import { getYouTubeId } from "../src/lib/youtube-url.ts";
import { resolveVideo } from "../src/lib/youtube.ts";

// Synthetic video ID. Tests never fetch or play external video content.
const id = "Abc_123-xyz";

test("recognizes watch, short, live, embed, shared, and raw IDs", () => {
  for (const input of [
    id,
    `https://www.youtube.com/watch?v=${id}&t=32`,
    `https://youtu.be/${id}?si=example`,
    `https://m.youtube.com/watch?v=${id}`,
    `https://www.youtube.com/shorts/${id}`,
    `https://youtube.com/live/${id}`,
    `https://youtube.com/embed/${id}`,
    `https://www.youtube-nocookie.com/embed/${id}`,
    `youtube.com/watch?v=${id}`,
    `  https://youtu.be/${id}  `,
  ]) assert.equal(getYouTubeId(input), id, input);
});

test("rejects malformed IDs, playlists, unrelated hosts, and unsafe protocols", () => {
  for (const input of [
    "", "not-valid", "https://youtube.com/watch?v=short",
    `https://youtube.com.evil.example/watch?v=${id}`,
    `https://example.com/watch?v=${id}`,
    `ftp://youtube.com/watch?v=${id}`,
    `javascript:alert(1)`,
    `https://youtube.com/playlist?list=${id}`,
    `https://youtube.com/@channel`,
    `https://youtu.be/${id}extra`,
  ]) assert.equal(getYouTubeId(input), null, input);
});

test("blank entries are omitted without network calls", async () => {
  let called = false;
  const fetcher: typeof fetch = async () => { called = true; throw new Error("Network should not be called"); };
  const result = await resolveVideo({ url: "", description: "My edit" }, fetcher);
  assert.equal(called, false);
  assert.equal(result, null);
});

test("fetches the actual YouTube title and keeps the custom description", async () => {
  let calls = 0;
  const fetcher: typeof fetch = async (input, options) => {
    calls++;
    const endpoint = new URL(String(input));
    assert.equal(endpoint.origin, "https://www.youtube.com");
    assert.equal(endpoint.pathname, "/oembed");
    assert.equal(endpoint.searchParams.get("url"), `https://www.youtube.com/watch?v=${id}`);
    assert.equal(options?.next?.revalidate, 3600);
    return Response.json({ title: "  Title from YouTube  " });
  };
  const result = await resolveVideo({ url: `https://youtu.be/${id}`, description: "My own description" }, fetcher);
  assert.equal(calls, 1);
  assert.ok(result);
  assert.equal(result.title, "Title from YouTube");
  assert.equal(result.description, "My own description");
  assert.equal(result.thumbnail, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
  assert.equal(result.id, id);
});

test("failed, private, malformed, and timed-out metadata are omitted", async () => {
  const cases: (typeof fetch)[] = [
    async () => new Response(null, { status: 404 }),
    async () => { throw new Error("Timed out"); },
    async () => Response.json({ title: 123 }),
    async () => Response.json({ title: "  " }),
    async () => Response.json({}),
    async () => Response.json(null),
    async () => new Response("invalid json"),
  ];
  for (const fetcher of cases) {
    const result = await resolveVideo({ url: id, description: "My edit" }, fetcher);
    assert.equal(result, null);
  }
});

test("invalid nonempty video URLs never create external requests or playable cards", async () => {
  let called = false;
  const fetcher: typeof fetch = async () => { called = true; return Response.json({ title: "Invalid" }); };
  const result = await resolveVideo({ url: "https://example.com/private", description: "My edit" }, fetcher);
  assert.equal(called, false);
  assert.equal(result, null);
});
