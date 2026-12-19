window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-1-mcp-laravel",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Laravel 12 MCP Szerver (`#[McpTool]` + Artisan Stdio)",
      "en": "Laravel 12 MCP Server (`#[McpTool]` + Artisan Stdio)",
      "zh": "Laravel 12 原生 MCP 服务器（`#[McpTool]` + Artisan）"
    },
    "summary": {
      "hu": "Típusos PHP 8.4 `McpAgent` JSON-RPC 2.0 router, Laravel `Validator` és tiszta `STDERR` naplózás.",
      "en": "Typed PHP 8.4 `McpAgent` JSON-RPC 2.0 router with Laravel `Validator` and pure `STDERR` diagnostics.",
      "zh": "强类型 PHP 8.4 `McpAgent` JSON-RPC 2.0 路由、Laravel 校验器与纯净 `STDERR` 日志。"
    },
    "manifest": "{\n  \"name\": \"ngd/laravel-mcp-academy\",\n  \"require\": { \"php\": \"^8.4\", \"laravel/framework\": \"^12.0\" },\n  \"require-dev\": { \"pestphp/pest\": \"^3.0\", \"larastan/larastan\": \"^3.0\" },\n  \"scripts\": { \"verify\": [\"php artisan test\", \"./vendor/bin/phpstan analyse --level=8\"] }\n}",
    "code": "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse Illuminate\\Support\\Facades\\Validator;\n\nfinal readonly class McpAgent {\n    public function dispatch(string $raw): array {\n        $req = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);\n        $id = $req['id'] ?? null;\n        return match ($req['method'] ?? '') {\n            'tools/list' => ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => [['name' => 'weather_report']]]],\n            'tools/call' => $this->callTool($id, $req['params'] ?? []),\n            default      => ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32601, 'message' => 'Method not found']],\n        };\n    }\n    private function callTool(mixed $id, array $params): array {\n        $v = Validator::make($params, ['name' => ['required', 'in:weather_report']]);\n        if ($v->fails()) return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32602, 'message' => 'Invalid params']];\n        return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['content' => [['type' => 'text', 'text' => 'Park (-2°C)']]]];\n    }\n}",
    "agentsMd": "# AGENTS.md — PHP 8.4 & Laravel 12 Rules\n- Every PHP file MUST begin with `declare(strict_types=1);`.\n- Never use `empty()` on numeric values (0°C is valid!); always use `!== null`.\n- Never call `env()` outside `config/*.php`; use `config()`.\n- Verify every edit with: `php artisan test && ./vendor/bin/phpstan`.",
    "flow": {
      "hu": [
        "1. `php artisan mcp:serve` olvassa a STDIN sort",
        "2. `json_decode(..., JSON_THROW_ON_ERROR)` 32-es mélységgel",
        "3. `match` + `Validator` ellenőrzi a metódust és paramétereket",
        "4. `fwrite(STDOUT)` + `fflush(STDOUT)` visszaküldi a JSON-RPC választ"
      ],
      "en": [
        "1. `php artisan mcp:serve` reads bounded STDIN line",
        "2. Strict `json_decode` with depth 32 + `JSON_THROW_ON_ERROR`",
        "3. `match` + `Validator` enforces tool allowlist & schema",
        "4. `fwrite(STDOUT)` + `fflush(STDOUT)` emits JSON-RPC reply"
      ],
      "zh": [
        "1. `php artisan mcp:serve` 读取标准输入帧",
        "2. 严格 `json_decode`（深度上限 32 + 异常模式）",
        "3. `match` 与 `Validator` 强制白名单与参数校验",
        "4. 写入并 `fflush(STDOUT)` 即时返回响应"
      ]
    }
  },
  {
    "id": "bp-2-livewire-streaming-agent",
    "tag": "LIVEWIRE STREAM",
    "tier": "free",
    "title": {
      "hu": "Livewire 3 `wire:stream` + ReAct Ágens Konzol",
      "en": "Livewire 3 `wire:stream` + ReAct Agent Console",
      "zh": "Livewire 3 流式 ReAct 智能体控制台"
    },
    "summary": {
      "hu": "Valós idejű token-streaming, `RateLimiter` védelem és `Http::fake()` Pest tesztcsomag.",
      "en": "Real-time token streaming, per-tenant `RateLimiter`, and full `Http::fake()` Pest test suite.",
      "zh": "实时流式输出、租户级限流与完整 `Http::fake()` 离线测试套件。"
    },
    "manifest": "{\n  \"require\": { \"php\": \"^8.4\", \"laravel/framework\": \"^12.0\", \"livewire/livewire\": \"^3.5\" }\n}",
    "code": "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse Livewire\\Component;\n\nfinal class AgentChat extends Component {\n    public string $prompt = '';\n    public string $reply = '';\n    public function submit(LlmClient $llm): void {\n        $this->validate(['prompt' => ['required', 'string', 'max:2000']]);\n        $this->reply = '';\n        foreach ($llm->stream($this->prompt) as $chunk) {\n            $this->reply .= $chunk;\n            $this->stream(to: 'reply-box', content: $chunk);\n        }\n    }\n}",
    "agentsMd": "# AGENTS.md — Livewire AI UI\n- Never render LLM output with unescaped `{!! !!}`; escape via `{{ }}` or allowlist Markdown sanitizer.\n- Protect Livewire AI actions with `RateLimiter`.\n- Test with `Http::preventStrayRequests()` + `Http::fake()`.",
    "flow": {
      "hu": [
        "1. Felhasználó promptot küld Livewire akcióval",
        "2. Beépített validáció és RateLimiter ellenőrzés",
        "3. Generator streameli az LLM darabokat `$this->stream()`-mel",
        "4. Böngésző valós időben rajzolja a választ SPA nélkül"
      ],
      "en": [
        "1. User submits prompt via Livewire action",
        "2. Strict validation & per-user RateLimiter check",
        "3. Generator yields chunks straight into `$this->stream()`",
        "4. Browser renders live tokens with zero React boilerplate"
      ],
      "zh": [
        "1. 用户通过 Livewire 动作提交提示词",
        "2. 严格表单校验与租户限流拦截",
        "3. 生成器分片经 `$this->stream()` 实时刷出",
        "4. 浏览器零 SPA 框架丝滑呈现流式回复"
      ]
    }
  },
  {
    "id": "bp-3-horizon-multi-agent",
    "tag": "MULTI-AGENT BUS",
    "tier": "free",
    "title": {
      "hu": "Horizon Multi-Agent DAG (`Bus::chain` + `Bus::batch`)",
      "en": "Horizon Multi-Agent DAG (`Bus::chain` + `Bus::batch`)",
      "zh": "Horizon 多智能体有向无环图编排"
    },
    "summary": {
      "hu": "Párhuzamos elemző jobok, `ShouldBeUnique` duplikáció-védelem, `Context` trace és Reverb élő frissítés.",
      "en": "Parallel analyzer jobs, `ShouldBeUnique` deduplication, `Context` tracing, and live Reverb updates.",
      "zh": "并发分析任务、`ShouldBeUnique` 防重、`Context` 追踪与 Reverb 实时推送。"
    },
    "manifest": "{\n  \"require\": { \"laravel/horizon\": \"^5.30\", \"laravel/reverb\": \"^1.4\" }\n}",
    "code": "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse Illuminate\\Support\\Facades\\{Bus, Context};\n\nfinal readonly class SwarmOrchestrator {\n    public function launch(string $repoId): void {\n        Context::add('repo_id', $repoId);\n        Bus::chain([\n            new PlanJob($repoId),\n            Bus::batch([new SecAuditJob($repoId), new SqlAuditJob($repoId)])->allowFailures(),\n            new VerifyPrJob($repoId),\n        ])->onQueue('ai-batch')->dispatch();\n    }\n}",
    "agentsMd": "# AGENTS.md — Queue Swarm\n- Isolate `ai-interactive` from `ai-batch` Horizon queues.\n- Implement `ShouldBeUnique` on expensive LLM jobs.\n- Use `Context::add()` for automatic trace correlation across workers.",
    "flow": {
      "hu": [
        "1. `Context::add('repo_id')` rögzíti a korrelációs azonosítót",
        "2. `PlanJob` megtervezi az auditot",
        "3. `Bus::batch` párhuzamosan futtatja a Sec és SQL ágenseket",
        "4. `VerifyPrJob` összesít és Reverb-en értesíti a UI-t"
      ],
      "en": [
        "1. `Context::add('repo_id')` attaches trace metadata",
        "2. `PlanJob` scopes the audit plan",
        "3. `Bus::batch` fans out Sec & SQL agents concurrently",
        "4. `VerifyPrJob` synthesizes and broadcasts over Reverb"
      ],
      "zh": [
        "1. `Context::add()` 绑定全链路追踪上下文",
        "2. `PlanJob` 拆解审计计划",
        "3. `Bus::batch` 并行执行安全与 SQL 审计智能体",
        "4. `VerifyPrJob` 汇总验真并经 Reverb 推送界面"
      ]
    }
  },
  {
    "id": "bp-4-pro-local-pgvector-rag",
    "tag": "PRO · LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] 100% Helyi Laravel + pgvector + Tenant RLS RAG",
      "en": "[PRO] 100% Local Laravel + pgvector + Tenant Scope RAG",
      "zh": "[PRO] 100% 本地私有 Laravel + pgvector 多租户 RAG"
    },
    "summary": {
      "hu": "Helyi embedding, bérlő-izolált `TenantScope` + `pgvector` HNSW és `Cache::flexible()` stampede védelem.",
      "en": "Local embeddings, `TenantScope` + `pgvector` HNSW search, and `Cache::flexible()` SWR caching.",
      "zh": "本地嵌入、多租户全局作用域 + `pgvector` HNSW 检索与防击穿平滑缓存。"
    },
    "manifest": "{\n  \"require\": { \"php\": \"^8.4\", \"laravel/framework\": \"^12.0\", \"pgvector/pgvector\": \"^0.2\" }\n}",
    "code": "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse Illuminate\\Support\\Facades\\{Cache, Http};\n\nfinal readonly class PrivateRag {\n    public function answer(string $tenantId, string $q): array {\n        return Cache::flexible(\"rag:{$tenantId}:\" . hash('xxh128', $q), [60, 300], function () use ($tenantId, $q) {\n            $vec = Http::baseUrl(config('services.local_ai.url'))->timeout(10)\n                ->post('/embeddings', ['model' => 'bge-small', 'input' => $q])->throw()->json('data.0.embedding');\n            return KnowledgeChunk::query()->nearest($tenantId, $vec, 5)->get(['id', 'title', 'body'])->all();\n        });\n    }\n}",
    "agentsMd": "# AGENTS.md — Private RAG\n- Always pass explicit columns to `get(['id', 'title', 'body'])` to avoid hydrating huge vector columns.\n- Enforce `tenant_id` in both Eloquent Global Scope and Postgres RLS.\n- Bind `TenantContext` via `$app->scoped()` for Octane safety.",
    "flow": {
      "hu": [
        "1. `Cache::flexible` SWR ellenőrzi a gyorsítótárat",
        "2. Helyi `/embeddings` kiszámítja a vektort (0 felhő-kiáramlás)",
        "3. `pgvector` HNSW visszaadja a bérlői Top-5-öt",
        "4. Explicit oszloplista minimális RAM-mal adja vissza a forrásokat"
      ],
      "en": [
        "1. `Cache::flexible` checks SWR cache first",
        "2. Local `/embeddings` computes vector (0 cloud egress)",
        "3. `pgvector` HNSW fetches tenant-scoped Top-5",
        "4. Explicit column projection returns lean citations"
      ],
      "zh": [
        "1. `Cache::flexible` 优先检查平滑缓存",
        "2. 本地嵌入端点零出流计算向量",
        "3. `pgvector` HNSW 召回多租户隔离 Top-5",
        "4. 显式列投影极低内存返回可溯源引文"
      ]
    }
  },
  {
    "id": "bp-5-pro-repo-auditor",
    "tag": "PRO · REPO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm PHP 8.4 & Laravel Repo Auditor",
      "en": "[PRO] Autonomous PHP 8.4 & Laravel Repo Auditor",
      "zh": "[PRO] 自主 PHP 8.4 & Laravel 仓库审计器"
    },
    "summary": {
      "hu": "`PhpToken::tokenize()` + `composer audit` + Pest Arch + PHPStan Level 8 önjavító ellenőrző lánc.",
      "en": "`PhpToken::tokenize()` + `composer audit` + Pest Arch tests + PHPStan Level 8 self-healing verifier.",
      "zh": "原生 `PhpToken::tokenize()`、`composer audit`、Pest 架构测试与 PHPStan 8 级自修复闭环。"
    },
    "manifest": "{\n  \"scripts\": {\n    \"audit-all\": [\n      \"@php artisan test --compact\",\n      \"./vendor/bin/phpstan analyse --level=8\",\n      \"composer audit\"\n    ]\n  }\n}",
    "code": "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Services;\n\nuse Illuminate\\Support\\Facades\\Process;\nuse PhpToken;\n\nfinal readonly class RepoAuditor {\n    public function auditFile(string $path): array {\n        $banned = ['eval', 'shell_exec', 'dd', 'env'];\n        $hits = [];\n        foreach (PhpToken::tokenize((string) file_get_contents($path)) as $tok) {\n            if ($tok->is(T_STRING) && in_array($tok->text, $banned, true)) {\n                $hits[] = ['file' => $path, 'line' => $tok->line, 'symbol' => $tok->text];\n            }\n        }\n        return $hits;\n    }\n    public function verify(string $dir): bool {\n        return Process::path($dir)->timeout(60)->run(['./vendor/bin/phpstan', 'analyse'])->successful()\n            && Process::path($dir)->timeout(60)->run(['php', 'artisan', 'test'])->successful();\n    }\n}",
    "agentsMd": "# AGENTS.md — Autonomous Repo Auditor\n- Scan with `PhpToken::tokenize()` and enforce Pest `arch()` tests.\n- Reject out-of-config `env()`, `shell_exec()`, `eval()`, and unescaped `{!! !!}`.\n- Gate every PR on `php artisan test && ./vendor/bin/phpstan`.",
    "flow": {
      "hu": [
        "1. `PhpToken::tokenize()` statikus biztonsági szkennelés",
        "2. `composer audit` ellenőrzi a csomag CVE-ket",
        "3. Önjavító ágens kijavítja a talált hibákat",
        "4. `php artisan test && ./vendor/bin/phpstan` hitelesíti a PR-t"
      ],
      "en": [
        "1. `PhpToken::tokenize()` static security scan across `app/`",
        "2. `composer audit` checks dependency CVEs",
        "3. Self-healing agent patches findings cleanly",
        "4. `php artisan test && ./vendor/bin/phpstan` clears merge"
      ],
      "zh": [
        "1. `PhpToken::tokenize()` 静态安全扫描全量源码",
        "2. `composer audit` 排查依赖 CVE 漏洞",
        "3. 自修复智能体自动重构隐患代码",
        "4. `php artisan test && ./vendor/bin/phpstan` 全绿放行合并"
      ]
    }
  }
];
