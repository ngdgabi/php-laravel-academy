window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "28-pest-http-fake",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Determinisztikus LLM tesztelés `Http::fake()`-kel",
      "en": "Deterministic LLM Testing with `Http::fake()`",
      "zh": "用 `Http::fake()` 实现零费用确定性大模型测试"
    },
    "summary": {
      "hu": "Tiltsd le a valódi kimenő hálózati forgalmat tesztben `Http::preventStrayRequests()`-tel és szimulálj LLM válaszokat!",
      "en": "Block accidental live API calls via `Http::preventStrayRequests()` and assert exact LLM tool requests.",
      "zh": "用 `Http::preventStrayRequests()` 拦截测试中的意外外网请求，并精确断言大模型调用。"
    },
    "agenticNote": {
      "hu": "A `Http::preventStrayRequests()` garantálja, hogy a CI pipeline sosem éget el véletlenül OpenAI/Anthropic krediteket!",
      "en": "`Http::preventStrayRequests()` guarantees CI never accidentally burns live LLM API credits!",
      "zh": "`Http::preventStrayRequests()` 确保 CI 永不误耗真实大模型 API 费用！"
    },
    "code": "Http::preventStrayRequests();\nHttp::fake([\n    'api.openai.com/*' => Http::response(['choices' => [['message' => ['content' => 'Park (-2°C)']]]], 200),\n]);\n\n$reply = app(OpenAiClient::class)->complete('Warmest?');\nexpect($reply)->toBe('Park (-2°C)');",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "guard",
            "v": "0 real network calls allowed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a kód bármilyen nem fake-elt URL-t hívna meg, a teszt azonnal hibával megáll!",
          "en": "Any unmocked outbound URL fails the test immediately.",
          "zh": "任何未被伪造的真实外网请求都会立刻让测试失败。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "speed",
            "v": "12 ms offline Pest run"
          }
        ],
        "out": [
          "PASS (0.01s, $0.00 API spend)"
        ],
        "explain": {
          "hu": "Százával futtathatsz ágens-forgatókönyveket (429 rate limit, hibás JSON, timeout) 1 másodperc alatt!",
          "en": "Test 429 rate limits, malformed JSON, and timeouts across 100 scenarios in under a second!",
          "zh": "一秒内测遍 429 限流、畸形 JSON 与超时等上百个智能体异常场景！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `Http::preventStrayRequests()` egy Laravel tesztben?",
        "en": "What does `Http::preventStrayRequests()` enforce in a Laravel test?",
        "zh": "Laravel 测试中 `Http::preventStrayRequests()` 强制什么规则？"
      },
      "opts": [
        {
          "hu": "Kivételt dob, ha a kód bármilyen nem fake-elt valós külső HTTP címet próbál hívni",
          "en": "Throws immediately if any outbound HTTP call is not explicitly faked",
          "zh": "一旦代码尝试请求未显式 fake 的真实外网地址立即抛异常"
        },
        {
          "hu": "Letiltja a routereket",
          "en": "Disables routes",
          "zh": "禁用路由"
        },
        {
          "hu": "Törli a sütiket",
          "en": "Clears cookies",
          "zh": "清除 Cookie"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tedd be a `TestCase::setUp()`-ba minden AI/API projektben!",
        "en": "Enable it inside `TestCase::setUp()` in every AI-integrated Laravel app.",
        "zh": "建议在所有集成 AI 的 Laravel 项目 `TestCase::setUp()` 中全局开启。"
      }
    }
  },
  {
    "id": "29-migrations-indexes-pg",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel Migrációk, Részleges Indexek és Idempotens Seedek",
      "en": "Laravel Migrations, Indexes & Idempotent Seeders",
      "zh": "Laravel 迁移、索引优化与幂等 Seeder"
    },
    "summary": {
      "hu": "Tervezz típusos migrációkat összetett indexekkel és `updateOrCreate` idempotens adatokkal.",
      "en": "Design PostgreSQL-friendly Laravel migrations with composite indexes and idempotent seeders.",
      "zh": "编写面向 PostgreSQL 的复合索引迁移与幂等数据填充脚本。"
    },
    "agenticNote": {
      "hu": "A `nullable()` oszlop (`$table->integer('temp_c')->nullable()`) az adatbázisban is tükrözi a `null` vs `0°C` modellt.",
      "en": "Declaring `$table->integer('temp_c')->nullable()` preserves the exact `null` vs `0°C` contract in SQL.",
      "zh": "`$table->integer('temp_c')->nullable()` 在数据库层忠实延续 `null` 与 `0°C` 语义契约。"
    },
    "code": "Schema::create('weather_readings', function (Blueprint $table) {\n    $table->id();\n    $table->foreignId('station_id')->constrained()->cascadeOnDelete();\n    $table->integer('temp_c')->nullable();\n    $table->timestampTz('recorded_at');\n    $table->index(['station_id', 'recorded_at']);\n});",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "column",
            "v": "temp_c INT NULL"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `integer('temp_c')->nullable()` engedi az offline `NULL`-t, miközben a `0` valós 0°C marad.",
          "en": "`nullable()` cleanly stores offline sensors as SQL `NULL` without faking `0`.",
          "zh": "`nullable()` 诚实将离线存为 SQL `NULL`，绝不伪造 `0`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "index",
            "v": "(station_id, recorded_at)"
          }
        ],
        "out": [
          "Migrated: create_weather_readings_table (12ms)"
        ],
        "explain": {
          "hu": "Az összetett index villámgyorssá teszi az állomásonkénti legfrissebb mérés lekérését.",
          "en": "The composite index accelerates latest-reading-per-station lookups immediately.",
          "zh": "复合索引让按站点查最新读数极速命中。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `timestampTz()`-t választani `timestamp()` helyett PostgreSQL-ben?",
        "en": "Why prefer `timestampTz()` over `timestamp()` in PostgreSQL migrations?",
        "zh": "面向 PostgreSQL 迁移时为何首选 `timestampTz()` 而非 `timestamp()`？"
      },
      "opts": [
        {
          "hu": "Időzónával (`TIMESTAMPTZ`) tárolja az UTC pillanatot nyári időszámítási hibák nélkül",
          "en": "Creates `TIMESTAMPTZ`, avoiding DST and server-timezone ambiguity",
          "zh": "生成 `TIMESTAMPTZ`，避免夏令时与服务器时区歧义"
        },
        {
          "hu": "Csak szöveget tárol",
          "en": "Stores text only",
          "zh": "仅存文本"
        },
        {
          "hu": "Kihagyja a másodperceket",
          "en": "Drops seconds",
          "zh": "省略秒数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `TIMESTAMPTZ` az egységes PostgreSQL best practice globális alkalmazásoknál.",
        "en": "`TIMESTAMPTZ` is universal PostgreSQL best practice for global timestamps.",
        "zh": "`TIMESTAMPTZ` 是全球化应用的通用 PostgreSQL 最佳实践。"
      }
    }
  },
  {
    "id": "30-events-listeners-audit",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Eseményvezérelt architektúra: Events, Listeners & Audit",
      "en": "Event-Driven Architecture: Typed Events & Queued Listeners",
      "zh": "事件驱动架构：强类型事件与异步审计监听"
    },
    "summary": {
      "hu": "Válaszd le a fő üzleti folyamatot az audit-naplózásról és értesítésekről `ShouldQueue` listenerekkel.",
      "en": "Decouple core tool execution from audit logging and Slack/email alerts using queued listeners.",
      "zh": "用异步队列 Listener 将核心工具执行与审计落库、告警通知优雅解耦。"
    },
    "agenticNote": {
      "hu": "Minden ágens-eszköz hívás egy `AgentToolExecuted` eseményt bocsát ki — a figyelők aszinkron rögzítik a költséget és anomáliákat.",
      "en": "Every tool invocation dispatches `AgentToolExecuted`, letting async listeners log costs and spot anomalies.",
      "zh": "每次工具调用派发 `AgentToolExecuted` 事件，异步监听器记录成本并检测异常。"
    },
    "code": "final readonly class AgentToolExecuted {\n    use Dispatchable;\n    public function __construct(\n        public string $tool,\n        public int $durationMs,\n        public bool $succeeded,\n    ) {}\n}\n\nAgentToolExecuted::dispatch('weather_report', 14, true);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "event",
            "v": "immutable readonly DTO"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `readonly` esemény biztosítja, hogy egyetlen listener sem módosíthatja más listenerek adatait.",
          "en": "A `readonly` event guarantees no listener can mutate payload fields seen by siblings.",
          "zh": "`readonly` 事件确保各监听器拿到的载荷绝对一致不可篡改。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "dispatched",
            "v": "weather_report (14ms)"
          }
        ],
        "out": [
          "Event AgentToolExecuted -> AuditListener queued"
        ],
        "explain": {
          "hu": "Könnyen bővíthető: új figyelő (pl. Slack riasztás) hozzáadása nem módosítja az ágens magját!",
          "en": "Adding a new Slack or PagerDuty alert listener requires zero changes to core agent code.",
          "zh": "新增告警监听器无需改动任何核心智能体代码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan futtatható egy Laravel Event Listener automatikusan háttérsoron?",
        "en": "How do you make a Laravel Event Listener run automatically on a background queue?",
        "zh": "如何让 Laravel 事件监听器自动在后台队列异步执行？"
      },
      "opts": [
        {
          "hu": "Implementálja a `ShouldQueue` interfészt",
          "en": "Implement the `ShouldQueue` interface",
          "zh": "实现 `ShouldQueue` 接口"
        },
        {
          "hu": "`sleep(1)` hívással",
          "en": "Call `sleep(1)`",
          "zh": "调用 `sleep(1)`"
        },
        {
          "hu": "Nem lehetséges",
          "en": "Not possible",
          "zh": "无法实现"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `ShouldQueue` interfész 1 szóval aszinkronná és újrapróbálhatóvá teszi a listenert.",
        "en": "Adding `implements ShouldQueue` makes any listener async and retryable immediately.",
        "zh": "加上 `implements ShouldQueue` 一秒让监听器具备异步与失败重试能力。"
      }
    }
  },
  {
    "id": "31-reverb-websockets",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel Reverb: Elsőosztályú valós idejű WebSocketek",
      "en": "Laravel Reverb: First-Party Real-Time WebSockets",
      "zh": "Laravel Reverb：官方第一方实时 WebSocket 服务器"
    },
    "summary": {
      "hu": "Sugározz élő szenzor- és ágens-állapot változásokat privát WebSocket csatornákon saját PHP Reverb szerveren.",
      "en": "Broadcast live sensor and multi-agent status updates over private channels using first-party Laravel Reverb.",
      "zh": "通过官方原生 PHP Reverb 服务器在私有频道实时广播传感器与多智能体状态。"
    },
    "agenticNote": {
      "hu": "A privát csatorna (`PrivateChannel`) Laravel Policy-val ellenőrzi, ki hallgathatja egy adott ágens futását!",
      "en": "`PrivateChannel` enforces Laravel authorization so tenants can only subscribe to their own agent runs!",
      "zh": "`PrivateChannel` 结合授权回调确保租户仅能订阅自己名下的智能体进度！"
    },
    "code": "final class ReadingUpdated implements ShouldBroadcast {\n    public function __construct(public string $station, public ?int $tempC) {}\n    public function broadcastOn(): array {\n        return [new PrivateChannel('weather.live')];\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "server",
            "v": "Laravel Reverb (native PHP WS)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Laravel Reverb nem igényel külső fizetős Pusher szolgáltatást — közvetlenül PHP-ben fut.",
          "en": "Laravel Reverb eliminates third-party WebSocket SaaS fees while scaling natively.",
          "zh": "Laravel Reverb 免去第三方 WebSocket 服务费，原生高性能扩展。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "auth",
            "v": "PrivateChannel('weather.live')"
          }
        ],
        "out": [
          "Broadcasted ReadingUpdated -> 142 subscribed clients"
        ],
        "explain": {
          "hu": "A `routes/channels.php` jogosultság-ellenőrzése védi a csatornát jogosulatlan lehallgatástól.",
          "en": "`routes/channels.php` authorizes every subscriber before joining the WebSocket channel.",
          "zh": "`routes/channels.php` 在加入频道前严格核验每个订阅者权限。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a `Channel` és a `PrivateChannel` között Laravel Broadcastingban?",
        "en": "What is the difference between `Channel` and `PrivateChannel` in Laravel Broadcasting?",
        "zh": "Laravel 广播中 `Channel` 与 `PrivateChannel` 有何区别？"
      },
      "opts": [
        {
          "hu": "A `PrivateChannel` megköveteli a felhasználó hitelesítését és a `routes/channels.php` engedélyezését",
          "en": "`PrivateChannel` requires authentication and authorization via `routes/channels.php`",
          "zh": "`PrivateChannel` 强制用户认证并通过 `routes/channels.php` 授权检查"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "A `PrivateChannel` csak CLI-n működik",
          "en": "CLI only",
          "zh": "仅限 CLI"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ágens-naplókhoz és üzleti telemetriához mindig `PrivateChannel`-t használj!",
        "en": "Always use `PrivateChannel` for tenant-scoped agent traces and telemetry.",
        "zh": "租户级智能体轨迹与业务遥测务必使用 `PrivateChannel`。"
      }
    }
  },
  {
    "id": "32-artisan-mcp-commands",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Artisan CLI parancsok és Interaktív Laravel Prompts",
      "en": "Artisan CLI Commands & Interactive Stdio Loops",
      "zh": "Artisan CLI 命令与标准输入输出 MCP 入口"
    },
    "summary": {
      "hu": "Készíts `php artisan mcp:serve` parancsot, amely az egész Laravel alkalmazás DI konténerét és Eloquent rétegét elérhetővé teszi MCP-n!",
      "en": "Build a `php artisan mcp:serve` command exposing Laravel's DI container and Eloquent models cleanly over stdio.",
      "zh": "编写 `php artisan mcp:serve` 命令，将 Laravel 容器与 Eloquent 能力安全暴露为 MCP 服务。"
    },
    "agenticNote": {
      "hu": "Az Artisan parancsban a `STDERR`-re naplózz és csak tiszta JSON-RPC sorokat írj a `STDOUT`-ra!",
      "en": "Inside an Artisan MCP command, write diagnostics strictly to `STDERR` so `STDOUT` stays pure JSON-RPC!",
      "zh": "Artisan MCP 命令中所有诊断日志一律写往 `STDERR`，确保 `STDOUT` 纯净传输 JSON-RPC！"
    },
    "code": "final class McpServeCommand extends Command {\n    protected $signature = 'mcp:serve';\n    public function handle(McpAgent $agent): int {\n        while (($line = fgets(STDIN)) !== false) {\n            fwrite(STDOUT, json_encode($agent->dispatch($line), JSON_THROW_ON_ERROR) . \"\\n\");\n            fflush(STDOUT);\n        }\n        return self::SUCCESS;\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "di",
            "v": "McpAgent auto-injected"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Laravel automatikusan beinjektálja az `McpAgent` szolgáltatást a teljes Eloquent és Cache környezettel.",
          "en": "Laravel injects `McpAgent` with full Eloquent, Cache, and Queue access automatically.",
          "zh": "Laravel 自动注入 `McpAgent`，无缝共享完整 Eloquent、缓存与队列能力。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "flush",
            "v": "fflush(STDOUT) per frame"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{...}}"
        ],
        "explain": {
          "hu": "Az `fflush(STDOUT)` biztosítja, hogy a válasz azonnal eljusson az MCP hosthoz.",
          "en": "`fflush(STDOUT)` guarantees immediate delivery of every JSON-RPC response.",
          "zh": "`fflush(STDOUT)` 确保每条 JSON-RPC 响应即时送达宿主。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `fflush(STDOUT)` és `STDERR` naplózás egy `php artisan mcp:serve` parancsban?",
        "en": "Why are `fflush(STDOUT)` and `STDERR` logging essential in `php artisan mcp:serve`?",
        "zh": "为什么 `php artisan mcp:serve` 必须 `fflush(STDOUT)` 且日志走 `STDERR`？"
      },
      "opts": [
        {
          "hu": "A `STDOUT` kizárólag JSON-RPC kereteké; a `fflush` megelőzi a puffer-deadlockot",
          "en": "`STDOUT` is strictly for JSON-RPC frames and `fflush` prevents buffered hangs",
          "zh": "`STDOUT` 专供 JSON-RPC 帧传输，`fflush` 防止缓冲挂起"
        },
        {
          "hu": "Hogy színes legyen a szöveg",
          "en": "For ANSI colors",
          "zh": "为了彩色输出"
        },
        {
          "hu": "Nem szükséges",
          "en": "Optional",
          "zh": "可选"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egyetlen véletlen `$this->info('Booting...')` a `STDOUT`-on eltörné az MCP klienst — mindig `STDERR`-t használj!",
        "en": "Even one stray `$this->info()` on STDOUT breaks MCP hosts — log to STDERR only.",
        "zh": "哪怕一行误打到 STDOUT 的 `$this->info()` 都会破坏 MCP 解析，日志务必走 STDERR。"
      }
    }
  },
  {
    "id": "33-security-sql-xss-csrf",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel Biztonság: Paraméterezett SQL, Blade XSS és HMAC",
      "en": "Laravel Security: Parameterized SQL, Blade Escaping & HMAC",
      "zh": "Laravel 安全防线：参数化查询、Blade 防 XSS 与 HMAC"
    },
    "summary": {
      "hu": "Védd alkalmazásodat SQL-injekció (`whereRaw` bindings), XSS (`{{ }}` vs `{!! !!}`) és webhook-hamisítás (`hash_equals`) ellen.",
      "en": "Block SQL injection with bound parameters, XSS with Blade `{{ }}`, and webhook spoofing with `hash_equals`.",
      "zh": "用参数绑定防 SQL 注入、Blade `{{ }}` 防 XSS 与 `hash_equals` 防 Webhook 伪造。"
    },
    "agenticNote": {
      "hu": "Az AI-által generált Markdown választ SOHA ne írd ki nyers `{!! $llmHtml !!}` formában — szűrd HTMLPurifierrel vagy escapeld `{{ }}`-szel!",
      "en": "NEVER render raw LLM output with `{!! $llmHtml !!}` — sanitize strictly or escape via `{{ }}`!",
      "zh": "绝不要用 `{!! $llmHtml !!}` 裸输出大模型内容，务必严格清洗或用 `{{ }}` 转义！"
    },
    "code": "// Safe parameterized query + constant-time HMAC check:\n$rows = DB::select('SELECT name, temp_c FROM stations WHERE region = ? AND temp_c IS NOT NULL', [$region]);\n$valid = hash_equals(hash_hmac('sha256', $payload, config('services.webhook.secret')), $sig);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sql_safe",
            "v": "PDO parameter binding (?)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `?` paraméterezett kötés teljesen elválasztja a SQL parancsot az adattól.",
          "en": "Bound `?` parameters separate SQL syntax from untrusted values completely.",
          "zh": "参数占位符 `?` 彻底隔离 SQL 语法与外部数据。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "hmac",
            "v": "hash_equals (constant-time)"
          }
        ],
        "out": [
          "Signature verified (timing-safe)"
        ],
        "explain": {
          "hu": "A `hash_equals()` konstans idejű összehasonlítása véd az időzítéses támadások ellen.",
          "en": "`hash_equals()` verifies webhook signatures in constant time.",
          "zh": "`hash_equals()` 恒定时间验签，杜绝时序攻击。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `{!! $agentOutput !!}` használata egy Laravel Blade sablonban?",
        "en": "Why is `{!! $agentOutput !!}` dangerous in a Laravel Blade template?",
        "zh": "在 Laravel Blade 模板中使用 `{!! $agentOutput !!}` 为何极其危险？"
      },
      "opts": [
        {
          "hu": "Escapelés nélkül kiírja a HTML/JavaScript kódot, Stored XSS sebezhetőséget nyitva",
          "en": "Outputs unescaped HTML/JS directly, enabling XSS attacks via prompt injection",
          "zh": "不经转义直接输出 HTML/JS，提示词注入即可引发 XSS 攻击"
        },
        {
          "hu": "Túl lassú",
          "en": "Too slow",
          "zh": "太慢"
        },
        {
          "hu": "Nem jelenít meg szöveget",
          "en": "Renders nothing",
          "zh": "不显示任何内容"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapértelmezetten mindig `{{ $agentOutput }}`-ot használj, Markdownhoz pedig szigorú allowlist sanitizert!",
        "en": "Always default to `{{ }}` and sanitize Markdown HTML with an allowlist purifier.",
        "zh": "默认一律使用 `{{ }}`，渲染 Markdown 时务必加严格白名单清洗器。"
      }
    }
  },
  {
    "id": "34-octane-frankenphp",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel Octane & FrankenPHP: Állapot-szivárgás nélküli sebesség",
      "en": "Laravel Octane & FrankenPHP: Stateless Speed Without Leaks",
      "zh": "Laravel Octane 与 FrankenPHP：高吞吐常驻内存防状态泄漏"
    },
    "summary": {
      "hu": "Gyorsítsd 5x–10x a Laravel alkalmazásodat Octane/FrankenPHP-val úgy, hogy elkerülöd a statikus állapot-szivárgást kérések között!",
      "en": "Accelerate Laravel 5–10x with Octane/FrankenPHP while avoiding cross-request static state leaks.",
      "zh": "用 Octane/FrankenPHP 获得 5–10 倍吞吐，并严防常驻内存跨请求状态污染。"
    },
    "agenticNote": {
      "hu": "Octane alatt SOHA ne tárolj felhasználói `tenant_id`-t `static` mezőben — mindig `scoped()` kötést használj, amely kérés végén ürül!",
      "en": "Under Octane, NEVER store `tenant_id` in `static` properties — bind request state via `$app->scoped()`!",
      "zh": "Octane 模式下严禁把 `tenant_id` 存进 `static` 属性，一律用 `$app->scoped()` 随请求清理！"
    },
    "code": "// Safe under Octane / FrankenPHP — fresh instance per request:\n$this->app->scoped(TenantContext::class, fn () => new TenantContext());\n\n// NEVER do: $this->app->singleton(TenantContext::class, ...) with mutable user state!",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "binding",
            "v": "$app->scoped() resets every request"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `singleton()` megmaradna a következő felhasználó kérésénél is Octane-ban; a `scoped()` minden kérés után automatikusan kiürül!",
          "en": "A mutable `singleton()` leaks across requests in Octane; `scoped()` flushes cleanly after every request!",
          "zh": "可变 `singleton()` 会在 Octane 中跨请求串租户；`scoped()` 每请求结束自动重置！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "throughput",
            "v": "2,800 req/s (0 state leaks)"
          }
        ],
        "out": [
          "Octane worker ready — scoped bindings verified"
        ],
        "explain": {
          "hu": "Így megkapod a memóriában tartott boot sebességét 100%-os bérlői izolációval.",
          "en": "Enjoy warm-boot speed with 100% tenant isolation.",
          "zh": "兼得常驻预热极限速度与 100% 租户隔离安全。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik konténer-kötést válaszd kérés-specifikus állapothoz (pl. `TenantContext`) Laravel Octane alatt?",
        "en": "Which container binding should you use for per-request state like `TenantContext` under Laravel Octane?",
        "zh": "在 Laravel Octane 下保存请求级上下文（如 `TenantContext`）应选用哪种绑定？"
      },
      "opts": [
        {
          "hu": "`$this->app->scoped(...)`",
          "en": "`$this->app->scoped(...)`",
          "zh": "`$this->app->scoped(...)`"
        },
        {
          "hu": "`static $tenant`",
          "en": "`static $tenant`",
          "zh": "`static $tenant`"
        },
        {
          "hu": "`$_GLOBAL['tenant']`",
          "en": "`$_GLOBAL['tenant']`",
          "zh": "`$_GLOBAL['tenant']`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Octane automatikusan kiüríti a `scoped()` példányokat minden HTTP kérés vagy Queue job végén.",
        "en": "Octane automatically flushes `scoped()` instances at the end of every request or job.",
        "zh": "Octane 会在每个请求或队列任务结束时自动清空 `scoped()` 实例。"
      }
    }
  },
  {
    "id": "35-structured-logging-context",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel `Context::add()` és korrelációs naplózás",
      "en": "Laravel `Context::add()` & Distributed Trace Correlation",
      "zh": "Laravel `Context::add()` 全链路追踪上下文"
    },
    "summary": {
      "hu": "Csatolj automatikusan `trace_id` és `agent_run_id` mezőket minden loghoz és háttér-jobhoz `Context::add()` segítségével!",
      "en": "Automatically attach `trace_id` and `agent_run_id` to every log line and dispatched queue job using `Context::add()`.",
      "zh": "用 `Context::add()` 自动为全部日志和异步队列任务注入 `trace_id` 与 `agent_run_id`。"
    },
    "agenticNote": {
      "hu": "A Laravel `Context` automatikusan átviszi a `trace_id`-t a sorba tett Queue jobokba is — teljes end-to-end ágens-nyomkövetés 1 sorral!",
      "en": "Laravel `Context` automatically propagates `trace_id` across queued jobs — end-to-end agent tracing in one line!",
      "zh": "Laravel `Context` 自动跨队列透传追踪 ID，一行代码实现端到端智能体链路追踪！"
    },
    "code": "Context::add('trace_id', (string) Str::uuid());\nContext::add('agent_role', 'weather_auditor');\nLog::info('Evaluating sensor readings', ['count' => 3]);\nRunRepoAudit::dispatch('repo-42'); // inherits trace_id automatically!",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "context",
            "v": "trace_id + agent_role attached"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden `Log::info/error` hívás automatikusan tartalmazza a kontextust manuális átadás nélkül.",
          "en": "Every `Log` call automatically includes active Context fields with zero manual passing.",
          "zh": "后续所有 `Log` 调用自动附带上下文元数据，无需手动层层传递。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "propagation",
            "v": "serialized into Queue payload"
          }
        ],
        "out": [
          "[INFO] Evaluating sensor readings {\"count\":3,\"trace_id\":\"...\"} "
        ],
        "explain": {
          "hu": "A háttérben futó worker pontosan ugyanazzal a `trace_id`-val naplóz!",
          "en": "Background queue workers automatically restore the exact same `trace_id`!",
          "zh": "后台队列工作进程自动还原完全一致的 `trace_id`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `Context::add('trace_id', ...)` értékével, amikor egy Queue Job-ot elindítasz?",
        "en": "What happens to `Context::add('trace_id', ...)` when you dispatch a queued job?",
        "zh": "派发异步队列任务时，`Context::add('trace_id', ...)` 的值会怎样？"
      },
      "opts": [
        {
          "hu": "A Laravel automatikusan szerializálja a jobba és visszaállítja a workerben",
          "en": "Laravel automatically serializes it into the job payload and restores it in the worker",
          "zh": "Laravel 自动序列化进任务载荷并在工作进程中完整还原"
        },
        {
          "hu": "Elvész",
          "en": "It is lost",
          "zh": "会丢失"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws an exception",
          "zh": "抛异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Érzékeny adatokhoz pedig `Context::addHidden()` használható, ami nem jelenik meg a logokban!",
        "en": "Use `Context::addHidden()` for sensitive metadata that should propagate without hitting logs.",
        "zh": "敏感元数据还可用 `Context::addHidden()` 透传而不落入明文日志。"
      }
    }
  },
  {
    "id": "36-health-checks-deploy",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Zero-Downtime Deploy, `optimize` és Health Check (`/up`)",
      "en": "Production Hardening: `artisan optimize` & `/up` Health Checks",
      "zh": "生产加固：`artisan optimize` 缓存与 `/up` 健康探针"
    },
    "summary": {
      "hu": "Gyorsítsd be az éles Laravel 12 indulást konfiguráció- és route-cache-sel, valamint DB/Queue egészség-ellenőrzéssel.",
      "en": "Harden Laravel 12 deploys with `php artisan optimize`, `/up` readiness probes, and graceful queue restarts.",
      "zh": "用 `php artisan optimize`、`/up` 就绪探针与优雅队列重启打造零停机生产发布。"
    },
    "agenticNote": {
      "hu": "Soha ne hívj `env()`-t üzleti kódban (csak `config/*.php`-ban!), különben a `config:cache` után minden `env()` `null`-t ad!",
      "en": "NEVER call `env()` outside `config/*.php` — after `config:cache`, `env()` returns `null` everywhere!",
      "zh": "严禁在 `config/*.php` 之外调用 `env()`，开启配置缓存后 `env()` 会全部返回 `null`！"
    },
    "code": "// Correct: read via config() so php artisan optimize works reliably:\n$apiKey = config('services.openai.key');\n\n// Deploy command:\n// php artisan optimize && php artisan migrate --force && php artisan queue:restart",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "config",
            "v": "cached & fast (0 .env disk reads)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `config('services.openai.key')` mind fejlesztésben, mind `config:cache` után megbízhatóan működik.",
          "en": "`config(...)` works identically in dev and under production `config:cache`.",
          "zh": "`config(...)` 在开发环境与生产配置缓存下行为完全一致。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "deploy",
            "v": "queue:restart drains gracefully"
          }
        ],
        "out": [
          "Config, routes, views cached · Workers gracefully restarted"
        ],
        "explain": {
          "hu": "A `queue:restart` jelzi a workereknek, hogy az aktuális ágens-job befejezése után tisztán induljanak újra az új kóddal.",
          "en": "`queue:restart` lets active agent jobs finish before workers reload fresh code.",
          "zh": "`queue:restart` 等当前任务跑完后再平滑重载新代码。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik `env('OPENAI_API_KEY')` hívással egy Service osztályban `php artisan config:cache` futtatása után?",
        "en": "What does `env('OPENAI_API_KEY')` return inside a Service class after running `php artisan config:cache`?",
        "zh": "运行 `php artisan config:cache` 后，在服务类里直接调用 `env('OPENAI_API_KEY')` 会返回什么？"
      },
      "opts": [
        {
          "hu": "`null` (mivel a `.env` fájl már nem töltődik be — mindig `config()`-ot használj!)",
          "en": "`null` (because `.env` is no longer loaded — always read via `config()`!)",
          "zh": "`null`（因为 `.env` 不再加载，必须始终通过 `config()` 读取！）"
        },
        {
          "hu": "A titkos kulcsot",
          "en": "The API key",
          "zh": "返回密钥"
        },
        {
          "hu": "Fordítási hibát",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a #1 Laravel produkciós csapda — a Repo Auditor ágensnek ezt is ellenőriznie kell!",
        "en": "This is the #1 Laravel production gotcha — great rule for your Repo Auditor!",
        "zh": "这是 Laravel 生产上线头号坑，极适合纳入仓库审计规则！"
      }
    }
  },
  {
    "id": "37-laravel-llm-http-client",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM integráció Laravel `Http` klienssel és retry-jal",
      "en": "Resilient LLM Calls with Laravel `Http::retry()`",
      "zh": "使用 Laravel `Http::retry()` 实现高可靠大模型调用"
    },
    "summary": {
      "hu": "Hívj OpenAI, Gemini vagy helyi LM Studio végpontokat típusos `Http::withToken()->retry()` csővezetékkel.",
      "en": "Call OpenAI, Gemini, or local LM Studio cleanly with `Http::withToken()`, timeouts, and transient retries.",
      "zh": "用 `Http::withToken()`、超时与瞬态重试优雅对接云端或本地 LM Studio 模型。"
    },
    "agenticNote": {
      "hu": "A `retry(3, 250, fn($e, $req) => ...)` csak `429` vagy `5xx` hibánál próbál újra, `400`-nál azonnal megáll!",
      "en": "Conditional `retry()` retries only `429`/`5xx` transient errors while failing fast on `400` bad requests.",
      "zh": "条件重试仅对 `429`/`5xx` 瞬态故障退避重试，遇到 `400` 立即快速失败。"
    },
    "code": "$resp = Http::baseUrl(config('services.llm.url'))\n    ->withToken(config('services.llm.key'))\n    ->timeout(15)\n    ->retry(3, 300, fn ($e) => $e instanceof ConnectionException || ($e->response?->status() >= 429))\n    ->post('/chat/completions', ['model' => 'gpt-4o-mini', 'temperature' => 0, 'messages' => $msgs])\n    ->throw();\n$text = $resp->json('choices.0.message.content');",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "retry",
            "v": "3x on network / 429 / 5xx"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az intelligens retry védi az ágenst az átmeneti API hibáktól.",
          "en": "Selective retries shield agent workflows from transient provider hiccups.",
          "zh": "选择性重试保护智能体流水线抵御上游临时波动。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "throw",
            "v": "->throw() converts 4xx/5xx to exception"
          }
        ],
        "out": [
          "Park is warmest at -2°C."
        ],
        "explain": {
          "hu": "A `->throw()` garantálja, hogy sikertelen HTTP kódnál ne olvassunk `null`-t a válaszból.",
          "en": "`->throw()` ensures failed HTTP responses never silently parse as `null`.",
          "zh": "`->throw()` 确保失败 HTTP 状态码绝不被静默当作 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `->throw()`-t láncolni a Laravel `Http::post(...)` végére?",
        "en": "Why chain `->throw()` onto Laravel `Http::post(...)` calls?",
        "zh": "为什么要在 Laravel `Http::post(...)` 末尾链式调用 `->throw()`？"
      },
      "opts": [
        {
          "hu": "4xx/5xx válasznál azonnal `RequestException`-t dob, megelőzve a csendes `null` hibát",
          "en": "Throws `RequestException` on 4xx/5xx instead of letting broken responses slip through silently",
          "zh": "4xx/5xx 时立即抛出 `RequestException`，防止静默吞错"
        },
        {
          "hu": "JSON-t dekódol",
          "en": "Decodes JSON",
          "zh": "解码 JSON"
        },
        {
          "hu": "Kikapcsolja a retry-t",
          "en": "Disables retry",
          "zh": "关闭重试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `->throw()` + `retry()` tiszta, determinisztikus hibakezelést ad minden LLM hívásnál.",
        "en": "`retry()` plus `throw()` gives clean, deterministic error boundaries for LLM APIs.",
        "zh": "`retry()` 加 `throw()` 为大模型调用构筑清晰可靠的错误边界。"
      }
    }
  },
  {
    "id": "38-structured-output-validator",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált LLM kimenetek validálása `Validator::make()`-kel",
      "en": "Validating Structured LLM Outputs with Laravel `Validator`",
      "zh": "用 Laravel `Validator` 校验大模型结构化输出"
    },
    "summary": {
      "hu": "Használd a Laravel beépített validátorát, hogy az LLM JSON-ját garantáltan érvényes `readonly` DTO-vá alakítsd!",
      "en": "Turn untrusted LLM JSON into strictly validated `readonly` DTOs using Laravel's built-in `Validator`.",
      "zh": "借助 Laravel 内置验证器将不可信大模型 JSON 转为严格校验的 `readonly` DTO。"
    },
    "agenticNote": {
      "hu": "Ha a validátor elbukik, a `$v->errors()->toJson()` pontos javítási instrukciót ad az ágens következő önjavító körének!",
      "en": "When validation fails, `$v->errors()->toJson()` feeds exact repair instructions into the agent retry turn!",
      "zh": "校验失败时 `$v->errors()->toJson()` 直接作为纠错指令回传智能体自修！"
    },
    "code": "$data = json_decode($llmJson, true, 16, JSON_THROW_ON_ERROR);\n$v = Validator::make($data, [\n    'tool'    => ['required', 'in:weather_report,audit_repo'],\n    'station' => ['required', 'string', 'max:32'],\n    'temp_c'  => ['nullable', 'integer', 'between:-90,65'],\n]);\nif ($v->fails()) return ['retry_errors' => $v->errors()->all()];",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "allowlist",
            "v": "only weather_report | audit_repo"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `'in:...'` szabály megakadályozza, hogy az LLM nem létező vagy tiltott eszközt hívjon meg.",
          "en": "The `in:` allowlist stops an LLM from invoking hallucinated or unauthorized tools.",
          "zh": "`in:` 白名单规则彻底拦截幻觉工具名或越权调用。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "feedback",
            "v": "structured error list for self-repair"
          }
        ],
        "out": [
          "Validated DTO ready for execution"
        ],
        "explain": {
          "hu": "A `nullable` szabály itt is tiszteletben tartja az offline `null` és `0°C` különbségét.",
          "en": "`nullable` + `integer` preserves the exact distinction between offline `null` and `0°C`.",
          "zh": "`nullable` 与 `integer` 精确区分离线 `null` 和 `0°C`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan segíti a `$v->errors()->all()` az önjavító LLM ciklust?",
        "en": "How does `$v->errors()->all()` help a self-healing LLM agent loop?",
        "zh": "`$v->errors()->all()` 如何助力大模型自修复循环？"
      },
      "opts": [
        {
          "hu": "Pontos mezőszintű hibaüzeneteket ad vissza, amelyekből az LLM azonnal javítja a JSON-t",
          "en": "Feeds exact field-level diagnostics back so the LLM repairs its JSON output reliably",
          "zh": "回传精确字段级错误说明，引导大模型准确修正 JSON 输出"
        },
        {
          "hu": "Törli az adatbázist",
          "en": "Clears the DB",
          "zh": "清空数据库"
        },
        {
          "hu": "Növeli a temperature-t",
          "en": "Raises temperature",
          "zh": "调高温度参数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A strukturált validációs visszacsatolás 95%+ fölé emeli a JSON-séma megfelelést még kisebb helyi modelleknél is.",
        "en": "Structured validator feedback pushes schema compliance past 95% even on small local models.",
        "zh": "结构化校验反馈让小型本地模型的 JSON 契约达标率也能突破 95%。"
      }
    }
  },
  {
    "id": "39-pgvector-eloquent-rag",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "pgvector + Eloquent Scope: Bérlő-biztos szemantikus keresés",
      "en": "pgvector + Eloquent Scopes: Tenant-Safe Vector Search",
      "zh": "pgvector 与 Eloquent Scope：多租户向量检索"
    },
    "summary": {
      "hu": "Hívj PostgreSQL `pgvector` `<=>` koszinusz-keresést újrafelhasználható Eloquent `scopeNearest`-tel.",
      "en": "Wrap PostgreSQL `pgvector` `<=>` cosine search in a clean, tenant-scoped Eloquent scope.",
      "zh": "将 PostgreSQL `pgvector` 余弦检索封装进多租户隔离的 Eloquent Scope。"
    },
    "agenticNote": {
      "hu": "A `where('tenant_id', $tenantId)` és a paraméterezett `orderByRaw('embedding <=> ?::vector', [$vec])` biztonságos hibrid RAG-ot ad Laravelben!",
      "en": "Combining `where('tenant_id', ...)` with bound `orderByRaw('embedding <=> ?::vector', [$vec])` delivers tenant-safe RAG in Eloquent!",
      "zh": "租户过滤搭配参数化 `orderByRaw('embedding <=> ?::vector', [$vec])`，在 Laravel 中安全实现向量 RAG！"
    },
    "code": "public function scopeNearest(Builder $q, string $tenantId, array $embedding, int $limit = 5): Builder {\n    $vec = '[' . implode(',', array_map('floatval', $embedding)) . ']';\n    return $q->where('tenant_id', $tenantId)\n             ->orderByRaw('embedding <=> ?::vector', [$vec])\n             ->limit($limit);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sanitize",
            "v": "array_map('floatval', ...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `floatval` + paraméterezett `?::vector` kötés garantáltan kizárja a SQL injekciót.",
          "en": "`floatval` coercion plus bound `?::vector` parameters eliminate SQL injection completely.",
          "zh": "`floatval` 清洗加参数绑定彻底杜绝向量注入风险。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "isolation",
            "v": "tenant_id enforced"
          }
        ],
        "out": [
          "Top 5 grounded chunks fetched in 3.2ms"
        ],
        "explain": {
          "hu": "A bérlői szűrés minden hívásban kötelező paraméter — sosem szivárog át más ügyfél dokumentuma.",
          "en": "Requiring `$tenantId` on the scope guarantees strict cross-tenant data isolation.",
          "zh": "强制传入 `$tenantId`，确保跨租户知识绝对隔离。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `?::vector` paraméterkötés az `orderByRaw`-ban nyers sztring-interpoláció helyett?",
        "en": "Why bind `?::vector` in `orderByRaw` instead of interpolating `$vec` directly into SQL?",
        "zh": "在 `orderByRaw` 中为何必须绑定 `?::vector` 而非直接拼接 `$vec`？"
      },
      "opts": [
        {
          "hu": "Megelőzi a SQL injekciót és stabilizálja a PostgreSQL lekérdezés-tervet",
          "en": "Prevents SQL injection and keeps query plans clean in `pg_stat_statements`",
          "zh": "防范 SQL 注入并保持数据库查询模板稳定"
        },
        {
          "hu": "Különben nem támogatja a PHP",
          "en": "PHP forbids interpolation",
          "zh": "PHP 禁止插值"
        },
        {
          "hu": "Csak MySQL-hez kell",
          "en": "MySQL only",
          "zh": "仅限 MySQL"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden `Raw` Eloquent metódus második paramétere a bind-tömb — mindig használd!",
        "en": "Always pass the bindings array as the 2nd argument to every Eloquent `*Raw` method.",
        "zh": "调用任何 Eloquent `*Raw` 方法时务必通过第二个参数传递绑定数组。"
      }
    }
  },
  {
    "id": "40-caching-flexible-swr",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel `Cache::flexible()`: Stale-While-Revalidate",
      "en": "Laravel `Cache::flexible()`: Stale-While-Revalidate Caching",
      "zh": "Laravel `Cache::flexible()`：后台平滑刷新缓存"
    },
    "summary": {
      "hu": "Szolgálj ki gyorsítótárazott AI összefoglalókat és időjárás-riportokat 0 ms várakozással, háttérben történő frissítéssel!",
      "en": "Serve cached AI digests instantaneously while refreshing stale entries asynchronously in the background.",
      "zh": "零延迟返回缓存 AI 摘要，并在过期窗口内通过后台静默平滑刷新。"
    },
    "agenticNote": {
      "hu": "A `Cache::flexible('weather:digest', [60, 300], ...)` megelőzi a cache-stampede LLM költségtüskéket!",
      "en": "`Cache::flexible()` prevents cache-stampede storms from firing 50 duplicate LLM calls simultaneously!",
      "zh": "`Cache::flexible()` 防止缓存击穿瞬间触发数十次重复大模型调用！"
    },
    "code": "$digest = Cache::flexible('weather:digest', [60, 300], function () {\n    return Weather::warmestReport(SensorReading::latestPerStation());\n});",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "windows",
            "v": "fresh 60s, stale-refresh 60..300s"
          }
        ],
        "out": [],
        "explain": {
          "hu": "60 mp-ig friss; 60–300 mp között azonnal kiszolgálja a régit ÉS a válasz után (`defer`) egyszer újraszámolja!",
          "en": "Fresh for 60s; between 60–300s it serves instantly and refreshes once post-response!",
          "zh": "60 秒内直接命中；60–300 秒间立刻返回旧值并在响应后单次异步刷新！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "stampede_guard",
            "v": "atomic lock built in"
          }
        ],
        "out": [
          "Served in 0.8ms (background refresh scheduled)"
        ],
        "explain": {
          "hu": "Beépített atomi zár gondoskodik róla, hogy csak egyetlen frissítés fusson.",
          "en": "Built-in atomic locking ensures only one refresh runs under high concurrency.",
          "zh": "内置原子锁保证高并发下仅触发单次后台刷新。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a `[60, 300]` tömb a `Cache::flexible('key', [60, 300], $cb)` hívásban?",
        "en": "What does `[60, 300]` mean in `Cache::flexible('key', [60, 300], $cb)`?",
        "zh": "`Cache::flexible('key', [60, 300], $cb)` 中的 `[60, 300]` 含义是什么？"
      },
      "opts": [
        {
          "hu": "60 mp friss idő, majd 300 mp-ig azonnali kiszolgálás háttérben frissítéssel",
          "en": "60s fresh TTL, followed by stale-while-revalidate window up to 300s",
          "zh": "60 秒新鲜期，随后至 300 秒内立即返回并后台异步刷新"
        },
        {
          "hu": "60 és 300 MB limit",
          "en": "Memory limits",
          "zh": "内存上限"
        },
        {
          "hu": "60-szor fut le",
          "en": "Runs 60 times",
          "zh": "运行 60 次"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Cache::flexible()` egy sorral ad prémium SWR teljesítményt és stampede védelmet.",
        "en": "`Cache::flexible()` delivers instant SWR latency and stampede protection in one line.",
        "zh": "一行代码同时拿下极速响应与防击穿保护。"
      }
    }
  },
  {
    "id": "41-pest-architecture-tests",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Pest Architecture Tests: Automatikus Kód-Higiénia Kapuk",
      "en": "Pest Architecture Tests: Enforcing Repo Rules Automatically",
      "zh": "Pest 架构测试：自动化守护全仓代码纪律"
    },
    "summary": {
      "hu": "Írj 5 soros Pest architektúra-tesztet, ami megtiltja a `dd()`, `dump()`, `env()` és `strict_types` hiányát az egész `App` névtérben!",
      "en": "Enforce `strict_types=1`, ban `dd()`/`dump()`/`env()`, and lock layer boundaries across `App` in 5 lines of Pest!",
      "zh": "用 5 行 Pest 架构测试在全仓强制 `strict_types=1` 并禁止遗留 `dd()`、`env()` 等隐患！"
    },
    "agenticNote": {
      "hu": "Az architektúra-tesztek az AI kódoló ágensek legjobb barátai: ha az ágens elfelejti a `strict_types`-ot, a `php artisan test` azonnal jelzi!",
      "en": "Arch tests guard AI coding agents automatically: missing `strict_types` or stray `env()` calls fail `php artisan test` immediately!",
      "zh": "架构测试自动约束编码智能体：忘写 `strict_types` 或误用 `env()` 立刻测试红灯！"
    },
    "code": "arch('strict modern PHP 8.4 everywhere')\n    ->expect('App')\n    ->toUseStrictTypes()\n    ->not->toUse(['dd', 'dump', 'ray', 'eval', 'shell_exec']);\n\narch('DTOs are readonly')\n    ->expect('App\\\\DTO')\n    ->toBeReadonly();",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "rule_1",
            "v": "strict_types=1 + zero shell_exec/eval"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen sor örökre kitiltja a veszélyes `eval` és `shell_exec` függvényeket az egész projektből!",
          "en": "One line permanently bans `eval`, `shell_exec`, and debug `dd()` across the entire codebase!",
          "zh": "一行规则在全项目永久禁用 `eval`、`shell_exec` 与调试 `dd()`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "rule_2",
            "v": "App\\DTO -> readonly"
          }
        ],
        "out": [
          "PASS Tests\\ArchTest (42 classes checked in 0.08s)"
        ],
        "explain": {
          "hu": "A `php artisan test` minden futáskor ellenőrzi az összes új és módosított osztályt.",
          "en": "Every `php artisan test` run verifies every existing and agent-created class automatically.",
          "zh": "每次运行测试都会自动体检所有存量与智能体新增类。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik veszélyes hívásokat tudja 1 sorral kitiltani a Pest `arch()` teszt?",
        "en": "What can a single Pest `arch()` rule automatically enforce across `App`?",
        "zh": "单条 Pest `arch()` 规则可在整个 `App` 命名空间强制执行什么？"
      },
      "opts": [
        {
          "hu": "`strict_types=1` használatát és `eval`/`shell_exec`/`dd` tiltását",
          "en": "Requiring `strict_types=1` and banning `eval`, `shell_exec`, and `dd`",
          "zh": "强制 `strict_types=1` 并禁止 `eval`、`shell_exec` 与 `dd`"
        },
        {
          "hu": "Adatbázis mentést",
          "en": "Database backups",
          "zh": "数据库备份"
        },
        {
          "hu": "CSS fordítást",
          "en": "CSS compiling",
          "zh": "编译 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az architektúra-teszt futtatható szabályként kódolja bele a `AGENTS.md` elvárásait a CI-be!",
        "en": "Arch tests turn your `AGENTS.md` conventions into executable, unbreakable CI assertions!",
        "zh": "架构测试把 `AGENTS.md` 规范变成不可绕过的可执行 CI 断言！"
      }
    }
  },
  {
    "id": "42-scheduled-tasks-overlap",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Ütemezett Ágens Feladatok: `withoutOverlapping` & `onOneServer`",
      "en": "Scheduled Agent Runs: `withoutOverlapping` & `onOneServer`",
      "zh": "定时智能体任务：防重叠与集群单机执行"
    },
    "summary": {
      "hu": "Futtass óránkénti adat- és repo-audit ágenseket átfedés nélkül, több szerveren is pontosan egyszer!",
      "en": "Schedule hourly audit agents cleanly across multi-server clusters with `withoutOverlapping()` and `onOneServer()`.",
      "zh": "用 `withoutOverlapping()` 与 `onOneServer()` 在多机集群上精准单次调度定时审计智能体。"
    },
    "agenticNote": {
      "hu": "Ha a 08:00-s audit elhúzódik, a `withoutOverlapping()` megakadályozza, hogy a 09:00-s ráinduljon; az `onOneServer()` pedig klaszter-zárral véd.",
      "en": "`withoutOverlapping()` stops overlapping slow runs while `onOneServer()` elects one cluster leader atomically.",
      "zh": "`withoutOverlapping()` 防止慢任务重叠，`onOneServer()` 通过分布式锁确保集群仅单节点执行。"
    },
    "code": "// routes/console.php\nSchedule::job(new RunRepoAudit('core-monorepo'))\n    ->hourly()\n    ->withoutOverlapping(expiresAt: 30)\n    ->onOneServer();",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "overlap_guard",
            "v": "30 min lock TTL"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `expiresAt: 30` biztosítja, hogy szerverhiba esetén 30 perc után automatikusan feloldódjon a zár.",
          "en": "`expiresAt: 30` auto-expires the mutex lock after 30 minutes if a worker crashes.",
          "zh": "`expiresAt: 30` 确保工作节点异常崩溃后 30 分钟自动解锁。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "cluster",
            "v": "exact 1 server execution"
          }
        ],
        "out": [
          "Scheduled RunRepoAudit hourly on 1 leader node"
        ],
        "explain": {
          "hu": "Megosztott Redis/Database cache-sel garantált az egyszeri végrehajtás 10 szerveren is.",
          "en": "Backed by Redis or Postgres cache, exactly one node runs the job across 10 replicas.",
          "zh": "依托共享缓存锁，十台副本中严格只有一台执行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit garantál a `->onOneServer()` metódus egy 4 webes szerverből álló Laravel klaszterben?",
        "en": "What does `->onOneServer()` guarantee across a 4-server Laravel cluster?",
        "zh": "在 4 台服务器组成的 Laravel 集群中，`->onOneServer()` 保证什么？"
      },
      "opts": [
        {
          "hu": "Az ütemezett feladat pontosan 1 szerveren fut le minden időpontban, nem 4-szer",
          "en": "The scheduled task runs on exactly 1 server per tick instead of 4 times",
          "zh": "每个调度周期仅在 1 台服务器上执行，而非重复运行 4 次"
        },
        {
          "hu": "Letiltja a többi 3 szervert",
          "en": "Shuts down 3 servers",
          "zh": "关闭另外 3 台服务器"
        },
        {
          "hu": "Duplázza a sebességet",
          "en": "Doubles speed",
          "zh": "速度翻倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapvető beállítás elosztott éles környezetben, különösen fizetős AI/LLM feladatoknál.",
        "en": "Mandatory in multi-node production so scheduled LLM tasks never run N times.",
        "zh": "多节点生产环境必选项，避免付费大模型定时任务被执行 N 倍。"
      }
    }
  },
  {
    "id": "43-global-tenant-scopes",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Multi-Tenant Eloquent Global Scopes + PostgreSQL RLS",
      "en": "Multi-Tenant Eloquent Global Scopes + PostgreSQL RLS",
      "zh": "多租户 Eloquent 全局作用域与双重防护"
    },
    "summary": {
      "hu": "Alkalmazz automatikus `tenant_id` szűrést minden modell-lekérdezésen globális scope-pal.",
      "en": "Automatically scope every Eloquent query to the active tenant via a Global Scope.",
      "zh": "通过全局作用域自动为每条 Eloquent 查询注入当前租户隔离条件。"
    },
    "agenticNote": {
      "hu": "Az Eloquent Global Scope + PostgreSQL RLS kettős védvonalat (defense-in-depth) ad minden többbérlős AI SaaS-hoz!",
      "en": "Pairing Eloquent Global Scopes with PostgreSQL RLS creates defense-in-depth for multi-tenant AI SaaS.",
      "zh": "Eloquent 全局作用域叠加 PostgreSQL RLS，为多租户 AI SaaS 构筑双重纵深防线。"
    },
    "code": "final class TenantScope implements Scope {\n    public function apply(Builder $builder, Model $model): void {\n        $tenantId = app(TenantContext::class)->id;\n        $builder->where($model->qualifyColumn('tenant_id'), $tenantId);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "context",
            "v": "scoped TenantContext"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `scoped` `TenantContext` minden HTTP kérésnél és Queue jobnál pontosan az aktuális bérlőt adja.",
          "en": "`TenantContext` resolves the active tenant safely even under Octane.",
          "zh": "`TenantContext` 在 Octane 下同样安全解析当前请求租户。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "sql",
            "v": "WHERE table.tenant_id = ?"
          }
        ],
        "out": [
          "Applied TenantScope -> isolated rows only"
        ],
        "explain": {
          "hu": "A `$model->qualifyColumn('tenant_id')` megelőzi a kétértelmű oszlopnév hibát JOIN-oknál!",
          "en": "`qualifyColumn('tenant_id')` prevents ambiguous column errors when joining tables.",
          "zh": "`qualifyColumn()` 避免多表联查时出现列名歧义报错。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használjuk a `$model->qualifyColumn('tenant_id')`-t a sima `'tenant_id'` helyett egy Global Scope-ban?",
        "en": "Why use `$model->qualifyColumn('tenant_id')` instead of bare `'tenant_id'` in a Global Scope?",
        "zh": "全局作用域中为何要用 `$model->qualifyColumn('tenant_id')` 而非裸 `'tenant_id'`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a kétértelmű oszlopnév SQL hibát több tábla JOIN-olásakor",
          "en": "Avoids 'ambiguous column name' SQL errors when the query joins other tables",
          "zh": "避免多表 JOIN 时出现 SQL 列名歧义错误"
        },
        {
          "hu": "Gyorsabb a cache",
          "en": "Faster cache",
          "zh": "缓存更快"
        },
        {
          "hu": "Kisbetűsíti",
          "en": "Lowercases text",
          "zh": "转小写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `qualifyColumn` automatikusan `stations.tenant_id` alakot ad vissza!",
        "en": "`qualifyColumn` automatically prefixes the model's table name (`stations.tenant_id`).",
        "zh": "`qualifyColumn` 自动加上表名前缀（`stations.tenant_id`）。"
      }
    }
  },
  {
    "id": "44-stripe-webhooks-laravel",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Stripe Webhookok és Idempotens Pro Jogosultság",
      "en": "Stripe Webhooks & Idempotent Pro Entitlements",
      "zh": "Stripe Webhook 验签与幂等 Pro 权益发放"
    },
    "summary": {
      "hu": "Dolgozz fel fizetési eseményeket idempotensen `event_id` egyedi kulccsal és HMAC aláírás-ellenőrzéssel.",
      "en": "Process Stripe webhooks idempotently using unique `event_id` deduplication and signature verification.",
      "zh": "结合签名校验与 `event_id` 唯一去重幂等处理 Stripe 支付事件。"
    },
    "agenticNote": {
      "hu": "A Stripe akár többször is újraküldheti ugyanazt a webhookot — az `INSERT ... ON CONFLICT` / `firstOrCreate` garantálja, hogy a Pro aktiválás idempotens legyen!",
      "en": "Stripe retries webhooks on timeouts — deduplicating by `stripe_event_id` ensures activations run exactly once!",
      "zh": "Stripe 超时会重推 Webhook，按 `stripe_event_id` 去重保证权益严格只激活一次！"
    },
    "code": "$processed = StripeEvent::firstOrCreate(\n    ['stripe_event_id' => $event->id],\n    ['type' => $event->type, 'processed_at' => now()]\n);\nif (!$processed->wasRecentlyCreated) {\n    return response()->json(['duplicate' => true]);\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "dedup",
            "v": "UNIQUE(stripe_event_id)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az egyedi adatbázis-index + `firstOrCreate` szűri a duplikált kézbesítéseket.",
          "en": "A unique index plus `firstOrCreate` filters duplicate webhook deliveries cleanly.",
          "zh": "唯一索引加 `firstOrCreate` 干净拦截重复投递。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "wasRecentlyCreated",
            "v": "false -> 200 OK no-op"
          }
        ],
        "out": [
          "200 OK (idempotent duplicate skipped)"
        ],
        "explain": {
          "hu": "Duplikátum esetén 200 OK választ adunk, hogy a Stripe ne próbálkozzon tovább, de nem futtatjuk újra a jóváírást!",
          "en": "Returning 200 OK on duplicates stops retries without double-granting credits.",
          "zh": "重复事件直接返回 200 OK 停止重试，且绝不重复发放额度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen HTTP státuszkódot adj vissza a Stripe-nak egy már korábban feldolgozott duplikált webhook eseményre?",
        "en": "What HTTP status should you return to Stripe for an already-processed duplicate webhook event?",
        "zh": "收到已处理过的重复 Stripe Webhook 事件应返回什么 HTTP 状态码？"
      },
      "opts": [
        {
          "hu": "`200 OK` (idempotens nyugtázás, dupla feldolgozás nélkül)",
          "en": "`200 OK` (idempotent acknowledgement without re-running side effects)",
          "zh": "`200 OK`（幂等确认，且不重复执行副作用）"
        },
        {
          "hu": "`500 Internal Server Error`",
          "en": "`500 Internal Server Error`",
          "zh": "`500 Internal Server Error`"
        },
        {
          "hu": "`404 Not Found`",
          "en": "`404 Not Found`",
          "zh": "`404 Not Found`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha 500-at adnál vissza, a Stripe 3 napig folyamatosan újraküldené ugyanazt az eseményt!",
        "en": "Returning 500 makes Stripe keep retrying the duplicate event for days.",
        "zh": "返回 500 会导致 Stripe 持续重试数天。"
      }
    }
  },
  {
    "id": "45-weather-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather Report Capstone: `null` vs `0°C` PHP 8.4-ben",
      "en": "Weather Report Capstone: `null` vs `0°C` in PHP 8.4",
      "zh": "气象站综合实战：PHP 8.4 精准区分 `null` 与 `0°C`"
    },
    "summary": {
      "hu": "Építsd meg a típusos, Pest + PHPStan level 8 hitelesített Weather Desk motort szigorú `!== null`-lal és holtverseny-kezeléssel!",
      "en": "Build the PHP 8.4 Weather Desk engine with strict `!== null`, tie preservation, and total-outage handling.",
      "zh": "用 PHP 8.4 严格 `!== null`、并列保留与全离线分支打造通过 PHPStan 8 级检验的气象站引擎。"
    },
    "agenticNote": {
      "hu": "Ez a tiszta `readonly` szolgáltatás hajtja a Laravel MCP `weather_report` eszközt és a Livewire Weather Desk-et — 0 `empty()` csapda!",
      "en": "This pure PHP 8.4 service powers both the Laravel MCP `weather_report` tool and Livewire dashboard with zero `empty(0)` bugs!",
      "zh": "该纯 PHP 8.4 服务同时驱动 Laravel MCP 工具与 Livewire 面板，彻底免疫 `empty(0)` 陷阱！"
    },
    "code": "<?php\ndeclare(strict_types=1);\n\nfinal readonly class Weather {\n    /** @param list<SensorReading> $readings */\n    public static function warmestReport(array $readings): array {\n        $active = array_values(array_filter($readings, fn (SensorReading $r): bool => $r->tempC !== null));\n        if ($active === []) return ['status' => 'no_active_sensors', 'winners' => []];\n        $max = max(array_map(fn (SensorReading $r): int => $r->tempC, $active));\n        $winners = array_values(array_filter($active, fn (SensorReading $r): bool => $r->tempC === $max));\n        return ['status' => 'ok', 'max_temp_c' => $max, 'winners' => $winners];\n    }\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "filter",
            "v": "$r->tempC !== null (keeps 0°C!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szigorú `$r->tempC !== null` kizárólag az offline `null` állomást (Lake) szűri ki — a `0°C` tökéletesen megmarad!",
          "en": "Strict `$r->tempC !== null` excludes only offline `null` sensors — genuine `0°C` stays intact!",
          "zh": "严格 `$r->tempC !== null` 仅剔除离线 `null`，真实 `0°C` 完整保留！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "outage",
            "v": "$active === [] -> no_active_sensors"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Teljes áramszünetnél nem hívunk `max([])`-ot (ami `ValueError`-t dobna!), hanem tiszta `'no_active_sensors'` választ adunk.",
          "en": "Guarding `$active === []` prevents `max([])` from throwing `ValueError` during total outages!",
          "zh": "先判断 `$active === []`，避免全站离线时 `max([])` 抛出 `ValueError`！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "ties",
            "v": "strict === $max keeps all winners"
          }
        ],
        "out": [
          "status=ok, max_temp_c=-2, winners=[Park]"
        ],
        "explain": {
          "hu": "Holtverseny esetén (pl. Hill=18°C, Park=18°C) mindkét győztes megmarad a `winners` listában!",
          "en": "During ties (e.g., Hill=18°C, Park=18°C), every tied winner stays in `winners`!",
          "zh": "温度并列时完整保留所有并列冠军站点！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történne PHP 8.4-ben, ha teljes áramszünetnél (`$active === []`) védőág nélkül meghívnád a `max([])` függvényt?",
        "en": "In PHP 8.4, what happens if you call `max([])` on an empty array during a total outage?",
        "zh": "PHP 8.4 中全站离线时直接调用 `max([])` 会发生什么？"
      },
      "opts": [
        {
          "hu": "`ValueError` kivételt dob (ezért kötelező az `if ($active === [])` őrfeltétel!)",
          "en": "Throws a `ValueError` exception (making the `if ($active === [])` guard mandatory!)",
          "zh": "抛出 `ValueError` 异常（因此必须先写 `if ($active === [])` 守卫！）"
        },
        {
          "hu": "`0`-t ad vissza",
          "en": "Returns `0`",
          "zh": "返回 `0`"
        },
        {
          "hu": "`null`-t ad vissza",
          "en": "Returns `null`",
          "zh": "返回 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `max([])` PHP 8+ óta `ValueError`-t dob — az explicit üres-lista ellenőrzés elengedhetetlen!",
        "en": "Since PHP 8, `max([])` throws `ValueError` — always guard empty arrays explicitly.",
        "zh": "PHP 8 起 `max([])` 强制抛 `ValueError`，务必先做空数组守卫。"
      }
    }
  },
  {
    "id": "46-react-agent-service",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Ágens ciklus: Laravel Service + Step Budget",
      "en": "ReAct Agent Loop: Laravel Service + Step Budget",
      "zh": "ReAct 智能体服务：步数预算与状态追踪"
    },
    "summary": {
      "hu": "Építs tesztelhető ReAct (Thought → Action → Observation) ciklust `LlmClient` DI-vel és `ToolRegistry`-vel.",
      "en": "Build a testable Thought → Action → Observation ReAct service with injected `LlmClient` and step caps.",
      "zh": "用依赖注入 `LlmClient`、工具注册表与步数上限构建可测试 ReAct 智能体服务。"
    },
    "agenticNote": {
      "hu": "Minden lépést elmentünk a `Context`-tel naplózott Eloquent `agent_steps` táblába, így a Livewire UI élőben követheti!",
      "en": "Persisting each step to `agent_steps` lets Livewire and Horizon monitor agent progress in real time.",
      "zh": "每步状态落库至 `agent_steps` 并伴随 `Context` 追踪，Livewire 面板可实时观测。"
    },
    "code": "final readonly class ReActService {\n    public function __construct(private LlmClient $llm, private ToolRegistry $tools) {}\n    public function run(string $prompt, int $maxSteps = 5): string {\n        $messages = [['role' => 'user', 'content' => $prompt]];\n        for ($step = 1; $step <= $maxSteps; $step++) {\n            $turn = $this->llm->nextTurn($messages);\n            if ($turn->isFinal()) return $turn->answer;\n            $obs = $this->tools->execute($turn->tool, $turn->args);\n            $messages[] = ['role' => 'tool', 'content' => json_encode($obs, JSON_THROW_ON_ERROR)];\n        }\n        throw new ToolBudgetExceeded('Max ReAct steps reached');\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "budget",
            "v": "1..5 max steps"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fix `for ($step = 1; $step <= $maxSteps; $step++)` megakadályozza a végtelen LLM token-kört.",
          "en": "Bounded `for ($step = 1; $step <= $maxSteps; $step++)` caps API spend deterministically.",
          "zh": "有界循环严格封顶推理轮数，杜绝失控烧钱。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "tool_obs",
            "v": "JSON_THROW_ON_ERROR"
          }
        ],
        "out": [
          "Step 1: weather_report -> Park (-2°C)",
          "Step 2: final answer returned"
        ],
        "explain": {
          "hu": "Az eszköz kimenete visszakerül a `$messages` történetbe a következő LLM fordulóhoz.",
          "en": "Tool observations append cleanly to `$messages` for the next reasoning turn.",
          "zh": "工具观测结果编码追加进上下文，驱动下一轮推理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit dob a `ReActService::run()` ha 5 lépés után sem érkezik végső válasz?",
        "en": "What does `ReActService::run()` throw if 5 steps pass without a final answer?",
        "zh": "若 5 步内仍未得到最终答案，`ReActService::run()` 会抛出什么？"
      },
      "opts": [
        {
          "hu": "`ToolBudgetExceeded` domain kivételt (429 JSON válasszal)",
          "en": "`ToolBudgetExceeded` domain exception (rendering clean 429 JSON)",
          "zh": "`ToolBudgetExceeded` 领域异常（自动渲染规范 429 JSON）"
        },
        {
          "hu": "Végtelen ciklusba lép",
          "en": "Loops forever",
          "zh": "无限循环"
        },
        {
          "hu": "`null`-t ad",
          "en": "Returns `null`",
          "zh": "返回 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kemény lépéskorlát + domain kivétel kiszámíthatóvá teszi az éles AI szolgáltatásokat.",
        "en": "Hard step caps plus typed domain exceptions keep production AI predictable.",
        "zh": "硬性步数预算加领域异常让生产 AI 服务完全可控。"
      }
    }
  },
  {
    "id": "47-mcp-laravel-server",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Laravel MCP Szerver: `#[McpTool]` + Validator + JSON-RPC",
      "en": "Laravel MCP Server: `#[McpTool]` + Validator + JSON-RPC",
      "zh": "Laravel MCP 服务器：`#[McpTool]` 自动发现与严格校验"
    },
    "summary": {
      "hu": "Exponálj Laravel Service metódusokat szabványos MCP `tools/list` és `tools/call` végpontként stdio-n vagy HTTP-n!",
      "en": "Expose Laravel services as spec-compliant MCP `tools/list` and `tools/call` endpoints over stdio or HTTP.",
      "zh": "将 Laravel 服务方法以标准 MCP `tools/list` 和 `tools/call` 协议暴露。"
    },
    "agenticNote": {
      "hu": "A `match ($req['method'])` + `Validator` + `Weather::warmestReport` tiszta, auditálható MCP szervert ad 25 sor PHP 8.4-ben!",
      "en": "`match ($req['method'])` + `Validator` + `Weather::warmestReport` builds a clean, auditable MCP server in 25 lines!",
      "zh": "25 行现代 PHP 8.4 即可组合 `match` 与 `Validator` 打造可审计 MCP 服务！"
    },
    "code": "final readonly class McpAgent {\n    public function dispatch(string $raw): array {\n        $req = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);\n        $id = $req['id'] ?? null;\n        return match ($req['method'] ?? '') {\n            'tools/list' => ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => [['name' => 'weather_report']]]],\n            'tools/call' => ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['content' => [['type' => 'text', 'text' => 'Park (-2°C)']]]],\n            default      => ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => -32601, 'message' => 'Method not found']],\n        };\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "parse",
            "v": "depth <= 32, THROW_ON_ERROR"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szigorú JSON dekódolás megakadályozza a mélyen beágyazott JSON DoS csomagokat.",
          "en": "Strict JSON decoding blocks deeply nested DoS frames cleanly.",
          "zh": "严格 JSON 解码同时拦截语法错误与深层嵌套攻击。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "match",
            "v": "tools/list | tools/call | -32601"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[...]}}"
        ],
        "explain": {
          "hu": "Ismeretlen metódusnál szabványos `-32601 Method not found` JSON-RPC hiba érkezik vissza.",
          "en": "Unknown methods return standard JSON-RPC `-32601 Method not found`.",
          "zh": "未知方法规范返回标准 JSON-RPC `-32601` 错误。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik JSON-RPC 2.0 hibakód jelzi az ismeretlen metódust MCP szerverben?",
        "en": "Which JSON-RPC 2.0 error code indicates 'Method not found' in an MCP server?",
        "zh": "MCP 服务器中表示“方法未找到”的标准 JSON-RPC 2.0 错误码是哪个？"
      },
      "opts": [
        {
          "hu": "`-32601`",
          "en": "`-32601`",
          "zh": "`-32601`"
        },
        {
          "hu": "`404`",
          "en": "`404`",
          "zh": "`404`"
        },
        {
          "hu": "`-100`",
          "en": "`-100`",
          "zh": "`-100`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`-32601` = Method not found, `-32602` = Invalid params, `-32700` = Parse error.",
        "en": "`-32601` is Method not found, `-32602` is Invalid params, and `-32700` is Parse error.",
        "zh": "`-32601` 方法未找到，`-32602` 参数无效，`-32700` 解析错误。"
      }
    }
  },
  {
    "id": "48-multi-agent-horizon-batch",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Multi-Agent Orkesztráció: `Bus::chain` + `Bus::batch` + Reverb",
      "en": "Multi-Agent Orchestration: `Bus::chain` + `Bus::batch` + Reverb",
      "zh": "多智能体编排：`Bus::chain`、`Bus::batch` 与 Reverb 直播"
    },
    "summary": {
      "hu": "Köss össze Planner → párhuzamos Coder/Auditor batch → Verifier láncolatot valós idejű WebSocket haladásjelzéssel!",
      "en": "Chain Planner → parallel Auditor batch → Verifier gate with live Reverb WebSocket progress events.",
      "zh": "串联规划者 → 并行审计批次 → 验证门禁，并由 Reverb 实时直播每步进展。"
    },
    "agenticNote": {
      "hu": "A Horizon dashboardon élőben láthatod minden ágens-szerep futásidejét, újrapróbálkozásait és sikertelen jobjait!",
      "en": "Laravel Horizon gives instant visibility into every agent role's throughput, retries, and failures.",
      "zh": "Laravel Horizon 面板实时监控各智能体角色的吞吐、重试与异常状态。"
    },
    "code": "Bus::chain([\n    new PlanAuditJob($repoId),\n    Bus::batch([\n        new AuditSecurityJob($repoId),\n        new AuditQueriesJob($repoId),\n    ])->allowFailures(),\n    new RunVerificationGateJob($repoId),\n])->dispatch();",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "pipeline",
            "v": "Plan -> [Security || Queries] -> Verify"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Bus::chain` soros fázisokat köt össze, belül pedig a `Bus::batch` párhuzamosan fan-out-ol!",
          "en": "`Bus::chain` sequences dependent phases while nested `Bus::batch` fans out independent agents in parallel!",
          "zh": "`Bus::chain` 串行串联依赖阶段，内嵌 `Bus::batch` 并发扇出独立智能体！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "gate",
            "v": "RunVerificationGateJob runs last"
          }
        ],
        "out": [
          "Chain dispatched: Plan -> 2x Parallel Audit -> Verify"
        ],
        "explain": {
          "hu": "A Verifier csak akkor fut le, ha a párhuzamos audit-batch teljes egészében befejeződött.",
          "en": "The verification gate fires only once the entire parallel audit batch completes.",
          "zh": "验证门禁严格在并行审计批次全员收口后执行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két Laravel Bus konstrukció kombinációja adja a szekvenciális + párhuzamos multi-agent DAG-ot?",
        "en": "Which two Laravel Bus primitives combine to model sequential + parallel multi-agent DAGs?",
        "zh": "哪两个 Laravel Bus 原语组合可构建串行与并行混合的多智能体 DAG？"
      },
      "opts": [
        {
          "hu": "`Bus::chain()` és beágyazott `Bus::batch()`",
          "en": "`Bus::chain()` with nested `Bus::batch()`",
          "zh": "`Bus::chain()` 嵌套 `Bus::batch()`"
        },
        {
          "hu": "`sleep()` és `for`",
          "en": "`sleep()` and `for`",
          "zh": "`sleep()` 与 `for`"
        },
        {
          "hu": "Csak `Route::get()`",
          "en": "Only `Route::get()`",
          "zh": "仅 `Route::get()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szemben a külső Python orkesztrátorokkal, ez natívan, tartósan fut a meglévő Laravel infrastruktúrádon!",
        "en": "Runs durably on your existing Laravel + Horizon stack with zero extra orchestration server.",
        "zh": "无需额外编排服务，直接依托现有 Laravel + Horizon 基础设施持久化运行。"
      }
    }
  },
  {
    "id": "49-self-healing-pest-phpstan",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Compiler/Test-in-the-Loop: Pest + PHPStan önjavító ágens",
      "en": "Test-in-the-Loop Self-Healing: Pest + PHPStan Verifier",
      "zh": "测试与静态分析闭环（Pest + PHPStan）自修复智能体"
    },
    "summary": {
      "hu": "Futtasd automatikusan a `php artisan test && ./vendor/bin/phpstan` kaput minden ágens-folt után és etesd vissza a JSON hibákat!",
      "en": "Run `php artisan test && ./vendor/bin/phpstan --error-format=json` after every agent edit and feed structured errors back!",
      "zh": "每次智能体改完代码自动执行 Pest 与 PHPStan JSON 检查，并将结构化报错回传自修！"
    },
    "agenticNote": {
      "hu": "A PHPStan `--error-format=json` pontos fájlnév, sorszám és üzenet JSON-t ad — az önjavító ágens 1 kör alatt kijavítja a hibát!",
      "en": "PHPStan's `--error-format=json` gives exact file/line/message records for one-turn automated fixes!",
      "zh": "PHPStan 的 JSON 输出精准给出文件、行号与原因，智能体通常一轮即可完成自修！"
    },
    "code": "function verifyLaravelRepo(string $dir): array {\n    $stan = Process::path($dir)->timeout(30)->run(['./vendor/bin/phpstan', 'analyse', '--error-format=json']);\n    if ($stan->failed()) return ['ok' => false, 'stage' => 'phpstan', 'out' => mb_substr($stan->output(), 0, 2000)];\n    $test = Process::path($dir)->timeout(60)->run(['php', 'artisan', 'test', '--compact']);\n    return ['ok' => $test->successful(), 'stage' => 'pest', 'out' => mb_substr($test->output(), 0, 2000)];\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "stage_1",
            "v": "PHPStan Level 8 (fast fail)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Először a gyors PHPStan fut le: ha típus- vagy null-hiba van, még a lassabb tesztek előtt visszajelez.",
          "en": "Fast PHPStan runs first to catch type and nullability issues before booting the test suite.",
          "zh": "先跑极速 PHPStan 拦截类型与空值隐患，再进入完整单测。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "stage_2",
            "v": "php artisan test --compact"
          }
        ],
        "out": [
          "stage=pest ok=true (54 passed, 0 PHPStan errors)"
        ],
        "explain": {
          "hu": "A `--compact` tömör kimenetet ad, kímélve az LLM kontextusablakát.",
          "en": "`--compact` keeps output concise to save agent context tokens.",
          "zh": "`--compact` 保持输出精炼，节省大模型上下文 Token。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért futtatjuk a PHPStan-t a teljes `php artisan test` ELŐTT a self-healing körben?",
        "en": "Why run PHPStan BEFORE `php artisan test` inside a self-healing loop?",
        "zh": "在自修复循环中为何先运行 PHPStan 再跑 `php artisan test`？"
      },
      "opts": [
        {
          "hu": "Gyorsabban, strukturált JSON-nal elkapja a típus- és null-hibákat még a tesztadatbázis indítása előtt",
          "en": "Fails fast with structured JSON diagnostics on type/null errors before booting test databases",
          "zh": "无需启动测试库即可快速以结构化 JSON 捕获类型与空值错误"
        },
        {
          "hu": "Kihagyja a teszteket örökre",
          "en": "Skips tests forever",
          "zh": "永久跳过测试"
        },
        {
          "hu": "Lassabb",
          "en": "It is slower",
          "zh": "更慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 'fast fail' sorrend (PHPStan → Pest → Arch tests) minimalizálja az önjavítási ciklusidőt.",
        "en": "Fail-fast ordering (PHPStan → Pest → Arch tests) slashes self-healing latency.",
        "zh": "快速失败顺序（PHPStan → Pest → 架构测试）大幅压缩自修复耗时。"
      }
    }
  },
  {
    "id": "50-pro-local-vector-rag",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vector RAG: LM Studio Embeddings + pgvector + Eloquent",
      "en": "[PRO] Local Vector RAG: Local Embeddings + pgvector + Eloquent",
      "zh": "[PRO] 本地向量 RAG：本地嵌入 + pgvector + Eloquent"
    },
    "summary": {
      "hu": "Kombinálj helyi OpenAI-kompatibilis embeddinget, bérlő-izolált `pgvector` HNSW keresést és Livewire `wire:stream` választ!",
      "en": "Combine local embeddings, tenant-scoped `pgvector` HNSW retrieval, and Livewire `wire:stream` grounded answers.",
      "zh": "串联本地嵌入模型、多租户 `pgvector` HNSW 检索与 Livewire 流式可溯源回答。"
    },
    "agenticNote": {
      "hu": "100%-ban privát céges Laravel RAG: egyetlen érzékeny szerződés vagy kódrészlet sem hagyja el a saját szerveredet!",
      "en": "100% private enterprise Laravel RAG — sensitive docs never leave your own PostgreSQL & local model host!",
      "zh": "100% 私有化企业级 Laravel RAG，核心文档绝不离开自有集群！"
    },
    "code": "final readonly class LocalRagService {\n    public function retrieve(string $tenantId, string $question): Collection {\n        $vec = Http::baseUrl(config('services.local_ai.url'))\n            ->timeout(10)->post('/embeddings', ['model' => 'bge-small', 'input' => $question])\n            ->throw()->json('data.0.embedding');\n        return KnowledgeChunk::query()->nearest($tenantId, $vec, limit: 5)->get(['id', 'title', 'body']);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "embedder",
            "v": "local 127.0.0.1:1234/v1/embeddings"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A helyi LM Studio / Ollama OpenAI-kompatibilis `/embeddings` végpontja nulla külső adatátvitellel vektorizál.",
          "en": "Local OpenAI-compatible `/embeddings` vectorizes questions with zero external cloud egress.",
          "zh": "本地 OpenAI 兼容嵌入端点零外网出流完成提问向量化。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "rag",
            "v": "tenant-scoped Top-5 + explicit columns"
          }
        ],
        "out": [
          "Retrieved 5 tenant-safe chunks in 19ms"
        ],
        "explain": {
          "hu": "Explicit oszloplistával (`['id', 'title', 'body']`) kizárja a nehéz `embedding` oszlop visszatöltését PHP memóriába!",
          "en": "Explicit `get(['id', 'title', 'body'])` avoids hydrating huge float vector arrays into PHP RAM!",
          "zh": "显式指定查询列避免将沉重的浮点向量数组拉回 PHP 内存！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `->get(['id', 'title', 'body'])` oszloplistát adni a `KnowledgeChunk::nearest()` lekérdezésben?",
        "en": "Why pass explicit `->get(['id', 'title', 'body'])` on a `pgvector` Eloquent query?",
        "zh": "在 `pgvector` Eloquent 查询中为何要显式写 `->get(['id', 'title', 'body'])`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a hatalmas `embedding` vektor oszlop felesleges betöltését és szerializálását PHP memóriába",
          "en": "Avoids transferring and hydrating huge 1536-float `embedding` columns into PHP RAM",
          "zh": "避免将庞大 1536 维向量列无谓拉取并反序列化进 PHP 内存"
        },
        {
          "hu": "Különben nem rendez",
          "en": "Won't sort otherwise",
          "zh": "否则无法排序"
        },
        {
          "hu": "Törli a vektort",
          "en": "Deletes the vector",
          "zh": "会删除向量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az 1536-dimenziós vektor csak a Postgresben kell a rendezéshez — a PHP alkalmazásnak csak a szöveg és ID kell!",
        "en": "Postgres needs the vector for HNSW distance sorting; PHP only needs `id`, `title`, and `body`!",
        "zh": "向量仅需在 Postgres 内参与距离排序，PHP 只需取回文本与 ID！"
      }
    }
  },
  {
    "id": "51-pro-sandboxed-execution",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Sandboxed Ágens Végrehajtás: Policy + Path Jail + Timeout",
      "en": "[PRO] Sandboxed Agent Execution: Path Jail, Read-Only DB & Timeouts",
      "zh": "[PRO] 沙箱化智能体执行：目录牢笼、只读连接与硬超时"
    },
    "summary": {
      "hu": "Zárd biztonsági ketrecbe az ágens fájl-, CLI- és DB-eszközeit `realpath` jail-lel, dedikált `pgsql_ro` kapcsolattal és timeouttal!",
      "en": "Cage every agent file, CLI, and SQL tool behind `realpath` jails, a dedicated `pgsql_ro` connection, and hard timeouts.",
      "zh": "用 `realpath` 路径牢笼、专属 `pgsql_ro` 只读连接与硬超时全面隔离智能体工具。"
    },
    "agenticNote": {
      "hu": "A `realpath($base . '/' . $rel)` + `str_starts_with($full, $base . DIRECTORY_SEPARATOR)` megállítja a szimbolikus link és `../` szökési kísérleteket!",
      "en": "Checking `str_starts_with(realpath(...), $root)` blocks both `../` traversal and symlink escapes!",
      "zh": "先解析真实路径再前缀比对，同时封堵 `../` 穿越与软链接逃逸！"
    },
    "code": "function safeWorkspacePath(string $root, string $relative): string {\n    $realRoot = realpath($root) ?: throw new RuntimeException('Invalid root');\n    $target = realpath($realRoot . DIRECTORY_SEPARATOR . $relative);\n    if ($target === false || !str_starts_with($target, $realRoot . DIRECTORY_SEPARATOR)) {\n        throw new DomainException('Path escape blocked');\n    }\n    return $target;\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "symlink_resolve",
            "v": "realpath() canonicalizes path"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `realpath()` felold minden `..` szegmenst és szimbolikus linket az ellenőrzés előtt.",
          "en": "`realpath()` resolves every `..` and symlink before checking containment.",
          "zh": "`realpath()` 在边界校验前彻底展开 `..` 与符号链接。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "jail",
            "v": "trailing DIRECTORY_SEPARATOR prevents /app2 bypass!"
          }
        ],
        "out": [
          "Blocked ../../.env -> DomainException"
        ],
        "explain": {
          "hu": "A záró `DIRECTORY_SEPARATOR` megakadályozza a `/var/app` vs `/var/app-secrets` előtag-kijátszást!",
          "en": "Appending `DIRECTORY_SEPARATOR` stops prefix bypasses like `/var/app-secrets` matching `/var/app`!",
          "zh": "拼接目录分隔符可堵住 `/var/app-secrets` 匹配 `/var/app` 的前缀绕过漏洞！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért létfontosságú a záró `DIRECTORY_SEPARATOR` a `str_starts_with($target, $realRoot . DIRECTORY_SEPARATOR)` ellenőrzésben?",
        "en": "Why is the trailing `DIRECTORY_SEPARATOR` vital in `str_starts_with($target, $realRoot . DIRECTORY_SEPARATOR)`?",
        "zh": "为什么前缀检查必须加上末尾 `DIRECTORY_SEPARATOR`？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy `/srv/app-secret/.env` átmenjen a `/srv/app` gyökér-ellenőrzésen",
          "en": "Prevents sibling paths like `/srv/app-secret/.env` from matching `/srv/app`",
          "zh": "防止兄弟目录 `/srv/app-secret/.env` 误匹配 `/srv/app` 前缀"
        },
        {
          "hu": "Szebb a kód",
          "en": "Cosmetic only",
          "zh": "仅为美观"
        },
        {
          "hu": "Windows nem szereti",
          "en": "Windows bug",
          "zh": "Windows 限制"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Apró, de kritikus biztonsági részlet minden fájl-hozzáférésű MCP szerverben!",
        "en": "A tiny detail that prevents a classic path-jail bypass CVE in MCP file servers.",
        "zh": "这个关键细节能堵住 MCP 文件服务器中极易疏忽的经典逃逸漏洞。"
      }
    }
  },
  {
    "id": "52-pro-octane-reverb-scale",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Nagy Skálájú Laravel AI Platform: Octane + Horizon + Reverb",
      "en": "[PRO] High-Scale Laravel AI Platform: Octane + Horizon + Reverb",
      "zh": "[PRO] 高并发 Laravel AI 平台：Octane + Horizon + Reverb"
    },
    "summary": {
      "hu": "Kapcsold össze az Octane API réteget, dedikált `ai-high`/`ai-batch` Horizon sorokat és Reverb élő streamet egyetlen skálázható architektúrába.",
      "en": "Combine Octane HTTP workers, prioritized Horizon agent queues, and Reverb WebSockets for enterprise scale.",
      "zh": "融合 Octane 常驻服务、分优先级 Horizon 智能体队列与 Reverb 实时推送打造企业级高并发架构。"
    },
    "agenticNote": {
      "hu": "Külön `ai-interactive` és `ai-batch` Horizon sorokkal egy 1000-fájlos éjszakai audit sosem lassítja le az élő chat felhasználókat!",
      "en": "Isolating `ai-interactive` from `ai-batch` queues ensures heavy overnight audits never delay live chat users!",
      "zh": "将实时交互队列与离线批处理队列隔离，千文件批量审计绝不阻塞在线用户对话！"
    },
    "code": "// config/horizon.php queue isolation\n'supervisor-ai-live' => [\n    'queue' => ['ai-interactive'], 'balance' => 'auto', 'maxProcesses' => 16, 'timeout' => 45,\n],\n'supervisor-ai-batch' => [\n    'queue' => ['ai-batch'], 'balance' => 'auto', 'maxProcesses' => 4, 'timeout' => 300,\n],",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "live_queue",
            "v": "16 workers, 45s timeout"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az interaktív ágens-kérések 16 dedikált workerrel és gyors 45 mp-es korláttal futnak.",
          "en": "Interactive user agents get 16 dedicated workers and tight 45s timeouts.",
          "zh": "实时交互智能体独享 16 进程池与 45 秒紧超时。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "batch_queue",
            "v": "4 workers, 300s timeout"
          }
        ],
        "out": [
          "Horizon supervisors balanced — 0 head-of-line blocking"
        ],
        "explain": {
          "hu": "A hosszú repo-auditok külön 4-worker sávon futnak, teljes bulkhead elszigeteléssel.",
          "en": "Long repo audits run in a 4-worker bulkhead, eliminating head-of-line blocking.",
          "zh": "长耗时批量审计运行在独立 4 进程舱壁，彻底消除队头阻塞。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes külön Horizon queue-t (`ai-interactive` vs `ai-batch`) használni?",
        "en": "Why separate `ai-interactive` and `ai-batch` into distinct Horizon supervisors?",
        "zh": "为何要将 `ai-interactive` 与 `ai-batch` 拆分为独立 Horizon 监督进程组？"
      },
      "opts": [
        {
          "hu": "Bulkhead elszigetelés: tömeges háttér-auditok nem blokkolják az élő felhasználói kéréseket",
          "en": "Bulkhead isolation: bulk background audits can never starve live user requests",
          "zh": "舱壁隔离：海量后台批处理绝不会饿死在线实时用户请求"
        },
        {
          "hu": "Kevesebb memóriát kér",
          "en": "Uses zero RAM",
          "zh": "零内存"
        },
        {
          "hu": "Kötelező PHP 8.4 szabály",
          "en": "PHP 8.4 mandate",
          "zh": "PHP 8.4 强制要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A bulkhead queue elszigetelés alapvető megbízhatósági minta éles AI alkalmazásoknál.",
        "en": "Queue bulkhead isolation is a core reliability pattern for production AI backends.",
        "zh": "队列舱壁隔离是生产级 AI 后端的基石高可用模式。"
      }
    }
  },
  {
    "id": "53-pro-php-token-ast-scanner",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Natív PHP Tokenizer (`PhpToken::tokenize`) Kód-Audit",
      "en": "[PRO] Native `PhpToken::tokenize()` Static Security Scanner",
      "zh": "[PRO] 原生 `PhpToken::tokenize()` 静态安全扫描器"
    },
    "summary": {
      "hu": "Vizsgálj PHP/Laravel forrásfájlokat a PHP 8 natív `PhpToken::tokenize()` motorjával pontos sorszámokkal, regex-tévesztés nélkül!",
      "en": "Audit PHP/Laravel files using PHP 8's native `PhpToken::tokenize()` engine with exact line numbers and zero regex false positives.",
      "zh": "使用 PHP 8 原生 `PhpToken::tokenize()` 引擎精确扫描源码，携带准确行号且零正则误报。"
    },
    "agenticNote": {
      "hu": "A `PhpToken::tokenize()` azonnal megtalálja a tiltott `env()`, `eval()`, `shell_exec()`, `{!! !!}` és `empty()` hívásokat!",
      "en": "`PhpToken::tokenize()` pinpoints banned `env()`, `shell_exec()`, and `dd()` calls cleanly without matching comments!",
      "zh": "`PhpToken::tokenize()` 精准定位违规 `env()`、`shell_exec()` 与 `dd()`，绝不误报注释内容！"
    },
    "code": "$banned = ['eval', 'shell_exec', 'exec', 'dd', 'env'];\n$findings = [];\nforeach (PhpToken::tokenize($code) as $tok) {\n    if ($tok->is(T_STRING) && in_array($tok->text, $banned, true)) {\n        $findings[] = ['line' => $tok->line, 'symbol' => $tok->text];\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "lexer",
            "v": "native Zend PhpToken::tokenize()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Zend motor saját tokenizere pontosan megkülönbözteti a valódi `T_STRING` azonosítót a `T_COMMENT` kommentektől!",
          "en": "The Zend lexer distinguishes real `T_STRING` identifiers from `T_COMMENT` and string literals automatically!",
          "zh": "Zend 原生词法器自动区分真实标识符与注释或字符串字面量！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "finding",
            "v": "line + symbol reported"
          }
        ],
        "out": [
          "Flagged app/Services/Old.php:14 -> env() outside config/"
        ],
        "explain": {
          "hu": "Ez a könnyű, 0-függőségű motor hajtja az Autonóm Laravel Repo Auditorunkat!",
          "en": "This crisp zero-dependency scanner powers our Autonomous Laravel Repo Auditor!",
          "zh": "这套轻量零依赖扫描引擎直接驱动自主 Laravel 仓库审计智能体！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `PhpToken::tokenize()` mint a `preg_match('/shell_exec/', $code)` kód-audithoz?",
        "en": "Why is `PhpToken::tokenize()` superior to `preg_match('/shell_exec/', $code)` for code auditing?",
        "zh": "为什么 `PhpToken::tokenize()` 比正则匹配更适合做代码安全审计？"
      },
      "opts": [
        {
          "hu": "Megkülönbözteti a valódi PHP kódot a kommentektől/sztringektől és pontos sorszámot ad",
          "en": "Separates real code tokens from comments/strings and provides exact line numbers",
          "zh": "精准区分真实代码与注释字符串，并自带准确行号"
        },
        {
          "hu": "Lefuttatja a kódot",
          "en": "Executes the code",
          "zh": "会执行代码"
        },
        {
          "hu": "Csak Laravelben működik",
          "en": "Laravel only",
          "zh": "仅限 Laravel"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `PhpToken::tokenize()` gyors, biztonságos (statikus) és minden PHP 8+ környezetben beépített.",
        "en": "`PhpToken::tokenize()` is fast, safe (never executes code), and built into every PHP 8+ runtime.",
        "zh": "`PhpToken::tokenize()` 高速、纯静态安全且内置于全部 PHP 8+ 运行时。"
      }
    }
  },
  {
    "id": "54-pro-autonomous-repo-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm PHP & Laravel Repo Auditor",
      "en": "[PRO] Capstone: Autonomous PHP & Laravel Repo Auditor",
      "zh": "[PRO] 终极实战：自主 PHP & Laravel 仓库审计智能体"
    },
    "summary": {
      "hu": "Egyesítsd a `PhpToken::tokenize()` auditot, a `composer audit` CVE ellenőrzést, a Pest Arch teszteket és a `php artisan test && ./vendor/bin/phpstan` önjavító PR kaput!",
      "en": "Unite `PhpToken::tokenize()` scanning, `composer audit`, Pest arch tests, and `php artisan test && ./vendor/bin/phpstan` self-healing!",
      "zh": "融合 `PhpToken::tokenize()` 扫描、`composer audit`、Pest 架构测试与 PHPStan 自修复 PR 门禁。"
    },
    "agenticNote": {
      "hu": "A záró Capstone egyetlen `php artisan audit:repo` paranccsal feltárja a biztonsági/teljesítmény-hibákat, javítást generál, és zöld Pest + PHPStan után PR-t nyit!",
      "en": "One `php artisan audit:repo` command uncovers security & N+1 issues, generates patches, and verifies via Pest + PHPStan!",
      "zh": "一条 `php artisan audit:repo` 全自动揪出安全与性能隐患、生成修复并经 Pest + PHPStan 验真提 PR！"
    },
    "code": "final readonly class AutonomousRepoAuditor {\n    public function audit(string $root): array {\n        $real = realpath($root) ?: throw new RuntimeException('Invalid repo');\n        $issues = $this->scanPhpTokens($real . '/app');\n        $cve = Process::path($real)->timeout(20)->run(['composer', 'audit', '--format=json']);\n        $gate = $this->verifyLaravelRepo($real); // php artisan test && phpstan\n        return ['token_issues' => $issues, 'cve_ok' => $cve->successful(), 'gate_ok' => $gate['ok']];\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "step_1",
            "v": "PhpToken static scan on app/"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kiszűri a `strict_types` hiányát, a tiltott `env()`/`shell_exec()` hívásokat és az `empty()` csapdákat.",
          "en": "Flags missing `strict_types`, out-of-config `env()`, `shell_exec()`, and loose `empty()` bugs.",
          "zh": "扫描缺失 `strict_types`、越界 `env()`、`shell_exec()` 与松散 `empty()` 隐患。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "step_2",
            "v": "composer audit --format=json"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Azonnal ellenőrzi az összes telepített csomag ismert CVE sebezhetőségeit.",
          "en": "Checks every installed package against live CVE security advisories.",
          "zh": "实时核查全部依赖包的已知 CVE 漏洞。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "step_3",
            "v": "php artisan test && phpstan"
          }
        ],
        "out": [
          "Audit complete: 0 token issues, 0 CVEs, Pest + PHPStan GREEN"
        ],
        "explain": {
          "hu": "Csak 100%-osan zöld Pest + PHPStan Level 8 + CVE audit után engedi tovább a PR-t!",
          "en": "Merges only when Pest, PHPStan Level 8, and Composer Audit all pass 100%!",
          "zh": "唯有 Pest、PHPStan 8 级与安全审计全绿方可放行合并！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 3 determinisztikus ellenőrzést egyesíti az Autonóm Laravel Repo Auditor?",
        "en": "Which 3 deterministic checks does the Autonomous Laravel Repo Auditor unite?",
        "zh": "自主 Laravel 仓库审计智能体整合了哪三道确定性防线？"
      },
      "opts": [
        {
          "hu": "`PhpToken` statikus audit + `composer audit` CVE + `php artisan test && phpstan`",
          "en": "`PhpToken` static scan + `composer audit` CVEs + `php artisan test && phpstan`",
          "zh": "`PhpToken` 静态扫描 + `composer audit` CVE + `php artisan test && phpstan`"
        },
        {
          "hu": "Csak manuális szemrevételezés",
          "en": "Manual eyeballing only",
          "zh": "纯人工肉眼检查"
        },
        {
          "hu": "Csak CSS linter",
          "en": "CSS linter only",
          "zh": "仅 CSS 检查"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A többrétegű determinisztikus ellenőrzés teszi az autonóm AI fejlesztést élesben is megbízhatóvá!",
        "en": "Layered deterministic verifiers make autonomous AI engineering production-trustworthy.",
        "zh": "多层确定性验证门禁让自主 AI 工程真正具备生产级可信度。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
