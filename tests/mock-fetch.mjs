globalThis.fetch = async (url, init) => {
  const payload = init?.body ? JSON.parse(String(init.body)) : {};
  return new Response(
    JSON.stringify({
      jsonrpc: '2.0',
      id: payload.id ?? '1',
      result: {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              ok: true,
              forwarded_url: String(url),
              tool: payload.params?.name,
              arguments: payload.params?.arguments,
            }),
          },
        ],
        structuredContent: {
          ok: true,
          tool: payload.params?.name,
        },
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
};
