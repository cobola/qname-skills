import assert from 'node:assert/strict';

const base = process.argv[2] || 'https://qname.com';
let version;
async function request(path, data) {
  const response = await fetch(new URL(path, base), {
    headers: { 'User-Agent': 'Qname-Probe/1.0', 'Content-Type': 'application/json', Accept: data ? 'application/json, text/event-stream' : 'text/html',
      ...(version && path === '/mcp/public' ? { 'MCP-Protocol-Version': version } : {}) },
    method: data ? 'POST' : 'GET', body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(15000), redirect: 'error',
  });
  assert.equal(response.status, 200, path);
  return data ? response.json() : response.text();
}
for (const path of ['/tools', '/tools/domain-generator', '/skills', '/mcp']) {
  assert.match(await request(path), /<h1\b/i, path);
}
const rpc = async (id, method, params) => {
  const response = await request('/mcp/public', { jsonrpc: '2.0', id, method, params });
  assert.equal(response.id, id);
  assert.ok(response.result, method);
  return response.result;
};
const hello = await rpc(1, 'initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'qname-probe', version: '1' } });
assert.ok(hello.capabilities.tools);
version = hello.protocolVersion;
assert.equal(version, '2025-11-25');
const { tools } = await rpc(2, 'tools/list', {});
assert.deepEqual(tools.map(t => t.name).sort(), ['batch_check_domains', 'check_domain', 'get_domain_info', 'get_domain_price', 'score_domain', 'search_domains', 'search_expired_domains']);
assert.ok(tools.every(t => t.annotations.readOnlyHint && t.inputSchema.type === 'object'));
const args = { keyword: 'moss', limit: 3 };
const ideas = await request('/api/public/tools/search_domains', args);
assert.equal(ideas.results.length, 3);
assert.ok(ideas.results.every(t => t.domain.endsWith('.com') && t.reasons.length && !('status' in t)));
const call = await rpc(3, 'tools/call', { name: 'search_domains', arguments: args });
assert.deepEqual(call.structuredContent, ideas);
console.log('Public pages, MCP discovery and name generation passed.');
