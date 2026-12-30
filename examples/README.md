# Worked examples · 使用示例

These examples use illustrative names, not offers, live search results or claims about a company. 示例不代表实际注册状态、商标权或企业事实。

## 1. Shortlist before disclosing a name · 先起名，后核验

> Name a weekly repair café. Give me a literal name and a metaphor, then compare how they sound over the phone. Keep the brief and the proposed domains offline.
>
> 给每周开放一次的社区维修咖啡馆起名。一个点明用途，一个用比喻，比较电话里听写的难度，不联网。

| Direction / 方向 | Candidate / 候选 | Trade-off / 取舍 | Domain / 域名 |
| --- | --- | --- | --- |
| Literal / 直白 | Repair Table | Clear activity; “table” may suggest furniture only. 业务清楚，但可能被理解为只修桌子。 | `repairtable.com` — unchecked / 未核验 |
| Metaphor / 比喻 | Second Spring | Suggests a fresh start; listeners may expect a garden club. 有重获新生的意味，也可能被误认为园艺社团。 | `secondspring.com` — unchecked / 未核验 |

A useful follow-up: “Check just the first candidate and report the source, status and observation time. Don't buy anything.” Before sending it, show the proposed JSON and recipient and wait for confirmation. / 可追问：“只核验第一个域名，列出来源、状态和时间，不购买。”发送前要展示参数和接收方，等用户确认。

## 2. Run an offline filter · 本地筛名单

From the package root, with Python 3.8 or later, use the [synthetic list](names.csv). This command only reads the local file. / 在技能包根目录运行，只读本地练习表：

```sh
python3 skills/expired-domains/scripts/shortlist.py --file examples/names.csv --tld com --shape letters --max-length 7 --keyword exam --limit 5
```

The unique matches are `examine.com` and `example.com`. Case variants collapse into one entry, the header and invalid row are skipped, and neither name has been checked for availability. The practice file says nothing about either domain's lifecycle. / 去重后是两个名字。表头和无效行会被跳过；练习表不证明任何域名已过期、已掉落或可注册。

> Compare my two authorized daily CSV exports locally. Count letters-only .com labels of at most six characters in each. Don't forward any names or set up a schedule.
>
> 对比我提供的两份有权使用的每日样本，只在本地统计点前不超过 6 个字母的 .com，不外发域名，也不要建定时任务。

Distinguish each sample's date, if known, from processing time. A change in the sample count does not establish a new drop. / 样本日期和处理时间要分开，匹配数变化不代表新掉落数量。

## 3. Understand a missing record · 分清两种状态

> A supplied registration lookup says `not_found`. My availability check timed out. Can I call it available? / 注册记录是 `not_found`，可注册查询超时，能写“可注册”吗？

No. Report “registration record not found at that source; availability unverified.” Save both observation times when supplied. This is not a transition from registered to available, and it does not enable alerts. / 不能。应写“该来源未找到注册记录，可注册状态未核验”。有时间就分开标注，不能推断状态变化，也不会因此启用提醒。

## 4. Draft one page without publishing · 只写草稿

> Write an English landing page for a Saturday repair café. Volunteers help with small household items. Visitors request a slot; no repair guarantee. Don't create a site or submit a form.
>
> 为周六维修咖啡馆写英文落地页，志愿者协助修小家电，不保证修好。只交文案，不建站、不提交表单。

**Hero:** Bring a small appliance. Learn how to fix it.  
**Supporting copy:** Spend Saturday with a volunteer who can help you work out what went wrong. We can't promise a repair, but you can learn what to try next.  
**Action:** Request a Saturday slot  
**Before publishing:** Confirm the location, current dates, intake rules and where requests are delivered. Do not invent a working booking route.

## 5. Audit only the supplied markup · 只审查所给片段

> Review this snippet. Don't visit a URL. / 检查以下片段，不访问网页。

```html
<head><title>Home</title></head>
<body><h1>Saturday Repair Café</h1><a href="#slots">Click here</a></body>
```

The title doesn't describe the service. Try “Saturday Repair Café | Small Appliance Help”. Rename the link “Request a Saturday slot”. No `id="slots"` appears in the supplied markup: verify the full document before declaring a broken anchor. / 标题可以更具体，链接文字应说明目的。片段中没看到目标节点，仍需查完整页面才能断定锚点失效。不能据此判断线上收录、速度或转化。
