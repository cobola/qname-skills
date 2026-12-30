# Qname Agent Skills

[简体中文](README.zh-CN.md) · [Worked examples](examples/README.md) · [Domain generator](https://qname.com/tools/domain-generator?utm_source=github&utm_campaign=finder) · [Skills catalogue](https://qname.com/skills?utm_source=github) · [MCP guide](https://qname.com/mcp?utm_source=github) · [MIT](LICENSE)

Eleven bilingual workflows for naming a product, reviewing a domain, drafting a website and auditing GEO readiness. Start with a prompt, not a credential. A name can be a great fit and still be taken; the skills keep the reasoning, registration record and availability check separate.

> I'm naming a repair café. Give me six short .com ideas, explain which two are easiest to spell, and don't send any names over the network.

## Use one skill

Open a skill below and review its `SKILL.md`. Copy its whole directory into the skills directory supported by your agent, keeping the directory name. For example, from a local checkout, with a client that reads project `.agents/skills/`:

```sh
mkdir -p .agents/skills
cp -R skills/domain-finder .agents/skills/
```

Reload skill discovery if needed, then describe your task in English or Chinese. A skills-aware client can also discover the bundle with `npx skills add cobola/qname-skills --list` and install a single workflow with `npx skills add cobola/qname-skills --skill domain-finder`. Review the CLI and its installation prompts before use. You can also follow the Markdown instructions directly. Installing a skill does **not** configure MCP or grant account access.

| Skill | Start here when you need… |
| --- | --- |
| [domain-finder](skills/domain-finder/SKILL.md) | A domain shortlist with spelling trade-offs and optional availability checks |
| [expired-domains](skills/expired-domains/SKILL.md) | A filter for a drop list you have permission to process; optional local Python 3 script |
| [brand-name-generator](skills/brand-name-generator/SKILL.md) | Brand concepts, pronunciation, positioning and domain pairings |
| [domain-whois](skills/domain-whois/SKILL.md) | A registration record with missing fields and dates explained |
| [domain-monitor](skills/domain-monitor/SKILL.md) | A comparison of snapshots, or a change to an existing account watchlist |
| [domain-appraisal](skills/domain-appraisal/SKILL.md) | A naming-quality comparison, **not** a dollar valuation |
| [ai-website-builder](skills/ai-website-builder/SKILL.md) | A local openable website preview from a business brief, 3 templates, optional Qname draft and publish |
| [landing-page-builder](skills/landing-page-builder/SKILL.md) | One page with a single audience, action and testable message |
| [portfolio-builder](skills/portfolio-builder/SKILL.md) | A curated project selection and evidence-based case studies |
| [website-seo-audit](skills/website-seo-audit/SKILL.md) | Prioritized on-page fixes for authorized HTML, browser pages or a connected draft |
| [website-geo-audit](skills/website-geo-audit/SKILL.md) | A reproducible read-only GEO/SEO audit with 65 rules, evidence, fix plan and optional llms.txt/FAQ, powered by the bundled dsh-geo CLI |

## Optional public domain tools

Use **one** transport. For a Streamable HTTP MCP client, register the endpoint below and select the tools you want. Client configuration keys vary.

```json
{
  "mcpServers": {
    "qname-public": { "type": "http", "url": "https://qname.com/mcp/public" }
  }
}
```

For plain HTTP, send `POST https://qname.com/api/public/tools/{tool_name}` with `Content-Type: application/json` and the arguments object as the body. No token, cookies or JSON-RPC envelope. Here is a fixed example:

```sh
curl -sS -H 'Content-Type: application/json' --data '{"keyword":"moss","limit":4}' https://qname.com/api/public/tools/search_domains
```

Use a JSON serializer for variable inputs, never a shell command assembled from user text. Public requests send the specified inputs to Qname; domain checks may involve upstream services. Respect your host's policy, obtain permission for the data, and keep confidential ideas or licensed lists offline. Local mode means the skill makes no external tool calls; your agent's own data policy still applies.

| MCP tool / HTTP final segment | Example JSON body | What it returns |
| --- | --- | --- |
| `search_domains` | `{"keyword":"moss","limit":4}` | Ranked `.com` ideas; `limit` 1–20 |
| `search_expired_domains` | `{"domains":["example.com","example.net"],"keyword":"exam","maxLength":8,"limit":2}` | Ranks only supplied names, up to 100 inputs; filters optional, `limit` 1–20 |
| `score_domain` | `{"domain":"example.com"}` | `domain`, `score`, `reasons` |
| `check_domain` | `{"domain":"example.com"}` | Availability snapshot |
| `batch_check_domains` | `{"domains":["example.com","example.net"]}` | Up to five snapshots per request |
| `get_domain_price` | `{"domain":"example.com"}` | Availability snapshot with `priceUsd` when provided |
| `get_domain_info` | `{"domain":"example.com"}` | Registration status, source, check time and any available registrar or dates |

Use bare ASCII domains under `.com`, `.net`, `.top` or `.xyz`, not URLs or subdomains. Both searches return `{results: [{domain, score, reasons}]}`; neither establishes availability. Batch results are also under `results`. Snapshots include `domain`, `status` (`available`, `unavailable`, `premium`, `unknown`), `priceUsd` (nullable), `source` and `checkedAt`. Registration uses `registered`, `not_found` or `unknown`; **not found is not an offer to register**. A null price is not zero. Results may be cached, incomplete or change after the check. No tool reserves, buys, renews or transfers a domain.

The public budget is 30 units per minute per IP, shared across both transports. A batch costs one unit per name, other requests one each. Registrar checks of labels longer than 30 characters return `unknown`. Internationalized labels are unsupported. The English keyword limit is 32 characters.

HTTP success is the result object. On a non-success status, inspect `error` if present, respect rate limits and do not infer availability. If access is blocked or unavailable, use supplied records or give an explicitly unchecked shortlist. Do not send private credentials to public tools.

## Optional private MCP setup

These connections are separate. Configure them only in a client and environment where they are permitted. Use the client's secret store for the `Authorization: Bearer …` header; never put the token in prompts, screenshots, URLs or committed configuration.

* **Account** — provision an account token in [Domain Monitor](https://qname.com/tools/domain-monitor?utm_source=github) for `https://qname.com/mcp/account`. Tools: `list_watchlist`, `watch_domain`, `set_domain_alert`, `create_site`. Watching and email opt-in are separate. Before enabling alerts, verify the account email with the code in Domain Monitor, not in chat. Mail delivery must be available. Creating a draft does not grant editing rights.
* **One site** — in that site's Builder → Settings → Agent access, provision a separate site token for `https://qname.com/mcp`. Start with read access (`get_editing_guide`, `get_site`, `get_page`, `audit_site`); grant write only for approved uploads and draft edits (`upload_asset`, `apply_ops`). `publish_site` requires publish permission **and separate approval** of the reviewed draft. Treat signed previews like private links.

Confirm the target and proposed changes before any write. Do not replay ambiguous writes. If a capability is unavailable, the skills still produce copy, a change plan or a comparison in the conversation. These instructions do not run a background job or guarantee notification delivery.

## License and data

The [MIT license](LICENSE) covers the original skill materials in this package only. It does not license a hosted service, third-party data, trademarks, supplied documents or API responses. No expired-domain feed is bundled or fetched. Process authorized third-party exports only in your permitted local environment; never upload those lists or forward their entries. Use remote ranking only for your own separate candidates. Naming guidance is not trademark clearance, investment advice or a guarantee of search rankings.
