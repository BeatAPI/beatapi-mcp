globalThis.fetch = async (url, init) => {
  const payload = init?.body ? JSON.parse(String(init.body)) : {};
  const tool = payload.params?.name;
  const args = payload.params?.arguments ?? {};
  const authHeader = init?.headers?.Authorization ?? init?.headers?.authorization ?? '';
  const idempotencyHeader = init?.headers?.['Idempotency-Key'] ?? '';

  if (tool === 'capabilities_run' && args.task_id === 'task_failed_1') {
    const body = {
      ok: false,
      data: {
        id: 'task_failed_1',
        status: 'failed',
        error: { code: 'moderated', message: 'Content moderated; $0 charged.' },
      },
    };
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: payload.id ?? '1',
        result: {
          isError: true,
          content: [{ type: 'text', text: JSON.stringify(body) }],
          structuredContent: body,
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

  if (tool === 'capabilities_run' && args.task_id === 'task_processing_1') {
    const body = {
      ok: true,
      data: {
        id: 'task_processing_1',
        status: 'processing',
        poll_after_seconds: 5,
      },
    };
    return new Response(
      JSON.stringify({
        jsonrpc: '2.0',
        id: payload.id ?? '1',
        result: {
          content: [{ type: 'text', text: JSON.stringify(body) }],
          structuredContent: body,
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  }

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
              tool,
              arguments: args,
              has_bearer: authHeader === 'Bearer sk-test-fixture',
              idempotency_header: idempotencyHeader,
            }),
          },
        ],
        structuredContent: {
          ok: true,
          tool,
        },
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } },
  );
};
