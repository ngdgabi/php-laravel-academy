window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "A híres PHP `empty(0)` csapda",
        "en": "The Classic PHP `empty(0)` Trap",
        "zh": "经典 PHP `empty(0)` 陷阱"
      },
      "prompt": {
        "hu": "Mit ír ki ez a PHP 8.4 kód?",
        "en": "What does this PHP 8.4 snippet output?",
        "zh": "这段 PHP 8.4 代码输出什么？"
      },
      "code": "$temp = 0;\necho ($temp !== null ? 'A' : 'B') . (empty($temp) ? '1' : '2');",
      "options": [
        {
          "hu": "`A1` (`0 !== null` igaz, de `empty(0)` is igaz!)",
          "en": "`A1` (`0 !== null` is true, AND `empty(0)` is ALSO true!)",
          "zh": "`A1`（`0 !== null` 为真，但 `empty(0)` 也为真！）"
        },
        {
          "hu": "`A2`",
          "en": "`A2`",
          "zh": "`A2`"
        },
        {
          "hu": "`B1`",
          "en": "`B1`",
          "zh": "`B1`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Ezért SOHA ne használj `empty()`-t numerikus mérésekre — mindig `$temp !== null`!",
        "en": "That is why you NEVER use `empty()` on numeric readings — always write `$temp !== null`!",
        "zh": "因此数值读数切忌使用 `empty()`，必须写严格 `$temp !== null`！"
      }
    },
    {
      "title": {
        "hu": "`??` vs `?:` operátor `0°C` esetén",
        "en": "`??` vs `?:` on `0°C`",
        "zh": "`0°C` 下 `??` 对比 `?:`"
      },
      "prompt": {
        "hu": "Mit ad eredményül az alábbi sor?",
        "en": "What does the following line print?",
        "zh": "下面这行代码输出什么？"
      },
      "code": "$t = 0;\necho ($t ?? 'OFF') . '|' . ($t ?: 'OFF');",
      "options": [
        {
          "hu": "`0|OFF` (`??` megtartja a 0-t, `?:` eldobja!)",
          "en": "`0|OFF` (`??` keeps `0`, Elvis `?:` drops it!)",
          "zh": "`0|OFF`（`??` 保留 `0`，`?:` 误丢 `0`！）"
        },
        {
          "hu": "`0|0`",
          "en": "`0|0`",
          "zh": "`0|0`"
        },
        {
          "hu": "`OFF|OFF`",
          "en": "`OFF|OFF`",
          "zh": "`OFF|OFF`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `??` csak `null`-ra reagál, míg az Elvis `?:` minden falsy értékre (`0`, `''`, `false`)!",
        "en": "`??` checks `null` only; Elvis `?:` checks falsiness (treating `0` as falsy)!",
        "zh": "`??` 仅检查 `null`，`?:` 检查真值性会把 `0` 当假！"
      }
    },
    {
      "title": {
        "hu": "PHP 8.4 `array_any`",
        "en": "PHP 8.4 `array_any`",
        "zh": "PHP 8.4 `array_any`"
      },
      "prompt": {
        "hu": "Mit ad vissza ez a PHP 8.4 hívás?",
        "en": "What does this PHP 8.4 call return?",
        "zh": "这段 PHP 8.4 调用返回什么？"
      },
      "code": "var_export(array_any([null, 0, null], fn (?int $t): bool => $t !== null));",
      "options": [
        {
          "hu": "`true` (mert a `0` egy érvényes nem-null érték!)",
          "en": "`true` (because `0` is a valid non-null reading!)",
          "zh": "`true`（因为 `0` 是有效的非空读数！）"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `array_any` szigorú predikátummal pontosan észleli az aktív 0°C szenzort.",
        "en": "`array_any` with strict `!== null` cleanly detects the active `0°C` reading.",
        "zh": "搭配严格 `!== null` 的 `array_any` 准确识别在线的 `0°C`。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Weather Capstone PHP 8.4 összeállítása",
        "en": "Assemble the PHP 8.4 Weather Capstone",
        "zh": "拼装 PHP 8.4 气象站实战代码"
      },
      "correctLines": [
        "$active = array_values(array_filter($readings, fn ($r) => $r->tempC !== null));",
        "if ($active === []) return ['status' => 'no_active_sensors', 'winners' => []];",
        "$max = max(array_map(fn ($r) => $r->tempC, $active));",
        "return ['status' => 'ok', 'max_temp_c' => $max, 'winners' => array_values(array_filter($active, fn ($r) => $r->tempC === $max))];"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ],
      "hint": {
        "hu": "Szűrd ki a `null`-okat, védd az üres tömböt `max([])` előtt, számold a maximumot, majd szűrd a győzteseket.",
        "en": "Filter nulls, guard empty array before `max()`, compute `$max`, then collect tied winners.",
        "zh": "先过滤空值，在 `max()` 前守卫空数组，求最大值，再收集所有并列胜者。"
      }
    },
    {
      "title": {
        "hu": "Biztonságos Laravel Transactional Quota",
        "en": "Safe Laravel Transactional Quota Deduction",
        "zh": "安全 Laravel 事务行锁扣减配额"
      },
      "correctLines": [
        "DB::transaction(function () use ($userId, $cost) {",
        "    $w = Wallet::where('user_id', $userId)->lockForUpdate()->firstOrFail();",
        "    if ($w->credits < $cost) throw new ToolBudgetExceeded();",
        "    $w->decrement('credits', $cost);",
        "}, attempts: 3);"
      ],
      "scrambledOrder": [
        3,
        0,
        4,
        1,
        2
      ],
      "hint": {
        "hu": "Indítsd a tranzakciót, zárold a sort `lockForUpdate()`-tel, ellenőrizd az egyenleget, majd csökkentsd.",
        "en": "Start transaction, `lockForUpdate()`, check credits, decrement, close with `attempts: 3`.",
        "zh": "开启事务，行锁查询，校验余额，扣减并配置重试次数。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Laravel Aréna — Octane állapot-szivárgás elkerülése",
        "en": "Laravel Arena — Preventing Octane State Leaks",
        "zh": "Laravel 竞技场 — 防止 Octane 跨请求状态泄漏"
      },
      "prompt": {
        "hu": "FrankenPHP / Octane alatt tárolni szeretnéd az aktuális kérés `TenantContext`-jét. Melyik megoldás biztonságos?",
        "en": "Under FrankenPHP / Octane you need per-request `TenantContext`. Which binding is safe?",
        "zh": "在 FrankenPHP / Octane 下存储单次请求的 `TenantContext`，哪种绑定安全？"
      },
      "options": [
        {
          "hu": "`$this->app->scoped(TenantContext::class, ...)`",
          "en": "`$this->app->scoped(TenantContext::class, ...)`",
          "zh": "`$this->app->scoped(TenantContext::class, ...)`"
        },
        {
          "hu": "`$this->app->singleton(TenantContext::class, ...)` mutálható mezővel",
          "en": "`$this->app->singleton(...)` with mutable properties",
          "zh": "带可变属性的 `singleton(...)`"
        },
        {
          "hu": "`public static string $currentTenant`",
          "en": "`public static string $currentTenant`",
          "zh": "`public static string $currentTenant`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `scoped()` minden kérés végén automatikusan eldobódik Octane-ban, kizárva a bérlők közti szivárgást!",
        "en": "`scoped()` flushes cleanly after every request in Octane, eliminating cross-tenant leaks.",
        "zh": "`scoped()` 每请求结束自动释放，彻底杜绝跨租户泄漏。"
      }
    },
    {
      "title": {
        "hu": "Laravel Aréna — `config:cache` utáni kulcs-olvasás",
        "en": "Laravel Arena — Reading Secrets After `config:cache`",
        "zh": "Laravel 竞技场 — `config:cache` 后的密钥读取"
      },
      "prompt": {
        "hu": "Deploy után (`php artisan optimize`) minden LLM hívás `401 Unauthorized` hibát dob, mert a kulcs `null`. Mi az oka?",
        "en": "After `php artisan optimize`, LLM calls fail with `401` because the API key is `null`. Why?",
        "zh": "执行 `php artisan optimize` 上线后大模型报 401 且密钥为 `null`，根因是什么？"
      },
      "options": [
        {
          "hu": "A Service közvetlenül `env('LLM_KEY')`-t hívott `config('services.llm.key')` helyett",
          "en": "The Service called `env('LLM_KEY')` directly instead of `config('services.llm.key')`",
          "zh": "服务类直接调用了 `env('LLM_KEY')` 而非 `config('services.llm.key')`"
        },
        {
          "hu": "A PHP 8.4 törölte a kulcsot",
          "en": "PHP 8.4 deleted the key",
          "zh": "PHP 8.4 删了密钥"
        },
        {
          "hu": "A Redis megtelt",
          "en": "Redis is full",
          "zh": "Redis 满了"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`env()` kizárólag a `config/*.php` fájlokban használható!",
        "en": "`env()` must ONLY ever appear inside `config/*.php` files!",
        "zh": "`env()` 严禁出现在 `config/*.php` 之外的任何地方！"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router — Hosszú 3-modulú repo audit",
        "en": "Agent Router — 3-Module Repo Audit Workflow",
        "zh": "智能体路由 — 三模块并发仓库审计"
      },
      "scenario": {
        "hu": "A felhasználó elindít egy teljes biztonsági, SQL és architektúra auditot a Dashboardon, és élő haladást szeretne látni.",
        "en": "A user triggers a full security, SQL, and arch audit from the dashboard and wants live progress updates.",
        "zh": "用户在仪表盘触发全量安全、SQL 与架构审计，并希望看到实时进度。"
      },
      "options": [
        {
          "hu": "`Bus::chain([Plan, Bus::batch([Sec, Sql, Arch]), Verify])` + Reverb `PrivateChannel`",
          "en": "`Bus::chain([Plan, Bus::batch([Sec, Sql, Arch]), Verify])` + Reverb `PrivateChannel`",
          "zh": "`Bus::chain([Plan, Bus::batch([Sec, Sql, Arch]), Verify])` + Reverb 私有频道"
        },
        {
          "hu": "Szinkron futtatás egy 5 perces HTTP POST kérésben",
          "en": "Synchronous execution inside a 5-minute HTTP POST",
          "zh": "在 5 分钟 HTTP POST 请求里同步阻塞运行"
        },
        {
          "hu": "Cron óránként",
          "en": "Hourly cron",
          "zh": "每小时定时任务"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Azonnali HTTP válasz, párhuzamos Horizon futtatás és élő Reverb WebSocket visszajelzés!",
        "en": "Instant HTTP response, parallel Horizon execution, and real-time Reverb progress!",
        "zh": "即时响应、Horizon 并发执行加 Reverb 实时进度推送！"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Biztonsági Lab — Fájlolvasó eszköz védelme",
        "en": "MCP Safety Lab — Securing a File-Reader Tool",
        "zh": "MCP 安全实验 — 加固文件读取工具"
      },
      "prompt": {
        "hu": "Az MCP szervered `read_repo_file` eszköze kap egy `$relativePath` paramétert az LLM-től. Hogyan akadályozod meg a `../../.env` kiolvasását?",
        "en": "Your MCP `read_repo_file` tool receives `$relativePath` from an LLM. How do you block `../../.env`?",
        "zh": "MCP 文件读取工具收到大模型传入的 `$relativePath`，如何彻底阻止读取 `../../.env`？"
      },
      "options": [
        {
          "hu": "`realpath()` + `str_starts_with($target, $realRoot . DIRECTORY_SEPARATOR)` + `.env` tiltólista",
          "en": "`realpath()` + `str_starts_with($target, $realRoot . DIRECTORY_SEPARATOR)` + `.env` denylist",
          "zh": "`realpath()` 规范化 + 带分隔符前缀校验 + `.env` 敏感文件黑名单"
        },
        {
          "hu": "Csak `str_replace('../', '', $path)` (kijátszható `....//`-val!)",
          "en": "Only `str_replace('../', '', $path)` (bypassable via `....//`!)",
          "zh": "仅用 `str_replace('../', '', $path)`（可被 `....//` 绕过！）"
        },
        {
          "hu": "Megkérni az LLM-et a promptban",
          "en": "Ask nicely in the prompt",
          "zh": "仅在提示词礼貌叮嘱"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `str_replace` klasszikus biztonsági anti-minta — mindig a kanonikus `realpath()` + gyökér-ellenőrzés a helyes út!",
        "en": "Naive `str_replace` is trivially bypassed; canonical `realpath()` containment is rock-solid.",
        "zh": "简单字符串替换极易绕过，必须使用规范化 `realpath()` 牢笼检查。"
      }
    }
  ]
};
