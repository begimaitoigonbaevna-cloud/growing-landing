import { requestJSON } from "./api.js";

const base = "https://jsonplaceholder.typicode.com/posts";
const headers = { "Content-Type": "application/json" };
const post = { title: "Demo", body: "Text", userId: 1 };

export async function runHttpDemo() {
  console.group("Lab 15 — HTTP methods demo");

  const getRes = await requestJSON(`${base}/1`);
  console.log("GET /posts/1:", getRes);

  const postRes = await requestJSON(base, {
    method: "POST",
    headers,
    body: JSON.stringify(post)
  });
  console.log("POST /posts:", postRes);

  const putRes = await requestJSON(`${base}/1`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ id: 1, ...post })
  });
  console.log("PUT /posts/1:", putRes);

  const patchRes = await requestJSON(`${base}/1`, {
    method: "PATCH",
    headers,
    body: JSON.stringify({ title: "New" })
  });
  console.log("PATCH /posts/1:", patchRes);

  const deleteRes = await requestJSON(`${base}/1`, {
    method: "DELETE"
  });
  console.log("DELETE /posts/1:", deleteRes);

  console.groupEnd();
}

window.runHttpDemo = runHttpDemo;   