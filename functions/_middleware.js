export async function onRequest(context) {
  const response = await context.next();

  const secured = new Response(response.body, response);

  secured.headers.set("Cache-Control", "private, no-store");

  return secured;
}
