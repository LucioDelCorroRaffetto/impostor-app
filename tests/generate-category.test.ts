// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import handler from '../api/generate-category';

const answer = (content: string | null) =>
  new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 });
const failure = (status: number) =>
  new Response(JSON.stringify({ error: { message: 'Provider returned error', code: status } }), { status });
const words = JSON.stringify({ words: ['Drácula', 'fantasma', 'fantasma', 'bruja'] });

async function call(category: unknown) {
  const result: { status?: number; body?: any } = {};
  await handler({ method: 'POST', body: { category } as { category: string } }, {
    status: (code) => ({
      json: (body) => {
        result.status = code;
        result.body = body;
      },
    }),
  });
  return result;
}

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubEnv('OPENROUTER_API_KEY', 'test-key');
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test('moves on after a removed, a saturated, an empty and a timed out model', async () => {
  fetchMock
    .mockResolvedValueOnce(failure(404))
    .mockResolvedValueOnce(failure(429))
    .mockResolvedValueOnce(answer(null))
    .mockRejectedValueOnce(new DOMException('timed out', 'TimeoutError'))
    .mockResolvedValueOnce(answer(words));

  const result = await call('películas de terror');

  expect(result).toEqual({ status: 200, body: { words: ['drácula', 'fantasma', 'bruja'] } });
  expect(fetchMock).toHaveBeenCalledTimes(5);
});

test('limits reasoning, leaves room for the answer and sets a timeout', async () => {
  fetchMock.mockResolvedValueOnce(answer(words));
  await call('películas de terror');

  const init = fetchMock.mock.calls[0][1];
  const body = JSON.parse(init.body);
  expect(body.reasoning).toEqual({ enabled: false });
  expect(body.max_tokens).toBeGreaterThanOrEqual(2000);
  expect(init.signal).toBeInstanceOf(AbortSignal);
});

test('answers with a readable error when every model fails', async () => {
  fetchMock.mockImplementation(async () => failure(429));
  const result = await call('películas de terror');
  expect(result.status).toBe(500);
  expect(result.body.error).toBe('No se pudo generar la categoría. Intenta de nuevo.');
});
