# Qname 智能体技能包

[English](README.md) · [中英文示例](examples/README.md) · [域名生成器](https://qname.com/tools/domain-generator?utm_source=github&utm_campaign=finder) · [技能目录](https://qname.com/skills?utm_source=github) · [MCP 指南](https://qname.com/mcp?utm_source=github) · [MIT 许可](LICENSE)

从起名、筛域名到写网站文案，再到 GEO 体检，十一个技能都能用中文或英文交互。试着问：

> 给一个社区维修咖啡馆想 6 个简短的 .com 域名，挑出两个听一遍就容易拼对的，说明原因。只做本地分析，不联网。

先看创意是否合适，再区分注册记录和可注册状态。没有查过的域名只标“未核验”，不靠猜。

公开 HTTP 和 MCP 共用每个 IP 每分钟 30 个额度，批量查询按域名个数计，其余每次计一。注册商暂不核验点前超过 30 个字符的域名，结果为 `unknown`；不支持国际化域名。英文关键词最多 32 个字符。

## 选一个技能开始

先点开下表里的 `SKILL.md`，确认内容后，将所选技能的整个目录原名复制到客户端支持的位置。比如客户端会读取项目下的 `.agents/skills/`，可在技能包根目录执行：

```sh
mkdir -p .agents/skills
cp -R skills/domain-finder .agents/skills/
```

按客户端要求重新加载技能，然后直接描述需求。使用 Skills CLI 时，可先用 `npx skills add cobola/qname-skills --list` 查看列表，再用 `npx skills add cobola/qname-skills --skill domain-finder` 单独安装。执行前请先审阅工具和安装提示。也可以直接照着 Markdown 操作。安装技能不会自动连接 MCP，更不会取得账户权限。

| 技能 | 适合解决的问题 |
| --- | --- |
| [domain-finder](skills/domain-finder/SKILL.md) | 怎么选出好记、容易拼写的域名？需要时再核验可注册性。 |
| [expired-domains](skills/expired-domains/SKILL.md) | 怎么筛自己的过期或掉落名单？可用随附的 Python 3 脚本离线处理。 |
| [brand-name-generator](skills/brand-name-generator/SKILL.md) | 中文定位如何变成自然的英文品牌名、读音、口号和域名？ |
| [domain-whois](skills/domain-whois/SKILL.md) | 注册商是谁？到期日字段缺失意味着什么？ |
| [domain-monitor](skills/domain-monitor/SKILL.md) | 两次记录有何不同？也可管理已连接账户的关注列表。 |
| [domain-appraisal](skills/domain-appraisal/SKILL.md) | 哪个名字更适合产品？比较品牌质量，不估算成交价。 |
| [ai-website-builder](skills/ai-website-builder/SKILL.md) | 如何把业务介绍变成可本地预览的官网？随附 Python 3 脚本生成 3 套模板，再按需发布。 |
| [landing-page-builder](skills/landing-page-builder/SKILL.md) | 如何让一个页面围绕一个行动目标展开？ |
| [portfolio-builder](skills/portfolio-builder/SKILL.md) | 哪些项目值得展示？如何说明自己的贡献与依据？ |
| [website-seo-audit](skills/website-seo-audit/SKILL.md) | 对获准检查的 HTML、浏览器页面或站点草稿，先修什么、如何验收？ |
| [website-geo-audit](skills/website-geo-audit/SKILL.md) | 网站能否被搜索引擎和 AI 搜索抓取、解析和引用？随附 Node.js CLI 按 65 条规则生成本地体检报告与修复清单。 |

## 可选的公共域名查询

任选一种方式，不必重复调用。支持 Streamable HTTP 的 MCP 客户端可参考以下配置，具体字段以客户端为准：

```json
{
  "mcpServers": {
    "qname-public": { "type": "http", "url": "https://qname.com/mcp/public" }
  }
}
```

不用 MCP 时，可向 `https://qname.com/api/public/tools/{工具名}` 发 `POST` 请求，类型为 `application/json`，请求体直接传参数对象。无需令牌、Cookie 或 JSON-RPC 包装。固定示例：

```sh
curl -sS -H 'Content-Type: application/json' --data '{"keyword":"moss","limit":4}' https://qname.com/api/public/tools/search_domains
```

动态参数用 JSON 序列化，不要把用户文本拼进命令行。查询会把指定字段发给 Qname，域名核验可能还会调用上游服务。须遵守当前平台规则并事先确认数据可以外发。机密创意或受限名单应留在本地。这里的“本地”指技能不额外调用外部工具，智能体本身如何处理输入仍取决于其数据政策。

| 工具名（也是 HTTP 路径最后一段） | 请求体示例 | 含义 |
| --- | --- | --- |
| `search_domains` | `{"keyword":"moss","limit":4}` | 生成并排序 `.com` 创意，`limit` 为 1–20 |
| `search_expired_domains` | `{"domains":["example.com","example.net"],"keyword":"exam","maxLength":8,"limit":2}` | 只筛传入的域名，最多 100 条；筛选项可选，`limit` 为 1–20 |
| `score_domain` | `{"domain":"example.com"}` | 返回 `domain`、`score` 和理由 `reasons` |
| `check_domain` | `{"domain":"example.com"}` | 查询可注册状态快照 |
| `batch_check_domains` | `{"domains":["example.com","example.net"]}` | 每次最多 5 个域名 |
| `get_domain_price` | `{"domain":"example.com"}` | 查询状态快照，有报价时返回美元金额 |
| `get_domain_info` | `{"domain":"example.com"}` | 查询注册记录、来源、核验时间，以及数据源提供的注册商和日期 |

公共工具仅接受 `.com`、`.net`、`.top`、`.xyz` 下的 ASCII 域名，不传网址或子域名。两个搜索工具都返回 `{results: [{domain, score, reasons}]}`，不能证明域名可注册。批量核验也读取 `results`。状态快照含 `domain`、`status`（`available`、`unavailable`、`premium` 或 `unknown`）、`priceUsd`、`checkedAt` 和 `source`。注册记录的状态是 `registered`、`not_found` 或 `unknown`。**未发现记录不等于可注册，空报价不等于免费。** 数据可能有缓存、缺失或变化；工具不会锁定、购买、续费或转移域名。

HTTP 成功时直接读取结果对象。出错时查看返回的 `error`（如有），遵守限流，不据此推断状态。无法查询就分析用户已有记录或明确标注未核验，切勿向公共工具发送私密令牌。

## 可选的私有 MCP 配置

仅在平台允许、用户有权操作时配置。两种令牌不能混用，均通过客户端的密钥存储注入 `Authorization: Bearer …` 请求头。不要把令牌贴进聊天、截图、网址或要提交的配置文件。

- **账户级**：在[域名监控](https://qname.com/tools/domain-monitor?utm_source=github)创建账户令牌，连接 `https://qname.com/mcp/account`。可用 `list_watchlist`、`watch_domain`、`set_domain_alert` 和 `create_site`。关注域名和订阅邮件是两个动作。启用提醒前需在域名监控页用验证码验证账户邮箱，不在聊天中提交验证码；邮件服务须可用。建好草稿不会自动获得编辑权限。
- **单个站点**：进入目标站点的 Builder → Settings → Agent access，另建站点令牌，连接 `https://qname.com/mcp`。优先只读（`get_editing_guide`、`get_site`、`get_page`、`audit_site`）；获准上传图片或修改草稿后才使用写权限（`upload_asset`、`apply_ops`）。`publish_site` 还需要发布权限，且必须先审阅草稿、单独确认发布。带签名的预览地址要保密。

每次写入前核对对象、内容和用户意愿。写入结果不明确时先核对状态，不要重复提交。没有对应权限也能在对话中交付文案、修改清单或记录对比。技能本身不运行后台定时任务，也不保证通知送达。

## 许可与数据

[MIT 许可](LICENSE)仅适用于本包中的原创技能材料，不对托管服务、第三方数据、商标、用户文件或接口返回内容授予许可。本包不含也不抓取过期域名数据。获准处理的第三方名单仅限在许可范围内本地分析，不上传名单或转发其中的域名。远程排序只用于单独提供的自拟候选。起名建议不能替代商标检索，不是投资建议，也不保证搜索排名。
