export async function onRequestGet(context) {
  try {
    const row = await context.env.DB.prepare(
      "SELECT data FROM hoist_state WHERE id = 'main'"
    ).first();
    return new Response(row ? row.data : JSON.stringify(null), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.text();
    await context.env.DB.prepare(
      "INSERT INTO hoist_state (id, data, updated_at) VALUES ('main', ?1, ?2) " +
      "ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at"
    )
      .bind(body, Date.now())
      .run();
    return new Response(JSON.stringify({ ok: true }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
