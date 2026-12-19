window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "01-strict-types-php84",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Modern PHP 8.4 és `declare(strict_types=1)`",
      "en": "Modern PHP 8.4 & `declare(strict_types=1)`",
      "zh": "现代 PHP 8.4 与 `declare(strict_types=1)` 严格类型"
    },
    "summary": {
      "hu": "Kezdj minden PHP 8.4 fájlt `declare(strict_types=1);` utasítással, hogy elkerüld a csendes típuskonverziókat.",
      "en": "Start every PHP 8.4 file with `declare(strict_types=1);` to eliminate silent type coercion bugs.",
      "zh": "在每个 PHP 8.4 文件首行开启 `declare(strict_types=1);`，彻底杜绝隐式类型转换缺陷。"
    },
    "agenticNote": {
      "hu": "A `strict_types=1` és PHPStan level 8+ együtt szigorú típus-visszacsatolást ad az AI kódoló ágenseknek!",
      "en": "`strict_types=1` paired with PHPStan level 8+ gives coding agents crisp static type guardrails.",
      "zh": "`strict_types=1` 搭配 PHPStan 8 级为编码智能体提供强静态类型防线。"
    },
    "code": "<?php\ndeclare(strict_types=1);\n\nfunction toFahrenheit(int $tempC): float {\n    return round($tempC * 9 / 5 + 32, 1);\n}\necho \"Hill: \" . toFahrenheit(-7) . \"°F\\n\";",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "strict_types",
            "v": "1 (no silent string->int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `declare(strict_types=1);` megakadályozza, hogy `\"-7\"` szöveg észrevétlenül `int`-té alakuljon.",
          "en": "`declare(strict_types=1);` rejects passing `\"-7\"` where an `int` is required.",
          "zh": "`declare(strict_types=1);` 禁止将字符串隐式强转为整型。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "signature",
            "v": "(int) -> float"
          }
        ],
        "out": [
          "Hill: 19.4°F"
        ],
        "explain": {
          "hu": "A modern PHP 8.4 tiszta paraméter- és visszatérési típusokkal biztonságos, gyors kódot ad.",
          "en": "Modern PHP 8.4 enforces typed parameters and return values cleanly at runtime and in PHPStan.",
          "zh": "现代 PHP 8.4 在运行期与 PHPStan 中均严格校验入参与返回类型。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit akadályoz meg a `declare(strict_types=1);` a fájl elején?",
        "en": "What does `declare(strict_types=1);` prevent at the top of a PHP file?",
        "zh": "文件顶部声明 `declare(strict_types=1);` 能阻止什么？"
      },
      "opts": [
        {
          "hu": "A skalár típusok csendes, automatikus átalakítását függvényhívásokkor",
          "en": "Silent coercive scalar type conversions on function calls",
          "zh": "函数调用时的静默隐式标量类型转换"
        },
        {
          "hu": "Az osztályok létrehozását",
          "en": "Class instantiation",
          "zh": "类实例化"
        },
        {
          "hu": "A JSON kódolást",
          "en": "JSON encoding",
          "zh": "JSON 编码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szigorú módban `TypeError` dobódik eltérő skalár típusnál — pontosan erre van szükség megbízható backendeknél.",
        "en": "Strict mode raises `TypeError` immediately on scalar mismatches.",
        "zh": "严格模式下类型不匹配即刻抛出 `TypeError`，大幅提升后端可靠性。"
      }
    }
  },
  {
    "id": "02-null-vs-zero-strict",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Szigorú `!== null` vs az `empty(0)` csapda!",
      "en": "Strict `!== null` vs the Infamous `empty(0)` Bug!",
      "zh": "严格 `!== null` 与经典 `empty(0)` 陷阱！"
    },
    "summary": {
      "hu": "Értsd meg, miért tekinti a PHP `empty(0)`-t igaznak, és miért KÖTELEZŐ `!== null` a Weather szenzoroknál!",
      "en": "Learn why PHP's `empty(0)` returns `true` and why strict `!== null` is mandatory for sensor readings!",
      "zh": "理解为何 PHP 的 `empty(0)` 返回 `true`，并坚持用严格 `!== null` 区分 `0°C` 与离线！"
    },
    "agenticNote": {
      "hu": "A PHP történelmének egyik legismertebb hibája az `empty($temp)` vagy `!$temp` használata `0°C` esetén — tanítsd meg az `AGENTS.md`-ben a szigorú `!== null`-t!",
      "en": "Using `empty($temp)` or `if ($temp)` silently drops `0°C` — ban loose truthiness in your `AGENTS.md`!",
      "zh": "用 `empty($temp)` 或 `if ($temp)` 会误丢真实 `0°C` 读数，务必在 `AGENTS.md` 禁止松散真值判断！"
    },
    "code": "<?php\ndeclare(strict_types=1);\n\n$hill = 0;\n$lake = null;\nvar_dump($hill !== null); // true (0°C is ONLINE!)\nvar_dump($lake !== null); // false (OFFLINE)\nvar_dump(empty($hill));   // DANGER: true for 0!",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "$hill !== null",
            "v": "true (0°C kept!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szigorú `!== null` (és `=== null`) pontosan elválasztja a `0°C`-ot az offline `null`-tól.",
          "en": "Strict `!== null` cleanly separates genuine `0°C` from offline `null`.",
          "zh": "严格 `!== null` 精准区隔真实 `0°C` 与离线 `null`。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "empty(0)",
            "v": "true (TRAP!)"
          }
        ],
        "out": [
          "bool(true)",
          "bool(false)",
          "bool(true)"
        ],
        "explain": {
          "hu": "Az `empty(0)` ÉS az `empty(\"0\")` is `true`-t ad PHP-ben! Soha ne használd `empty()`-t numerikus mérésekre!",
          "en": "Both `empty(0)` and `empty(\"0\")` return `true` in PHP! Never use `empty()` on numeric values!",
          "zh": "PHP 中 `empty(0)` 与 `empty(\"0\")` 都返回 `true`！数值判断切忌用 `empty()`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza PHP-ben az `empty(0)` kifejezés?",
        "en": "What does `empty(0)` return in PHP?",
        "zh": "PHP 中 `empty(0)` 返回什么？"
      },
      "opts": [
        {
          "hu": "`true` (ezért sosem szabad `empty()`-vel tesztelni, hogy van-e 0°C mérés!)",
          "en": "`true` (so NEVER use `empty()` to check if a 0°C reading exists!)",
          "zh": "`true`（因此绝不能用 `empty()` 判断 0°C 读数是否存在！）"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj mindig szigorú `$temp !== null` vagy `is_int($temp)` ellenőrzést!",
        "en": "Always write strict `$temp !== null` or `is_int($temp)`.",
        "zh": "一律使用严格 `$temp !== null` 或 `is_int($temp)`。"
      }
    }
  },
  {
    "id": "03-match-expressions",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`match` kifejezések: szigorú (`===`) összehasonlítás",
      "en": "`match` Expressions: Strict (`===`) Value Dispatch",
      "zh": "`match` 表达式：严格全等分发"
    },
    "summary": {
      "hu": "Cseréld le a hibára hajlamos `switch` (laza `==` + `break`) blokkokat modern, értéket visszaadó `match`-re.",
      "en": "Replace error-prone `switch` (loose `==` + fallthrough) with strict, value-returning `match` expressions.",
      "zh": "用严格全等且返回值的 `match` 表达式取代易漏 `break` 的老式 `switch`。"
    },
    "agenticNote": {
      "hu": "MCP tool-routerben a `match ($toolName)` nem esik át másik ágra, és ismeretlen eszköznél `UnhandledMatchError`-t dob vagy tiszta `default` hibát ad.",
      "en": "In MCP routers, `match ($toolName)` prevents accidental fallthrough and cleanly handles unknown tools.",
      "zh": "在 MCP 工具路由器中，`match` 杜绝穿透缺陷并优雅捕获未知工具。"
    },
    "code": "function classify(?int $temp): string {\n    return match (true) {\n        $temp === null => 'offline',\n        $temp < 0      => 'freezing',\n        $temp === 0    => 'zero_point',\n        default        => 'above_zero',\n    };\n}\necho classify(0) . \" / \" . classify(null);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "comparison",
            "v": "strict === (no fallthrough)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `match` szigorú `===` összehasonlítást használ és nincs szükség `break`-re.",
          "en": "`match` always uses strict `===` identity and never falls through.",
          "zh": "`match` 始终执行严格 `===` 比对，且无需 `break`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "output",
            "v": "zero_point / offline"
          }
        ],
        "out": [
          "zero_point / offline"
        ],
        "explain": {
          "hu": "A `0` és `null` kristálytisztán külön ágra fut.",
          "en": "`0` and `null` cleanly resolve to distinct branches.",
          "zh": "`0` 与 `null` 泾渭分明地命中各自结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen összehasonlítást használ a PHP `match` kifejezés a `switch`-csel ellentétben?",
        "en": "Which comparison semantics does PHP `match` use compared to `switch`?",
        "zh": "相比老式 `switch`，PHP `match` 使用哪种比较语义？"
      },
      "opts": [
        {
          "hu": "Szigorú (`===`) összehasonlítást, átesés (fallthrough) nélkül",
          "en": "Strict identity (`===`) with no fallthrough",
          "zh": "严格全等（`===`）且无穿透"
        },
        {
          "hu": "Laza (`==`) összehasonlítást",
          "en": "Loose (`==`) comparison",
          "zh": "松散相等（`==`）"
        },
        {
          "hu": "Regex egyezést",
          "en": "Regex matching",
          "zh": "正则匹配"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A laza `switch` esetén `0 == 'foo'` régen meglepetést okozott; a `match` 100%-ban szigorú.",
        "en": "`match` eliminates every loose-equality quirk of legacy `switch`.",
        "zh": "`match` 彻底消灭传统 `switch` 的松散比较隐患。"
      }
    }
  },
  {
    "id": "04-readonly-dto-promotion",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Readonly DTO osztályok és Constructor Property Promotion",
      "en": "Readonly DTO Classes & Constructor Promotion",
      "zh": "Readonly 数据传输对象与构造函数属性提升"
    },
    "summary": {
      "hu": "Írj tömör, megváltoztathatatlan értékobjektumokat egyetlen konstruktorral és elnevezett argumentumokkal.",
      "en": "Author concise immutable DTOs with `readonly class`, promoted properties, and named arguments.",
      "zh": "用 `readonly class`、属性提升与命名参数编写极简不可变 DTO。"
    },
    "agenticNote": {
      "hu": "A `readonly class` DTO-k tökéletes szerződések MCP tool bemenetek és LLM strukturált válaszok számára.",
      "en": "`readonly class` DTOs form clean, self-documenting contracts for MCP tool inputs and LLM outputs.",
      "zh": "`readonly class` DTO 为 MCP 入参与大模型结构化输出提供自文档化强契约。"
    },
    "code": "final readonly class SensorReading {\n    public function __construct(\n        public string $station,\n        public ?int $tempC,\n    ) {}\n}\n\n$lake = new SensorReading(station: 'Lake', tempC: null);\necho $lake->station . ': ' . ($lake->tempC ?? 'OFFLINE');",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "class",
            "v": "final readonly (immutable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `readonly class` minden tulajdonságot megváltoztathatatlanná tesz létrehozás után.",
          "en": "`readonly class` makes every property immutable after construction.",
          "zh": "`readonly class` 确保对象构造后所有属性不可篡改。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "named_args",
            "v": "station: 'Lake', tempC: null"
          }
        ],
        "out": [
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "Az elnevezett argumentumok és a `??` null-coalescing operátor kizárólag `null` esetén lépnek életbe (a `0` marad `0`!).",
          "en": "Named arguments aid clarity and `??` only falls back on `null` (preserving `0`!).",
          "zh": "命名参数清晰明了，`??` 仅在 `null` 时回退，完好保留 `0`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza PHP-ben a `0 ?? 'OFFLINE'` kifejezés?",
        "en": "What does `0 ?? 'OFFLINE'` evaluate to in PHP?",
        "zh": "PHP 中 `0 ?? 'OFFLINE'` 求值结果是什么？"
      },
      "opts": [
        {
          "hu": "`0` (mert a `??` CSAK `null` vagy nem létező kulcs esetén ad alapértéket)",
          "en": "`0` (because `??` falls back ONLY on `null` or unset)",
          "zh": "`0`（`??` 仅在 `null` 或未定义时回退）"
        },
        {
          "hu": "`'OFFLINE'`",
          "en": "`'OFFLINE'`",
          "zh": "`'OFFLINE'`"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `??` biztonságos `0`-val szemben — szemben a veszélyes `0 ?: 'OFFLINE'` Elvis-operátorral, ami `'OFFLINE'`-t adna!",
        "en": "`??` preserves `0`, whereas the Elvis operator `0 ?: 'OFFLINE'` would wrongly yield `'OFFLINE'`!",
        "zh": "`??` 安全保留 `0`，而 `0 ?: 'OFFLINE'` 会误判为 `'OFFLINE'`！"
      }
    }
  },
  {
    "id": "05-backed-enums",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Backed Enumok és típusos állapotgépek",
      "en": "Backed Enums & Domain State Machines",
      "zh": "Backed Enum 枚举与领域状态机"
    },
    "summary": {
      "hu": "Cseréld le a bűvös sztringeket (`'queued'`, `'running'`) típusos `enum JobStatus: string` osztályokra metódusokkal!",
      "en": "Replace magic strings with `enum JobStatus: string` featuring `tryFrom()` and rich domain methods.",
      "zh": "用带方法与 `tryFrom()` 的强类型 `enum` 取代脆弱魔法字符串。"
    },
    "agenticNote": {
      "hu": "A `JobStatus::tryFrom($llmString)` biztonságosan `null`-t ad hibás LLM sztringre kivétel nélkül!",
      "en": "`JobStatus::tryFrom($llmValue)` cleanly returns `null` when an LLM emits an invalid status string.",
      "zh": "当大模型输出非法状态字符串时，`tryFrom()` 安全返回 `null` 而不抛异常。"
    },
    "code": "enum SensorStatus: string {\n    case Online = 'online';\n    case Offline = 'offline';\n    public function isAlert(): bool { return $this === self::Offline; }\n}\n\n$s = SensorStatus::tryFrom('offline');\necho $s?->isAlert() ? 'ALERT' : 'OK';",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "enum",
            "v": "string-backed enum"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A backed enumok közvetlenül JSON-ba és Laravel Eloquent modellekbe kasztolhatók (`casts()`).",
          "en": "Backed enums cast natively into Laravel Eloquent models and JSON responses.",
          "zh": "Backed Enum 可直接映射至 Laravel Eloquent 字段与 JSON 序列化。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "nullsafe",
            "v": "$s?->isAlert() => true"
          }
        ],
        "out": [
          "ALERT"
        ],
        "explain": {
          "hu": "A nullsafe `?->` operátor megelőzi a hibát, ha a `tryFrom` érvénytelen sztring miatt `null`-t adott.",
          "en": "The nullsafe `?->` operator guards cleanly when `tryFrom()` returns `null`.",
          "zh": "空安全运算符 `?->` 在 `tryFrom()` 返回 `null` 时平滑短路。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség az `Enum::from('bad')` és az `Enum::tryFrom('bad')` között?",
        "en": "What is the difference between `Enum::from('bad')` and `Enum::tryFrom('bad')`?",
        "zh": "`Enum::from('bad')` 与 `Enum::tryFrom('bad')` 有何区别？"
      },
      "opts": [
        {
          "hu": "`from` `ValueError`-t dob; `tryFrom` `null`-t ad vissza",
          "en": "`from` throws `ValueError`; `tryFrom` safely returns `null`",
          "zh": "`from` 抛出 `ValueError`；`tryFrom` 安全返回 `null`"
        },
        {
          "hu": "Fordítva",
          "en": "The opposite",
          "zh": "相反"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Külső API és LLM bemenetekhez mindig a `tryFrom()` a biztonságos választás.",
        "en": "Always reach for `tryFrom()` when validating external API or LLM outputs.",
        "zh": "校验外部 API 与大模型输出时首选 `tryFrom()`。"
      }
    }
  },
  {
    "id": "06-php84-array-find",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "PHP 8.4 Újdonság: `array_find`, `array_any`, `array_all`",
      "en": "PHP 8.4 Built-Ins: `array_find`, `array_any` & `array_all`",
      "zh": "PHP 8.4 原生新函数：`array_find`、`array_any` 与 `array_all`"
    },
    "summary": {
      "hu": "Használd a PHP 8.4 új, korán-megálló tömb-kereső függvényeit `foreach` boilerplate nélkül!",
      "en": "Use PHP 8.4's new short-circuiting `array_find`, `array_any`, and `array_all` functions natively.",
      "zh": "使用 PHP 8.4 原生短路数组检索函数，告别繁琐 `foreach` 样板。"
    },
    "agenticNote": {
      "hu": "Tiszta, deklaratív gyűjtemény-kezelés nulla külső csomaggal, azonnali korai kilépéssel nagy listákon!",
      "en": "Clean, short-circuiting collection predicates built right into PHP 8.4 core.",
      "zh": "PHP 8.4 内核原生短路断言，大列表性能极佳且代码精炼。"
    },
    "code": "$readings = [\n    new SensorReading('Hill', -7),\n    new SensorReading('Park', 0),\n    new SensorReading('Lake', null),\n];\n$hasOnline = array_any($readings, fn($r) => $r->tempC !== null);\n$firstZero = array_find($readings, fn($r) => $r->tempC === 0);\necho $hasOnline ? $firstZero->station : 'NONE';",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "php_8_4",
            "v": "array_any -> true (short-circuit)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `array_any` az első találatnál azonnal megáll és `true`-t ad vissza!",
          "en": "`array_any` stops on the very first match without scanning the rest of the array.",
          "zh": "`array_any` 命中首项立即短路返回 `true`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "firstZero",
            "v": "SensorReading('Park', 0)"
          }
        ],
        "out": [
          "Park"
        ],
        "explain": {
          "hu": "Az `array_find` visszaadja az első illeszkedő elemet (vagy `null`-t, ha nincs találat).",
          "en": "`array_find` returns the first matching element or `null` if none matched.",
          "zh": "`array_find` 返回首个匹配项，未命中时返回 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a PHP 8.4 `array_find($arr, $cb)` ha egyetlen elem sem felel meg a feltételnek?",
        "en": "What does PHP 8.4's `array_find($arr, $cb)` return when no element matches?",
        "zh": "PHP 8.4 `array_find` 未找到匹配项时返回什么？"
      },
      "opts": [
        {
          "hu": "`null`",
          "en": "`null`",
          "zh": "`null`"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws an exception",
          "zh": "抛出异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mind a 4 új PHP 8.4 függvény (`array_find`, `array_find_key`, `array_any`, `array_all`) modern, tiszta API-t ad.",
        "en": "PHP 8.4 adds `array_find`, `array_find_key`, `array_any`, and `array_all` natively.",
        "zh": "PHP 8.4 原生新增 `array_find`、`array_find_key`、`array_any` 与 `array_all`。"
      }
    }
  },
  {
    "id": "07-php84-property-hooks",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "PHP 8.4 Property Hooks és Aszimmetrikus Láthatóság",
      "en": "PHP 8.4 Property Hooks & Asymmetric Visibility",
      "zh": "PHP 8.4 属性钩子与非对称可见性"
    },
    "summary": {
      "hu": "Érvényesíts domain szabályokat közvetlenül a tulajdonságon `set` hookkal és `public private(set)` láthatósággal!",
      "en": "Enforce domain invariants right on properties using PHP 8.4 `get`/`set` hooks and `public private(set)`.",
      "zh": "利用 PHP 8.4 属性 `get`/`set` 钩子与 `public private(set)` 封装领域不变量。"
    },
    "agenticNote": {
      "hu": "A `public private(set) int $steps = 0` engedi, hogy bárki olvassa az ágens lépésszámát, de csak maga az osztály növelheti!",
      "en": "`public private(set) int $steps = 0` lets callers read agent step counts while only the class mutates them!",
      "zh": "`public private(set)` 允许外部只读智能体步数，仅类内部可安全修改！"
    },
    "code": "class AgentBudget {\n    public private(set) int $steps = 0;\n    public string $label {\n        get => \"Step {$this->steps}/5\";\n    }\n    public function advance(): void {\n        if ($this->steps >= 5) throw new RuntimeException('Budget exceeded');\n        $this->steps++;\n    }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "php_8_4",
            "v": "public private(set)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A PHP 8.4 aszimmetrikus láthatóság megszünteti a felesleges `getSteps()` getter metódusokat!",
          "en": "PHP 8.4 asymmetric visibility eliminates boilerplate `getSteps()` getters cleanly!",
          "zh": "PHP 8.4 非对称可见性彻底告别繁琐的 `getSteps()` 样板方法！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "virtual_hook",
            "v": "computed $label property"
          }
        ],
        "out": [
          "Step 1/5"
        ],
        "explain": {
          "hu": "A virtuális `get =>` property hook minden olvasáskor friss értéket számít nulla mező-duplikációval.",
          "en": "The virtual `get =>` hook computes fresh values dynamically with zero stale state.",
          "zh": "虚拟 `get =>` 钩子每次读取动态计算，零状态不一致。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a `public private(set) int $steps` deklaráció PHP 8.4-ben?",
        "en": "What does `public private(set) int $steps` mean in PHP 8.4?",
        "zh": "PHP 8.4 中 `public private(set) int $steps` 表示什么？"
      },
      "opts": [
        {
          "hu": "Bárhonnan olvasható (`public`), de csak az osztályon belülről írható (`private`)",
          "en": "Readable anywhere (`public`), writable only inside the class (`private`)",
          "zh": "任意位置可读（`public`），仅类内部可写（`private`）"
        },
        {
          "hu": "Csak privát olvasás",
          "en": "Private read only",
          "zh": "仅私有可读"
        },
        {
          "hu": "Konstans",
          "en": "A compile constant",
          "zh": "编译常量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a PHP 8.4 egyik legnagyobb kényelmi és kapszulázási újítása!",
        "en": "Asymmetric visibility is one of PHP 8.4's flagship encapsulation upgrades.",
        "zh": "非对称可见性是 PHP 8.4 最受欢迎的封装升级特性。"
      }
    }
  },
  {
    "id": "08-attributes-reflection",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "PHP 8 Attribútumok (#[Tool]) deklaratív MCP eszközökhöz",
      "en": "PHP 8 Attributes (`#[McpTool]`) for Declarative Routing",
      "zh": "PHP 8 注解属性（`#[McpTool]`）声明式工具注册"
    },
    "summary": {
      "hu": "Jelölj meg metódusokat natív `#[McpTool]` attribútumokkal és olvasd ki belőlük automatikusan az MCP JSON sémát.",
      "en": "Annotate methods with native `#[McpTool]` attributes to auto-discover tools and schemas via Reflection.",
      "zh": "用原生 `#[McpTool]` 属性标注方法，通过反射自动发现并生成 MCP 工具契约。"
    },
    "agenticNote": {
      "hu": "Az attribútumok egyetlen forrásból (Single Source of Truth) generálják a Laravel/MCP eszközkatalógust!",
      "en": "Native attributes act as a single source of truth for MCP tool discovery and parameter schemas.",
      "zh": "原生属性实现单一数据源，自动生成 MCP 工具清单与参数模式。"
    },
    "code": "#[Attribute(Attribute::TARGET_METHOD)]\nfinal readonly class McpTool {\n    public function __construct(public string $name, public string $desc) {}\n}\n\nclass WeatherTools {\n    #[McpTool(name: 'warmest_station', desc: 'Find warmest online sensor')]\n    public function warmest(array $readings): ?array { return null; }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "target",
            "v": "Attribute::TARGET_METHOD"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `#[Attribute]` natív PHP 8 nyelvi elem — szemben a törékeny régi `@docblock` kommentekkel.",
          "en": "Native `#[Attribute]` metadata is type-checked by PHP itself, replacing fragile docblock comments.",
          "zh": "原生 `#[Attribute]` 由语言引擎直接校验，取代脆弱的旧注释注解。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "discovered",
            "v": "warmest_station"
          }
        ],
        "out": [
          "Registered MCP tool: warmest_station"
        ],
        "explain": {
          "hu": "A `ReflectionClass` induláskor automatikusan összegyűjti az összes `#[McpTool]` metódust.",
          "en": "Reflection discovers every `#[McpTool]` handler automatically at boot.",
          "zh": "启动时反射自动扫描并注册所有 `#[McpTool]` 处理器。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobbak a PHP 8 `#[Attribute]` metaadatok a régi `@annotation` docblock kommenteknél?",
        "en": "Why are PHP 8 `#[Attribute]` declarations better than legacy `@annotation` docblocks?",
        "zh": "为什么 PHP 8 `#[Attribute]` 优于旧式 `@annotation` 注释？"
      },
      "opts": [
        {
          "hu": "Valódi PHP osztályok: típusellenőrzöttek, IDE-támogatottak és natív Reflection API-val olvashatók",
          "en": "They are real typed PHP classes with IDE support and native Reflection API",
          "zh": "是真正的强类型 PHP 类，具备原生反射 API 与完善 IDE 检查"
        },
        {
          "hu": "Gyorsabb HTML-t adnak",
          "en": "Faster HTML",
          "zh": "HTML 更快"
        },
        {
          "hu": "Nem kell hozzájuk PHP 8",
          "en": "Works in PHP 5",
          "zh": "PHP 5 也支持"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Laravel 12 és a Symfony is széles körben használja őket útvonalakhoz, policykhez és AI toolokhoz.",
        "en": "Laravel 12 and Symfony rely heavily on native attributes across routing, DI, and AI tooling.",
        "zh": "Laravel 12 与 Symfony 在路由、依赖注入和 AI 工具中广泛采用原生属性。"
      }
    }
  },
  {
    "id": "09-interfaces-di-container",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Interfészek és a Laravel Service Container (DI)",
      "en": "Interfaces & the Laravel Service Container (DI)",
      "zh": "接口契约与 Laravel 依赖注入容器"
    },
    "summary": {
      "hu": "Csatolj le LLM providereket (`LlmClientInterface`) és cseréld őket tisztán tesztben vagy konfigurációban.",
      "en": "Decouple LLM providers behind `LlmClientInterface` and swap implementations via Laravel's Service Container.",
      "zh": "通过 `LlmClientInterface` 解耦大模型实现，在容器与测试中无缝替换。"
    },
    "agenticNote": {
      "hu": "Tesztben `FakeLlmClient`, lokálisan `LmStudioClient`, élesben `OpenAiClient` — ugyanazzal az ágens-kóddal!",
      "en": "Bind `FakeLlmClient` in Pest tests, `LmStudioClient` locally, and `OpenAiClient` in prod with zero code changes.",
      "zh": "一套业务代码在单测绑定 Fake、本地连 LM Studio、生产切云端大模型。"
    },
    "code": "interface LlmClient {\n    public function complete(string $prompt): string;\n}\n\n// In AppServiceProvider::register():\n$this->app->bind(LlmClient::class, fn() => new LmStudioClient(config('ai.url')));",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "contract",
            "v": "LlmClient interface"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az ágens csak az `LlmClient` interfészt ismeri, nem a konkrét HTTP klienst.",
          "en": "Your agent depends strictly on `LlmClient`, never a concrete vendor SDK.",
          "zh": "智能体只依赖抽象接口，绝不硬编码具体厂商 SDK。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "di",
            "v": "auto-wired by Laravel container"
          }
        ],
        "out": [
          "Bound LlmClient -> LmStudioClient"
        ],
        "explain": {
          "hu": "A Laravel konténer konstruktor-injektálással automatikusan átadja a megfelelő implementációt.",
          "en": "Laravel's container auto-injects the bound client into every controller, job, and MCP service.",
          "zh": "Laravel 容器自动将其注入控制器、队列任务与 MCP 服务。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő előnye az `LlmClient` interfész Laravel Service Container-ben történő kötésének?",
        "en": "What is the key benefit of binding `LlmClient` in Laravel's Service Container?",
        "zh": "在 Laravel 服务容器中绑定 `LlmClient` 接口的最大好处是什么？"
      },
      "opts": [
        {
          "hu": "Determinisztikus fake/mock tesztelés és egyszerű provider-csere üzleti kód módosítása nélkül",
          "en": "Deterministic fake testing and effortless provider swaps without changing business logic",
          "zh": "无需改业务逻辑即可做确定性单测与无缝切换大模型供应商"
        },
        {
          "hu": "Megszünteti az adatbázist",
          "en": "Removes database",
          "zh": "省去数据库"
        },
        {
          "hu": "Gyorsítja a CSS-t",
          "en": "Speeds up CSS",
          "zh": "加速 CSS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Dependency Injection a tiszta, tesztelhető Laravel 12 alkalmazások gerince.",
        "en": "Dependency Injection is the backbone of clean, testable Laravel 12 architecture.",
        "zh": "依赖注入是整洁、可测试 Laravel 12 架构的脊梁。"
      }
    }
  },
  {
    "id": "10-pest-phpstan-gates",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Pest Tesztelés és PHPStan Level 8+ Statikus Elemzés",
      "en": "Pest Testing & PHPStan Level 8+ Static Analysis",
      "zh": "Pest 优雅测试与 PHPStan 8 级静态分析"
    },
    "summary": {
      "hu": "Állíts fel szigorú `php artisan test && ./vendor/bin/phpstan` minőségi kaput minden PR és ágens-módosítás elé!",
      "en": "Enforce `php artisan test && ./vendor/bin/phpstan` as a strict verification gate for humans and agents.",
      "zh": "用 `php artisan test && ./vendor/bin/phpstan` 为团队与编码智能体建立铁壁验证门禁。"
    },
    "agenticNote": {
      "hu": "A Larastan (PHPStan Laravelhez) még futtatás előtt elkapja a nullable `?int` hibákat, hiányzó Eloquent mezőket és hibás visszatérési típusokat!",
      "en": "Larastan catches nullable `?int` mistakes and invalid Eloquent column accesses before code ever runs!",
      "zh": "Larastan 在运行前就能精准捕获可空 `?int` 误用与不存在的 Eloquent 字段！"
    },
    "code": "<?php\nit('keeps 0°C distinct from offline null', function () {\n    $res = Weather::warmest([\n        new SensorReading('Hill', 0),\n        new SensorReading('Park', -4),\n        new SensorReading('Lake', null),\n    ]);\n    expect($res?->station)->toBe('Hill')\n        ->and($res?->tempC)->toBe(0);\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "runner",
            "v": "Pest PHP (php artisan test)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Pest tiszta, olvasható `expect()->toBe()` állításokat kínál szigorú (`===`) egyenlőséggel.",
          "en": "Pest's `expect()->toBe()` asserts strict `===` identity with clear failure diffs.",
          "zh": "Pest 的 `toBe()` 默认执行严格 `===` 断言并输出清晰失败对比。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "result",
            "v": "PASS + PHPStan 0 errors"
          }
        ],
        "out": [
          "PASS Tests\\Unit\\WeatherTest (0.04s)",
          "[OK] No errors (PHPStan Level 8)"
        ],
        "explain": {
          "hu": "A Pest + PHPStan kombináció azonnali, determinisztikus önjavító jelet ad minden kódoló ágensnek.",
          "en": "Pest + PHPStan together provide an ultra-reliable self-healing verifier loop.",
          "zh": "Pest 叠加 PHPStan 构成极可靠的自动化自修复验证闭环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz a `./vendor/bin/phpstan` (Larastan) a `php artisan test` mellett?",
        "en": "What does `./vendor/bin/phpstan` (Larastan) verify alongside `php artisan test`?",
        "zh": "除 `php artisan test` 外，`./vendor/bin/phpstan` 额外校验什么？"
      },
      "opts": [
        {
          "hu": "Statikus típusbiztonságot, nullable kezelést és Eloquent metódusokat futtatás nélkül",
          "en": "Static type safety, nullable guards, and Eloquent property/method validity without executing code",
          "zh": "无需运行代码即可静态核验类型安全、空值防护与 Eloquent 字段方法"
        },
        {
          "hu": "CSS stílusokat",
          "en": "CSS styles",
          "zh": "CSS 样式"
        },
        {
          "hu": "Szerver pinget",
          "en": "Server ping",
          "zh": "服务器延迟"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Level 8+ PHPStan elkapja a legtöbb LLM által generált null- és típus-hibát másodpercek alatt.",
        "en": "PHPStan Level 8+ catches subtle LLM nullability and type mistakes in seconds.",
        "zh": "PHPStan 8 级可在数秒内拦下大模型常见的空值与类型缺陷。"
      }
    }
  },
  {
    "id": "11-generators-lazy-collections",
    "num": 11,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Generátorok (`yield`) és Laravel `LazyCollection`",
      "en": "Generators (`yield`) & Laravel `LazyCollection`",
      "zh": "生成器（`yield`）与 Laravel `LazyCollection`"
    },
    "summary": {
      "hu": "Olvass be milliós CSV/JSONL naplókat konstans ~2 MB RAM-mal `yield` generátorokkal.",
      "en": "Stream million-line CSV or JSONL files in constant ~2 MB RAM using PHP generators and `LazyCollection`.",
      "zh": "用 PHP 生成器与 `LazyCollection` 以恒定 ~2 MB 内存流式处理百万行日志。"
    },
    "agenticNote": {
      "hu": "RAG dokumentum-feldolgozásnál a `LazyCollection` megakadályozza a PHP `Allowed memory size exhausted` hibát!",
      "en": "`LazyCollection` keeps large RAG document chunkers well below PHP's memory limit.",
      "zh": "RAG 文档切片时使用 `LazyCollection` 可彻底杜绝 PHP 内存耗尽报错。"
    },
    "code": "function streamLines(string $path): Generator {\n    $fh = fopen($path, 'rb');\n    try {\n        while (($line = fgets($fh)) !== false) yield trim($line);\n    } finally { fclose($fh); }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "ram",
            "v": "1 line in memory (O(1))"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `yield` soronként adja át az adatot a fogyasztónak anélkül, hogy betöltené a teljes fájlt a memóriába.",
          "en": "`yield` emits one line at a time without loading the full file into RAM.",
          "zh": "`yield` 逐行产出数据，无需将整份大文件载入内存。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "cleanup",
            "v": "finally closes handle"
          }
        ],
        "out": [
          "Streamed 250,000 lines using 1.8 MB RAM"
        ],
        "explain": {
          "hu": "A `finally` blokk korai `break` esetén is biztosan lezárja a fájl-leírót.",
          "en": "`finally` guarantees the file handle closes even when the consumer breaks early.",
          "zh": "`finally` 确保消费者提前 `break` 时文件句柄也能可靠关闭。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `LazyCollection` / `yield` generátort használni `file_get_contents()` helyett 1 GB-os fájlhoz?",
        "en": "Why use a `yield` generator / `LazyCollection` instead of `file_get_contents()` for a 1 GB file?",
        "zh": "处理 1 GB 文件时为何要用 `yield` 生成器而非 `file_get_contents()`？"
      },
      "opts": [
        {
          "hu": "Konstans O(1) memóriával, soronként dolgozza fel OOM nélkül",
          "en": "Processes line-by-line in O(1) RAM without exhausting PHP memory_limit",
          "zh": "以 O(1) 恒定内存逐行流式处理，绝不触发内存溢出"
        },
        {
          "hu": "Tömöríti a fájlt",
          "en": "Compresses the file",
          "zh": "压缩文件"
        },
        {
          "hu": "Párhuzamosítja a CPU-t",
          "en": "Runs on GPU",
          "zh": "在 GPU 运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Laravel `Model::cursor()` is PHP generátorra épül a milliós táblák biztonságos bejárásához!",
        "en": "Laravel's `Model::cursor()` uses generators under the hood for constant-memory DB scans!",
        "zh": "Laravel 的 `Model::cursor()` 底层同样依托生成器实现恒定内存遍历！"
      }
    }
  },
  {
    "id": "12-json-validate-flags",
    "num": 12,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Biztonságos JSON: `json_validate()` és `JSON_THROW_ON_ERROR`",
      "en": "Safe JSON: `json_validate()` & `JSON_THROW_ON_ERROR`",
      "zh": "安全 JSON：`json_validate()` 与异常严格模式"
    },
    "summary": {
      "hu": "Ellenőrizd a JSON érvényességét tömb-allokáció nélkül `json_validate()`-tel, és mindig adj meg `JSON_THROW_ON_ERROR`-t!",
      "en": "Validate raw JSON without building arrays via `json_validate()`, and always pass `JSON_THROW_ON_ERROR`.",
      "zh": "用 `json_validate()` 零数组分配预检 JSON，并始终启用 `JSON_THROW_ON_ERROR`。"
    },
    "agenticNote": {
      "hu": "Az alapértelmezett `json_decode` hiba esetén csendben `null`-t ad vissza — a `JSON_THROW_ON_ERROR` azonnal tiszta `JsonException`-t dob az ágensnek!",
      "en": "Bare `json_decode` silently returns `null` on syntax errors — `JSON_THROW_ON_ERROR` gives agents crisp `JsonException` feedback!",
      "zh": "默认 `json_decode` 出错会静默返回 `null`，开启 `JSON_THROW_ON_ERROR` 立即抛出清晰 `JsonException`！"
    },
    "code": "function decodeRpc(string $raw): array {\n    if (!json_validate($raw, depth: 32)) {\n        throw new InvalidArgumentException('Malformed JSON-RPC frame');\n    }\n    return json_decode($raw, associative: true, depth: 32, flags: JSON_THROW_ON_ERROR);\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "depth_cap",
            "v": "max depth 32 (anti-DoS)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `json_validate($raw, depth: 32)` memóriaigényes tömbépítés nélkül utasítja el a hibás vagy mélyen beágyazott JSON-t.",
          "en": "`json_validate` rejects malformed or deeply nested JSON bombs without allocating PHP arrays.",
          "zh": "`json_validate` 无需构建数组即可拦截畸形或深层嵌套 JSON 炸弹。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "flags",
            "v": "JSON_THROW_ON_ERROR"
          }
        ],
        "out": [
          "Decoded valid JSON-RPC payload"
        ],
        "explain": {
          "hu": "Soha nincs csendes `null` hiba — minden parszolási hiba pontos kivételt dob.",
          "en": "Eliminates silent `null` decode failures permanently.",
          "zh": "彻底杜绝静默 `null` 解码陷阱。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `JSON_THROW_ON_ERROR` zászló `json_decode`/`json_encode` hívásoknál?",
        "en": "Why should you always pass `JSON_THROW_ON_ERROR` to `json_decode` and `json_encode`?",
        "zh": "为什么 `json_decode`/`json_encode` 必须传递 `JSON_THROW_ON_ERROR`？"
      },
      "opts": [
        {
          "hu": "Hogy hibás JSON esetén azonnal `JsonException`-t dobjon csendes `null`/`false` helyett",
          "en": "Raises a clear `JsonException` instead of silently returning `null`/`false`",
          "zh": "出错时立即抛出清晰 `JsonException`，而非静默返回 `null`/`false`"
        },
        {
          "hu": "Hogy szépítse a JSON-t",
          "en": "Pretty-prints JSON",
          "zh": "美化缩进"
        },
        {
          "hu": "Hogy kihagyja a null mezőket",
          "en": "Strips nulls",
          "zh": "删除空字段"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "PHPStan-nel is ellenőrizheted, hogy egyetlen `json_decode` se maradjon `JSON_THROW_ON_ERROR` nélkül.",
        "en": "PHPStan rules can enforce `JSON_THROW_ON_ERROR` across your entire repo.",
        "zh": "可配置 PHPStan 规则在全仓库强制执行 `JSON_THROW_ON_ERROR`。"
      }
    }
  },
  {
    "id": "13-composer-psr4-autoload",
    "num": 13,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Composer, PSR-4 Autoloading és lockfile biztonság",
      "en": "Composer, PSR-4 Autoloading & `composer audit`",
      "zh": "Composer、PSR-4 自动加载与供应链安全审计"
    },
    "summary": {
      "hu": "Szervezd a névtereket PSR-4 szerint és futtass `composer audit`-ot minden CI pipeline-ban.",
      "en": "Organize namespaces cleanly with PSR-4 and run `composer audit` in every CI pipeline.",
      "zh": "按 PSR-4 规范组织命名空间，并在每次 CI 中运行 `composer audit` 排查 CVE 漏洞。"
    },
    "agenticNote": {
      "hu": "A `composer audit --format=json` közvetlen bemenetet ad az Autonóm Repo Auditor ágens számára a sebezhető csomagokhoz!",
      "en": "`composer audit --format=json` feeds vulnerability advisories straight into your Autonomous Repo Auditor!",
      "zh": "`composer audit --format=json` 将依赖漏洞告警直接接入自主仓库审计智能体！"
    },
    "code": "{\n  \"name\": \"ngd/laravel-agent\",\n  \"require\": { \"php\": \"^8.4\", \"laravel/framework\": \"^12.0\" },\n  \"autoload\": { \"psr-4\": { \"App\\\\\": \"app/\" } },\n  \"scripts\": { \"check\": [\"@php artisan test\", \"phpstan analyse\", \"composer audit\"] }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "psr4",
            "v": "App\\Services\\McpAgent -> app/Services/McpAgent.php"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A PSR-4 egyértelmű 1-az-1 fájl-névtér leképezést ad — manuális `require` nélkül.",
          "en": "PSR-4 maps namespaces 1-to-1 to filesystem paths with zero manual `require` lines.",
          "zh": "PSR-4 实现命名空间与文件路径一一映射，告别手工 `require`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "script",
            "v": "composer check"
          }
        ],
        "out": [
          "Tests PASS · PHPStan OK · 0 vulnerabilities"
        ],
        "explain": {
          "hu": "A `composer check` egyetlen parancsban egyesíti a tesztet, típusellenőrzést és CVE auditot.",
          "en": "`composer check` bundles unit tests, static analysis, and CVE auditing into one gate.",
          "zh": "`composer check` 一站式聚合单测、静态分析与 CVE 安全审计。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz a `composer audit` parancs?",
        "en": "What does `composer audit` check?",
        "zh": "`composer audit` 命令检查什么？"
      },
      "opts": [
        {
          "hu": "Ismert biztonsági sebezhetőségeket (CVE) a telepített csomagokban",
          "en": "Known security advisories (CVEs) in installed dependencies",
          "zh": "已安装依赖包中的已知安全漏洞（CVE）"
        },
        {
          "hu": "Szintaktikai hibákat",
          "en": "PHP syntax errors",
          "zh": "PHP 语法错误"
        },
        {
          "hu": "Adatbázis indexeket",
          "en": "Database indexes",
          "zh": "数据库索引"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Beépített Composer parancs, amely nulla extra eszközzel védi a projekt ellátási láncát.",
        "en": "Built directly into Composer for zero-friction supply-chain security.",
        "zh": "Composer 内置命令，零额外工具守护供应链安全。"
      }
    }
  },
  {
    "id": "14-http-pool-concurrency",
    "num": 14,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Párhuzamos HTTP kérések: Laravel `Http::pool()`",
      "en": "Concurrent API Fan-Out with Laravel `Http::pool()`",
      "zh": "并发 API 扇出：Laravel `Http::pool()`"
    },
    "summary": {
      "hu": "Kérdezz le egyszerre több szenzor-API-t vagy LLM végpontot nem-blokkoló `Http::pool()` segítségével.",
      "en": "Fan out across multiple sensor APIs or LLM endpoints concurrently via `Http::pool()`.",
      "zh": "用 `Http::pool()` 并发调用多路传感器或大模型接口，成倍缩短响应耗时。"
    },
    "agenticNote": {
      "hu": "3 egymást követő 400 ms-os eszköz-hívás 1200 ms; `Http::pool()`-lal mindössze ~410 ms!",
      "en": "Three sequential 400 ms tool calls take 1.2s; `Http::pool()` finishes all three in ~410 ms!",
      "zh": "三路串行 400ms 工具调用需 1.2 秒，`Http::pool()` 并发仅需约 410ms！"
    },
    "code": "$responses = Http::pool(fn (Pool $pool) => [\n    $pool->as('hill')->timeout(2)->get('https://sensors.local/hill'),\n    $pool->as('park')->timeout(2)->get('https://sensors.local/park'),\n    $pool->as('lake')->timeout(2)->get('https://sensors.local/lake'),\n]);\n$lakeTemp = $responses['lake']->successful() ? $responses['lake']->json('temp_c') : null;",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "concurrency",
            "v": "3 async cURL multi handles"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Http::pool()` a Guzzle/cURL multi-handle rétegen egyszerre indítja el mindhárom kérést.",
          "en": "`Http::pool()` dispatches all three requests simultaneously over async cURL multi.",
          "zh": "`Http::pool()` 底层基于异步 cURL multi 同时发出三路请求。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "resilience",
            "v": "failed sensor -> null"
          }
        ],
        "out": [
          "hill=-7, park=-2, lake=null (410ms total)"
        ],
        "explain": {
          "hu": "Ha a `lake` időtúllépéssel elbukik, őszintén `null` lesz, a másik kettő eredménye pedig megmarad!",
          "en": "If `lake` times out, it maps cleanly to `null` while `hill` and `park` succeed!",
          "zh": "`lake` 超时时安全映射为 `null`，丝毫不影响另外两路结果！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `->timeout(2)` korlátot tenni minden `Http::pool()` kérésre?",
        "en": "Why set `->timeout(2)` on every request inside `Http::pool()`?",
        "zh": "为何要为 `Http::pool()` 内每路请求设置 `->timeout(2)`？"
      },
      "opts": [
        {
          "hu": "Hogy egy beragadt végpont ne tartsa fel a teljes párhuzamos pool befejezését",
          "en": "So one hung upstream endpoint cannot stall the entire concurrent pool",
          "zh": "防止单路卡死的远端接口拖慢整个并发池"
        },
        {
          "hu": "Hogy gyorsítsa a DNS-t",
          "en": "Speeds up DNS",
          "zh": "加速 DNS"
        },
        {
          "hu": "Különben nem fut párhuzamosan",
          "en": "Required for concurrency",
          "zh": "并发必需参数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szűk timeout + `successful()` ellenőrzés = hibatűrő párhuzamos ágens tool-fanout.",
        "en": "Tight timeouts plus `successful()` checks keep parallel agent tools rock-solid.",
        "zh": "严格超时配合 `successful()` 校验让并发工具扇出稳如磐石。"
      }
    }
  },
  {
    "id": "15-collections-pipelines",
    "num": 15,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Laravel Collections: Tiszta funkcionális adatfolyamok",
      "en": "Laravel Collections: Fluent Functional Pipelines",
      "zh": "Laravel Collection：流畅函数式数据管道"
    },
    "summary": {
      "hu": "Láncolj `reject`, `sortByDesc`, `values` és `first` műveleteket kifejező, olvasható adattranszformációvá.",
      "en": "Compose `reject`, `sortByDesc`, and `first` into expressive, bug-free data pipelines.",
      "zh": "流畅组合 `reject`、`sortByDesc` 与 `first` 构建无缺陷数据转换管道。"
    },
    "agenticNote": {
      "hu": "Mindig használj szigorú `fn($s) => $s->tempC === null` predikátumot `filter()` helyett — a paraméter nélküli `filter()` kiszűrné a `0°C`-ot!",
      "en": "Always pass an explicit `fn($s) => $s->tempC === null` to `reject()` — bare `filter()` would drop `0°C`!",
      "zh": "务必显式传入 `$s->tempC === null`，无参 `filter()` 会误删 `0°C`！"
    },
    "code": "$warmest = collect($readings)\n    ->reject(fn (SensorReading $r): bool => $r->tempC === null)\n    ->sortByDesc('tempC')\n    ->first();",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "reject",
            "v": "only tempC === null dropped"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `reject(fn($r) => $r->tempC === null)` megőrzi a `0°C`-t és eldobja az offline `null`-t.",
          "en": "`reject(fn($r) => $r->tempC === null)` drops offline `null`s while keeping `0°C` intact.",
          "zh": "`reject` 仅剔除离线 `null`，完整保留 `0°C` 读数。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "first",
            "v": "SensorReading('Park', -2) or null"
          }
        ],
        "out": [
          "Park (-2°C)"
        ],
        "explain": {
          "hu": "Üres kollekció (teljes áramszünet) esetén a `first()` tisztán `null`-lal tér vissza.",
          "en": "On total outage (empty collection), `first()` cleanly returns `null`.",
          "zh": "全站离线时 `first()` 优雅返回 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a paraméter nélküli `collect([0, -4, null])->filter()` hívás hőmérsékletekre?",
        "en": "Why is calling bare `collect([0, -4, null])->filter()` dangerous on temperatures?",
        "zh": "对温度集合调用无参 `collect([0, -4, null])->filter()` 为何危险？"
      },
      "opts": [
        {
          "hu": "Mert a paraméter nélküli `filter()` minden hamis értéket töröl — beleértve a `0°C`-ot is!",
          "en": "Bare `filter()` drops all falsy values — deleting genuine `0°C` readings!",
          "zh": "无参 `filter()` 会过滤全部假值，把真实 `0°C` 读数一并误删！"
        },
        {
          "hu": "Mert hibát dob",
          "en": "Throws an error",
          "zh": "会报错"
        },
        {
          "hu": "Mert megfordítja a listát",
          "en": "Reverses the list",
          "zh": "反转列表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig írd ki expliciten: `->filter(fn (?int $t): bool => $t !== null)`!",
        "en": "Always write explicit `->filter(fn (?int $t): bool => $t !== null)`!",
        "zh": "务必显式写 `->filter(fn (?int $t): bool => $t !== null)`！"
      }
    }
  },
  {
    "id": "16-exceptions-domain-errors",
    "num": 16,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Domain Kivételek és Strukturált JSON Hibaválaszok",
      "en": "Domain Exceptions & Structured API Error Envelopes",
      "zh": "领域异常体系与结构化 JSON 错误信封"
    },
    "summary": {
      "hu": "Definiálj típusos kivételeket, amelyek automatikusan tiszta RFC 7807 / MCP JSON hibává renderelődnek.",
      "en": "Define typed domain exceptions that render cleanly into structured JSON or MCP error envelopes.",
      "zh": "定义强类型领域异常，在边界处自动渲染为标准 JSON/MCP 错误响应。"
    },
    "agenticNote": {
      "hu": "Soha ne szivárogtass nyers SQL stack trace-t az ágensnek vagy végfelhasználónak — alakítsd át típusos hibakódra!",
      "en": "Never leak raw SQL stack traces to agents or users — translate them into crisp typed error codes.",
      "zh": "绝不向智能体或终端用户泄露原始 SQL 堆栈，统一映射为结构化错误码。"
    },
    "code": "final class ToolBudgetExceeded extends DomainException {\n    public function render(): JsonResponse {\n        return response()->json(['error' => 'budget_exceeded', 'message' => $this->getMessage()], 429);\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "exception",
            "v": "ToolBudgetExceeded"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Laravel automatikusan felismeri a `render()` metódussal rendelkező kivételeket!",
          "en": "Laravel automatically invokes `render()` on domain exceptions when they reach the HTTP boundary!",
          "zh": "Laravel 自动调用领域异常上的 `render()` 方法统一输出响应！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": "429 JSON error"
          }
        ],
        "out": [
          "429 {\"error\":\"budget_exceeded\"}"
        ],
        "explain": {
          "hu": "Nincs szükség ismétlődő `try/catch` blokkokra minden controllerben.",
          "en": "Eliminates repetitive `try/catch` boilerplate across every controller.",
          "zh": "彻底免除每个控制器里重复编写 `try/catch`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik metódust hívja meg a Laravel automatikusan egy egyedi Exception osztályon HTTP válasz generálásához?",
        "en": "Which method does Laravel automatically invoke on a custom Exception class to generate an HTTP response?",
        "zh": "Laravel 会自动调用自定义异常类的哪个方法来生成 HTTP 响应？"
      },
      "opts": [
        {
          "hu": "`render()`",
          "en": "`render()`",
          "zh": "`render()`"
        },
        {
          "hu": "`toHtml()`",
          "en": "`toHtml()`",
          "zh": "`toHtml()`"
        },
        {
          "hu": "`catch()`",
          "en": "`catch()`",
          "zh": "`catch()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `render()` és a `report()` egyetlen osztályba fogja össze a kivétel megjelenítését és naplózását.",
        "en": "`render()` and `report()` cleanly encapsulate presentation and telemetry on the exception itself.",
        "zh": "`render()` 与 `report()` 让异常自身优雅封装响应与上报逻辑。"
      }
    }
  },
  {
    "id": "17-process-facade-safe",
    "num": 17,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Biztonságos CLI futtatás: Laravel `Process::run([...])`",
      "en": "Safe Subprocess Execution: Laravel `Process::run([...])`",
      "zh": "安全子进程调用：Laravel `Process::run([...])`"
    },
    "summary": {
      "hu": "Futtass `git`, `phpstan` és `artisan` parancsokat tömb-argumentummal, `timeout`-tal és `Process::fake()` teszteléssel.",
      "en": "Invoke CLI binaries with array arguments, hard timeouts, and `Process::fake()` unit tests.",
      "zh": "用数组参数、硬超时和 `Process::fake()` 零注入执行外部 CLI 工具。"
    },
    "agenticNote": {
      "hu": "A `Process::timeout(10)->run(['git', 'status', '--porcelain'])` tömb-forma megkerüli a shellt — nulla parancsinjekció!",
      "en": "Passing an array to `Process::run([...])` bypasses the shell, preventing command injection completely!",
      "zh": "向 `Process::run([...])` 传数组绕过 Shell 解析，彻底杜绝命令注入！"
    },
    "code": "$result = Process::path($repoDir)\n    ->timeout(15)\n    ->run(['./vendor/bin/phpstan', 'analyse', '--error-format=json']);\n\nif ($result->failed()) {\n    return ['ok' => false, 'diagnostics' => mb_substr($result->output(), 0, 2000)];\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "argv",
            "v": "array form (shell-safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Tömb átadásánál a Symfony Process / Laravel Process közvetlenül `execve`-vel futtat, shell-értelmezés nélkül.",
          "en": "Array arguments execute directly without invoking `/bin/sh`.",
          "zh": "数组形式直接执行目标二进制，不经 `/bin/sh` 解释。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "bounded",
            "v": "truncated <= 2000 chars"
          }
        ],
        "out": [
          "phpstan OK (exit 0)"
        ],
        "explain": {
          "hu": "A `Process::fake()` segítségével a teljes önjavító ágens tesztelhető külső parancs futtatása nélkül is!",
          "en": "`Process::fake()` lets Pest verify your entire self-healing loop deterministically in milliseconds.",
          "zh": "配合 `Process::fake()` 可在毫秒内离线测完整个自修复循环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `Process::run(['rg', '--', $term])` a `Process::run(\"rg $term\")` sztringnél?",
        "en": "Why is `Process::run(['rg', '--', $term])` safer than `Process::run(\"rg $term\")`?",
        "zh": "为何数组形式 `Process::run(['rg', '--', $term])` 比字符串拼接更安全？"
      },
      "opts": [
        {
          "hu": "Nem futtat shellt, így a `$term`-ben lévő `; rm -rf` nem hajtódik végre parancsként",
          "en": "Bypasses the shell so `; rm -rf` inside `$term` cannot execute as commands",
          "zh": "不经过 Shell，`$term` 中的 `; rm -rf` 绝不会被当作命令执行"
        },
        {
          "hu": "Gyorsabb a hálózat",
          "en": "Faster network",
          "zh": "网络更快"
        },
        {
          "hu": "Több RAM-ot ad",
          "en": "Uses more RAM",
          "zh": "分配更多内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Soha ne fűzz felhasználói vagy LLM bemenetet shell parancs-sztringbe!",
        "en": "Never interpolate user or LLM strings into shell commands.",
        "zh": "严禁把用户或大模型输入直接拼接进 Shell 命令字符串！"
      }
    }
  },
  {
    "id": "18-concurrency-defer-laravel12",
    "num": 18,
    "track": "modern_php84",
    "tier": "free",
    "title": {
      "hu": "Laravel 12 `Concurrency::run()` és `defer()`",
      "en": "Laravel 12 `Concurrency::run()` & Post-Response `defer()`",
      "zh": "Laravel 12 原生 `Concurrency::run()` 与响应后 `defer()`"
    },
    "summary": {
      "hu": "Futtass párhuzamos PHP feladatokat `Concurrency::run()`-nal, és tolj háttér-auditot a HTTP válasz utánra `defer()`-rel!",
      "en": "Run parallel PHP tasks via `Concurrency::run()` and offload telemetry after sending the response with `defer()`.",
      "zh": "用 `Concurrency::run()` 并行执行计算，并用 `defer()` 将审计上报推迟到响应发出之后。"
    },
    "agenticNote": {
      "hu": "A `defer(fn() => AgentAudit::log(...))` azonnal visszaadja a választ a felhasználónak, majd a háttérben rögzíti a telemetriát!",
      "en": "`defer()` replies to the user instantaneously and writes agent telemetry right after the response flushes!",
      "zh": "`defer()` 立即向用户返回响应，随后在后台完成智能体遥测落盘！"
    },
    "code": "[$stats, $alerts] = Concurrency::run([\n    fn () => SensorReading::whereNotNull('temp_c')->max('temp_c'),\n    fn () => Alert::active()->count(),\n]);\n\ndefer(fn () => AgentAudit::record('dashboard_viewed', $stats));",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "parallel",
            "v": "2 concurrent tasks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Laravel `Concurrency::run()` párhuzamos folyamatokban vagy forkokban futtatja a független műveleteket.",
          "en": "`Concurrency::run()` executes independent closures concurrently and returns results in order.",
          "zh": "`Concurrency::run()` 并发执行多个独立闭包并按顺序返回结果。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "deferred",
            "v": "runs after HTTP response sent"
          }
        ],
        "out": [
          "Response sent in 18ms; audit flushed post-response"
        ],
        "explain": {
          "hu": "A `defer()` nem növeli a felhasználó által érzékelt válaszidőt, mégis garantáltan lefut.",
          "en": "`defer()` keeps user latency tiny while ensuring post-request bookkeeping still executes.",
          "zh": "`defer()` 不增加用户感知延迟，同时保证善后逻辑可靠执行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor hajtódik végre a Laravel `defer(fn() => ...)` függvénybe adott kód?",
        "en": "When does a callback registered with Laravel's `defer(fn() => ...)` run?",
        "zh": "Laravel 中 `defer(fn() => ...)` 注册的回调何时执行？"
      },
      "opts": [
        {
          "hu": "Közvetlenül azután, hogy a HTTP válasz elküldésre került a kliensnek",
          "en": "Right after the HTTP response has been sent to the client",
          "zh": "在 HTTP 响应已经发送给客户端之后立即执行"
        },
        {
          "hu": "A kérés előtt",
          "en": "Before the request",
          "zh": "请求之前"
        },
        {
          "hu": "Másnap éjfélkor",
          "en": "At midnight",
          "zh": "次日零点"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Könnyűsúlyú alternatíva gyors naplózáshoz és metrikákhoz teljes queue worker nélkül.",
        "en": "A lightweight alternative for fast telemetry without spinning up a full queue job.",
        "zh": "轻量级日志与指标上报的理想选择，无需额外队列开销。"
      }
    }
  },
  {
    "id": "19-eloquent-eager-loading",
    "num": 19,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "Eloquent ORM, N+1 védelem (`preventLazyLoading`) és Casts",
      "en": "Eloquent ORM, `preventLazyLoading()` & Enum Casts",
      "zh": "Eloquent ORM、防 N+1 门禁与 Enum 字段转换"
    },
    "summary": {
      "hu": "Tiltsd le a rejtett N+1 lekérdezéseket `Model::preventLazyLoading()` segítségével és használj típusos `casts()`-ot.",
      "en": "Ban hidden N+1 queries globally with `Model::preventLazyLoading()` and type-safe `casts()`.",
      "zh": "全局开启 `Model::preventLazyLoading()` 根治 N+1 查询，并配置强类型 `casts()`。"
    },
    "agenticNote": {
      "hu": "A `Model::shouldBeStrict()` fejlesztésben és CI tesztben azonnal elbuktat minden N+1 vagy elgépelt attribútumú ágens-kódot!",
      "en": "`Model::shouldBeStrict()` makes Pest fail immediately if an agent introduces an N+1 query or typoed column!",
      "zh": "开启 `Model::shouldBeStrict()` 后，智能体一旦引入 N+1 或拼错字段，单测立即红灯拦截！"
    },
    "code": "// AppServiceProvider::boot()\nModel::shouldBeStrict(!app()->isProduction());\n\n$stations = Station::query()\n    ->with(['latestReading'])\n    ->whereHas('latestReading', fn ($q) => $q->whereNotNull('temp_c'))\n    ->get();",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "strict",
            "v": "prevents N+1 & silent attribute discard"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Model::shouldBeStrict()` egyszerre kapcsolja be a lazy-loading tiltást, a hiányzó attribútum hibát és a mass-assignment védelmet!",
          "en": "`Model::shouldBeStrict()` prevents lazy loading, silently discarding attributes, and accessing missing columns!",
          "zh": "`Model::shouldBeStrict()` 一键禁止隐式懒加载、静默丢弃字段与访问不存在属性！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "queries",
            "v": "2 queries total (0 N+1)"
          }
        ],
        "out": [
          "Loaded 50 stations in 2 SQL queries"
        ],
        "explain": {
          "hu": "A `with(['latestReading'])` 51 helyett mindössze 2 SQL lekérdezéssel tölti be az összes állomást.",
          "en": "`with(['latestReading'])` loads 50 stations in 2 SQL queries instead of 51.",
          "zh": "`with()` 将 51 次查询压减为 2 次批量查询。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kapcsol be a `Model::shouldBeStrict(!app()->isProduction())` Laravelben?",
        "en": "What does `Model::shouldBeStrict(!app()->isProduction())` enable in Laravel?",
        "zh": "`Model::shouldBeStrict(!app()->isProduction())` 在开发与测试中启用什么？"
      },
      "opts": [
        {
          "hu": "Megtiltja a rejtett N+1 lazy loadingot, a nem létező oszlop olvasást és a csendes fillable eldobást",
          "en": "Throws on N+1 lazy loading, missing attribute reads, and silently discarded fillable fields",
          "zh": "对 N+1 懒加载、读取不存在列以及静默丢弃字段立即抛异常"
        },
        {
          "hu": "Kikapcsolja az SQL-t",
          "en": "Disables SQL",
          "zh": "关闭 SQL"
        },
        {
          "hu": "Titkosítja a táblákat",
          "en": "Encrypts tables",
          "zh": "加密表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden modern Laravel 12 projekt alapbeállítása — óriási segítség AI-asszisztált fejlesztéshez.",
        "en": "Essential baseline for every Laravel 12 app and AI-assisted coding workflow.",
        "zh": "现代 Laravel 12 与 AI 辅助开发的必备黄金配置。"
      }
    }
  },
  {
    "id": "20-form-requests-validation",
    "num": 20,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "Form Request Validáció és Policy Jogosultságkezelés",
      "en": "Form Request Validation & Authorization Policies",
      "zh": "FormRequest 校验与 Policy 细粒度授权"
    },
    "summary": {
      "hu": "Különítsd el a bemeneti validációt és jogosultság-ellenőrzést dedikált `FormRequest` osztályokba.",
      "en": "Keep controllers thin by isolating validation and policy checks inside typed `FormRequest` classes.",
      "zh": "将参数校验与权限策略收口到独立 `FormRequest` 类，保持控制器极致精简。"
    },
    "agenticNote": {
      "hu": "A `['temp_c' => ['nullable', 'integer', 'between:-90,65']]` szabály elfogadja az offline `null`-t és a `0°C`-t is, de elutasítja a `\"abc\"`-t!",
      "en": "`['temp_c' => ['nullable', 'integer', 'between:-90,65']]` accepts offline `null` and `0°C` while rejecting invalid inputs!",
      "zh": "`nullable|integer|between:-90,65` 精准放行离线 `null` 与 `0°C`，同时拒绝越界脏数据！"
    },
    "code": "final class StoreReadingRequest extends FormRequest {\n    public function authorize(): bool { return $this->user()?->can('record-telemetry') ?? false; }\n    public function rules(): array {\n        return [\n            'station' => ['required', 'string', 'max:32'],\n            'temp_c'  => ['nullable', 'integer', 'between:-90,65'],\n        ];\n    }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "auth",
            "v": "Gate/Policy fail-closed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a felhasználó nem jogosult, a Laravel azonnal `403 Forbidden` választ küld, még a validáció előtt.",
          "en": "Unauthorized callers receive `403 Forbidden` before validation or controller code even runs.",
          "zh": "未授权调用在进入业务逻辑前即被 `403` 拦截。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "rule",
            "v": "nullable + integer + [-90, 65]"
          }
        ],
        "out": [
          "Validated: station=Lake, temp_c=null"
        ],
        "explain": {
          "hu": "A `$request->validated()` kizárólag a validált mezőket adja vissza — teljes mass-assignment védelem!",
          "en": "`$request->validated()` strips every unvalidated extra key automatically.",
          "zh": "`$request->validated()` 自动剔除未声明的多余字段，杜绝越权赋值。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `$request->validated()`-et használni `$request->all()` helyett?",
        "en": "Why must you pass `$request->validated()` instead of `$request->all()` to models?",
        "zh": "向模型写数据时为何应使用 `$request->validated()` 而非 `$request->all()`？"
      },
      "opts": [
        {
          "hu": "Csak a szabályokban engedélyezett és ellenőrzött mezőket tartalmazza",
          "en": "Returns strictly the validated allowlisted keys, preventing mass-assignment",
          "zh": "仅返回白名单且已通过校验的字段，防范批量赋值漏洞"
        },
        {
          "hu": "JSON-t ad vissza",
          "en": "Returns JSON string",
          "zh": "返回 JSON 字符串"
        },
        {
          "hu": "Gyorsabb 10x",
          "en": "10x faster",
          "zh": "快 10 倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez zárja be az olyan támadásokat, mint az `is_admin: true` becsempészése a kérésbe.",
        "en": "Stops attackers from smuggling extra fields like `is_admin: true` into updates.",
        "zh": "彻底杜绝恶意请求夹带 `is_admin: true` 等越权字段。"
      }
    }
  },
  {
    "id": "21-queues-jobs-horizon",
    "num": 21,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "Laravel Queues, `ShouldBeUnique` és Horizon",
      "en": "Laravel Queues, `ShouldBeUnique` & Horizon Retries",
      "zh": "Laravel 异步队列、`ShouldBeUnique` 防重与 Horizon"
    },
    "summary": {
      "hu": "Futtass hosszú AI ágens-elemzéseket megbízható háttér-munkákban exponenciális backoff-fal és idempotens egyediséggel.",
      "en": "Offload slow AI agent runs to queued jobs with exponential `backoff()`, `tries`, and `ShouldBeUnique`.",
      "zh": "将耗时 AI 任务下沉至队列，配置指数退避重试与 `ShouldBeUnique` 防重入。"
    },
    "agenticNote": {
      "hu": "A `ShouldBeUnique` garantálja, hogy ugyanarra a repóra ne induljon el két párhuzamos, drága LLM audit-job!",
      "en": "`ShouldBeUnique` prevents users from triggering duplicate costly LLM audits on the same repository.",
      "zh": "`ShouldBeUnique` 防止对同一仓库重复触发昂贵的大模型审计任务。"
    },
    "code": "final class RunRepoAudit implements ShouldQueue, ShouldBeUnique {\n    use Queueable;\n    public int $tries = 3;\n    public function __construct(public readonly string $repoId) {}\n    public function uniqueId(): string { return $this->repoId; }\n    public function backoff(): array { return [5, 20, 60]; }\n    public function handle(RepoAuditor $auditor): void { $auditor->run($this->repoId); }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "unique",
            "v": "atomic lock per repoId"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `uniqueId()` atomi cache-zárral megelőzi a duplikált jobokat.",
          "en": "`uniqueId()` acquires an atomic lock so duplicate dispatches for the same repo are ignored.",
          "zh": "`uniqueId()` 通过原子锁屏蔽同一仓库的重复入队。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "backoff",
            "v": "5s -> 20s -> 60s"
          }
        ],
        "out": [
          "Dispatched RunRepoAudit(repo-42) on queue 'agents'"
        ],
        "explain": {
          "hu": "Ha az LLM API átmenetileg 429-et ad, a job 5, 20, majd 60 mp múlva újrapróbálkozik.",
          "en": "Transient LLM 429 rate limits retry cleanly after 5s, 20s, and 60s.",
          "zh": "遭遇上游限流自动按 5s、20s、60s 退避重试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik interfész akadályozza meg, hogy ugyanazzal az azonosítóval két példány kerüljön a Laravel sorba?",
        "en": "Which interface prevents duplicate instances of a job with the same ID from entering the queue?",
        "zh": "哪个接口可阻止相同 ID 的重复任务进入 Laravel 队列？"
      },
      "opts": [
        {
          "hu": "`ShouldBeUnique`",
          "en": "`ShouldBeUnique`",
          "zh": "`ShouldBeUnique`"
        },
        {
          "hu": "`ShouldBroadcast`",
          "en": "`ShouldBroadcast`",
          "zh": "`ShouldBroadcast`"
        },
        {
          "hu": "`Serializable`",
          "en": "`Serializable`",
          "zh": "`Serializable`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Különösen értékes AI/LLM joboknál, ahol minden felesleges újrafuttatás valódi tokenköltséggel jár.",
        "en": "Essential for LLM jobs where duplicate runs burn real API dollars.",
        "zh": "对于按 Token 计费的大模型任务，防重入能直接节省真金白银。"
      }
    }
  },
  {
    "id": "22-bus-batch-fanout",
    "num": 22,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "`Bus::batch()` párhuzamos Multi-Agent munkacsomagok",
      "en": "Parallel Multi-Agent Fan-Out with `Bus::batch()`",
      "zh": "`Bus::batch()` 并行多智能体批处理编排"
    },
    "summary": {
      "hu": "Indíts 10 független ágens-feladatot párhuzamosan és futtass összesítő `then()` callbacket, amint mind kész!",
      "en": "Dispatch parallel agent jobs with `Bus::batch()` and trigger a `then()` synthesizer once every worker completes.",
      "zh": "用 `Bus::batch()` 并行分发多个工作智能体，全员完成后自动触发 `then()` 汇总回调。"
    },
    "agenticNote": {
      "hu": "Tökéletes Map-Reduce multi-agent minta Laravelben: minden modul párhuzamosan auditálódik, majd egy összefoglaló job elkészíti a PR jelentést!",
      "en": "Ideal Map-Reduce multi-agent pattern: parallel module auditors followed by one synthesizer job.",
      "zh": "经典 Map-Reduce 多智能体模式：各模块并行审计，最终由汇总任务生成完整报告。"
    },
    "code": "Bus::batch([\n    new AuditModuleJob('app/Services'),\n    new AuditModuleJob('app/Http'),\n    new AuditModuleJob('database/migrations'),\n])->then(function (Batch $batch) {\n    SynthesizeReportJob::dispatch($batch->id);\n})->allowFailures()->dispatch();",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fan_out",
            "v": "3 parallel Horizon workers"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 3 job párhuzamosan fut a worker poolban, valós idejű haladás-százalékkal (`$batch->progress()`).",
          "en": "All 3 jobs execute concurrently across workers with built-in `$batch->progress()` tracking.",
          "zh": "三个子任务并发运行并自带实时进度百分比追踪。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "fan_in",
            "v": "then() triggers synthesizer"
          }
        ],
        "out": [
          "Batch 100% -> SynthesizeReportJob dispatched"
        ],
        "explain": {
          "hu": "Az `allowFailures()` engedi, hogy egy részleges hiba ellenére a többi modul eredménye elkészüljön.",
          "en": "`allowFailures()` ensures partial results still synthesize if one sub-task hits an error.",
          "zh": "`allowFailures()` 确保单子任务失败不丢弃其余已完成模块的审计成果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor fut le a `Bus::batch([...])->then(fn($batch) => ...)` callback?",
        "en": "When does the `then()` callback on a Laravel `Bus::batch()` execute?",
        "zh": "Laravel `Bus::batch()` 的 `then()` 回调何时触发？"
      },
      "opts": [
        {
          "hu": "Amikor a köteg összes jobja sikeresen lefutott",
          "en": "Once all jobs in the batch have completed successfully",
          "zh": "当批次内所有子任务均成功完成后"
        },
        {
          "hu": "Az első job előtt",
          "en": "Before the first job",
          "zh": "首个任务前"
        },
        {
          "hu": "Minden egyes job után",
          "en": "After every single job",
          "zh": "每个任务后"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `then()`, `catch()` és `finally()` együtt teljes hibatűrő multi-agent orkesztrációt adnak.",
        "en": "`then()`, `catch()`, and `finally()` provide complete fault-tolerant batch orchestration.",
        "zh": "`then()`、`catch()` 与 `finally()` 构成完备容错的批处理编排机制。"
      }
    }
  },
  {
    "id": "23-livewire-streaming-ui",
    "num": 23,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "Livewire 3 + `wire:stream`: Élő AI válaszok SPA nélkül",
      "en": "Livewire 3 + `wire:stream`: Real-Time AI Streaming UI",
      "zh": "Livewire 3 与 `wire:stream`：零 SPA 实时流式 AI 界面"
    },
    "summary": {
      "hu": "Streamelj élő LLM tokeneket közvetlenül egy PHP Livewire komponensből böngészőbe `wire:stream` direktívával!",
      "en": "Stream live LLM tokens straight from a PHP Livewire component into the browser with `$this->stream()`.",
      "zh": "直接从 PHP Livewire 组件用 `$this->stream()` 向浏览器实时流式输出大模型内容。"
    },
    "agenticNote": {
      "hu": "Egyetlen PHP osztály kezeli az űrlapot, a jogosultságot, az LLM streaminget és a DOM frissítést — zéró React/Redux boilerplate!",
      "en": "One PHP component handles validation, auth, streaming LLM output, and live UI updates cleanly!",
      "zh": "单个 PHP 组件搞定校验、鉴权、流式推理与前端实时渲染，零前端状态管理样板！"
    },
    "code": "final class AgentConsole extends Component {\n    public string $prompt = '';\n    public string $answer = '';\n    public function ask(LlmClient $llm): void {\n        foreach ($llm->stream($this->prompt) as $chunk) {\n            $this->answer .= $chunk;\n            $this->stream(to: 'agent-reply', content: $chunk);\n        }\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "stream",
            "v": "Generator yielding LLM chunks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden beérkező LLM token darab azonnal továbbítódik a böngésző `wire:stream=\"agent-reply\"` elemébe.",
          "en": "Each yielded token chunk flushes immediately to the browser's `wire:stream=\"agent-reply\"` element.",
          "zh": "每个生成的 Token 分片即刻刷入浏览器的 `wire:stream` 目标元素。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "ux",
            "v": "instant typewriter streaming"
          }
        ],
        "out": [
          "Streamed 48 tokens live to browser"
        ],
        "explain": {
          "hu": "A felhasználó 200 ms alatt látja az első szavakat a teljes generálás megvárása nélkül.",
          "en": "Users see the first token in ~200 ms instead of staring at a spinner.",
          "zh": "用户 200ms 内即可看到首字输出，彻底告别干等转圈。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Livewire 3 metódus küld valós idejű szövegdarabokat egy futó művelet közben a böngészőnek?",
        "en": "Which Livewire 3 method pushes partial text chunks to the browser while an action is still running?",
        "zh": "Livewire 3 中哪个方法可在动作尚未结束时实时向浏览器推送文本分片？"
      },
      "opts": [
        {
          "hu": "`$this->stream(to: '...', content: $chunk)`",
          "en": "`$this->stream(to: '...', content: $chunk)`",
          "zh": "`$this->stream(to: '...', content: $chunk)`"
        },
        {
          "hu": "`$this->redirect()`",
          "en": "`$this->redirect()`",
          "zh": "`$this->redirect()`"
        },
        {
          "hu": "`$this->flash()`",
          "en": "`$this->flash()`",
          "zh": "`$this->flash()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `wire:stream` natívan támogatja az AI chat és valós idejű ágens-napló felületeket PHP-ben.",
        "en": "`wire:stream` makes real-time AI chat and tool-trace UIs effortless in pure PHP.",
        "zh": "`wire:stream` 让纯 PHP 轻松打造丝滑实时 AI 对话与日志界面。"
      }
    }
  },
  {
    "id": "24-rate-limiting-cache-locks",
    "num": 24,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "RateLimiter és Atomi Cache Zárak (`Cache::lock`)",
      "en": "Rate Limiting & Atomic `Cache::lock()` Guards",
      "zh": "限流器与 `Cache::lock()` 原子并发锁"
    },
    "summary": {
      "hu": "Védd AI végpontjaidat bérlő-alapú `RateLimiter`-rel és akadályozd meg a dupla feldolgozást atomi zárral.",
      "en": "Protect AI endpoints with per-tenant `RateLimiter` rules and guard critical sections with `Cache::lock()`.",
      "zh": "按租户配置 `RateLimiter` 保护 AI 端点，并用 `Cache::lock()` 守护关键写操作。"
    },
    "agenticNote": {
      "hu": "Az atomi `Cache::lock()->block(5, ...)` megelőzi a versenyhelyzeteket, ha két ágens egyszerre frissít egy közös számlálót.",
      "en": "`Cache::lock()` stops race conditions when concurrent agents update shared token quotas.",
      "zh": "`Cache::lock()` 彻底消除多智能体并发扣减共享额度时的竞态条件。"
    },
    "code": "RateLimiter::for('mcp-tools', fn (Request $req) =>\n    Limit::perMinute(30)->by($req->user()?->id ?: $req->ip())\n);\n\nCache::lock(\"quota:{$tenantId}\", 10)->block(3, function () use ($tenantId) {\n    // Atomic quota deduction\n});",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "limit",
            "v": "30 req/min per user or IP"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A túllépett kérések automatikusan `429 Too Many Requests` és `Retry-After` fejlécet kapnak.",
          "en": "Exceeded callers receive `429 Too Many Requests` with `Retry-After` automatically.",
          "zh": "超限请求自动返回 `429` 状态码与 `Retry-After` 响应头。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "lock",
            "v": "10s TTL, wait up to 3s"
          }
        ],
        "out": [
          "Lock acquired -> quota updated safely"
        ],
        "explain": {
          "hu": "A lezárás a closure végén automatikusan feloldódik, kivétel esetén is!",
          "en": "The atomic lock releases automatically when the closure finishes or throws.",
          "zh": "无论正常结束还是抛出异常，闭包退出即自动释放锁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `Cache::lock('k', 10)->block(3, fn() => ...)` zárral, ha a closure kivételt dob?",
        "en": "What happens to a `Cache::lock('k', 10)->block(3, fn() => ...)` lock if the callback throws?",
        "zh": "若 `Cache::lock()->block()` 回调中抛出异常，锁会怎样？"
      },
      "opts": [
        {
          "hu": "Automatikusan feloldódik a `finally` ágban — nincs beragadt zár",
          "en": "Automatically released in `finally` — zero deadlocks",
          "zh": "在 `finally` 中自动释放，绝不死锁"
        },
        {
          "hu": "Örökre zárolva marad",
          "en": "Stays locked forever",
          "zh": "永久死锁"
        },
        {
          "hu": "Törli a cache-t",
          "en": "Flushes entire cache",
          "zh": "清空全部缓存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig a closure-alapú `get(fn)` / `block(sec, fn)` formát használd kézi `release()` helyett!",
        "en": "Always prefer the callback form so locks release automatically on exceptions.",
        "zh": "始终优先使用闭包形式，确保异常时自动释放锁。"
      }
    }
  },
  {
    "id": "25-database-transactions-locks",
    "num": 25,
    "track": "laravel_eloquent",
    "tier": "free",
    "title": {
      "hu": "`DB::transaction()` és `lockForUpdate()` konzisztencia",
      "en": "`DB::transaction()` Retries & `lockForUpdate()`",
      "zh": "`DB::transaction()` 死锁重试与 `lockForUpdate()` 悲观锁"
    },
    "summary": {
      "hu": "Végezz pénzügyi és kvóta-levonásokat atomi tranzakcióban automatikus deadlock-újrapróbálkozással.",
      "en": "Execute billing and quota deductions inside `DB::transaction(..., attempts: 3)` with `lockForUpdate()`.",
      "zh": "用带死锁重试的 `DB::transaction` 与 `lockForUpdate()` 保障计费与额度扣减强一致。"
    },
    "agenticNote": {
      "hu": "A `lockForUpdate()` garantálja, hogy két párhuzamos ágens-hívás ne tudja mínuszba vinni a felhasználó kreditjeit.",
      "en": "`lockForUpdate()` ensures concurrent agent calls can never overdraft a tenant's credit balance.",
      "zh": "`lockForUpdate()` 保证并发智能体调用绝不会把租户余额扣成负数。"
    },
    "code": "DB::transaction(function () use ($userId, $cost) {\n    $wallet = Wallet::where('user_id', $userId)->lockForUpdate()->firstOrFail();\n    if ($wallet->credits < $cost) throw new ToolBudgetExceeded('Insufficient credits');\n    $wallet->decrement('credits', $cost);\n}, attempts: 3);",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "sql",
            "v": "SELECT ... FOR UPDATE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `lockForUpdate()` sor-szintű zárat vesz fel a pénztárca sorra a tranzakció végéig.",
          "en": "`lockForUpdate()` acquires a row-level lock until the transaction commits.",
          "zh": "`lockForUpdate()` 为钱包记录加行级排他锁直至提交。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "attempts",
            "v": "3 deadlock retries"
          }
        ],
        "out": [
          "Committed atomically: credits -= 10"
        ],
        "explain": {
          "hu": "Deadlock esetén a Laravel automatikusan akár 3-szor újrafuttatja a tranzakciót.",
          "en": "On serialization or deadlock errors, Laravel automatically retries up to 3 times.",
          "zh": "遇死锁时 Laravel 自动安全重试最多 3 次。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire szolgál a 2. paraméter (`attempts: 3`) a `DB::transaction($fn, 3)` hívásban?",
        "en": "What does the second argument (`attempts: 3`) control in `DB::transaction($fn, 3)`?",
        "zh": "`DB::transaction($fn, 3)` 的第二个参数控制什么？"
      },
      "opts": [
        {
          "hu": "Hányszor próbálja újra a tranzakciót adatbázis-deadlock esetén",
          "en": "How many times to retry the transaction on database deadlock",
          "zh": "遇到数据库死锁时的自动重试次数"
        },
        {
          "hu": "Hány másodperc a timeout",
          "en": "Timeout seconds",
          "zh": "超时秒数"
        },
        {
          "hu": "Hány sort módosíthat",
          "en": "Max rows updated",
          "zh": "最多更新行数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tranzakció + `lockForUpdate()` + deadlock retry az ipari szabvány minden számlázó/kvóta motorban.",
        "en": "Transactions + `lockForUpdate()` + deadlock retries are the gold standard for billing ledgers.",
        "zh": "事务加行锁加死锁重试是计费与配额账本的工业标准。"
      }
    }
  },
  {
    "id": "26-sanctum-scoped-tokens",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Laravel Sanctum: Hatókörös (Scoped) Ágens API Tokenek",
      "en": "Laravel Sanctum: Least-Privilege Scoped Agent Tokens",
      "zh": "Laravel Sanctum：最小权限作用域智能体令牌"
    },
    "summary": {
      "hu": "Bocsáss ki korlátozott képességű (`abilities: ['weather:read']`) tokeneket MCP kliensekhez!",
      "en": "Issue least-privilege bearer tokens with explicit abilities (`['weather:read']`) for MCP clients.",
      "zh": "为 MCP 客户端签发带明确能力范围（`['weather:read']`）的最小权限令牌。"
    },
    "agenticNote": {
      "hu": "Egy olvasó ágens tokenje kizárólag `weather:read` képességet kap — így kompromittálódás esetén sem tud módosítani vagy törölni!",
      "en": "A read-only agent token carries only `weather:read`, blocking writes even if a prompt is injected!",
      "zh": "只读智能体令牌仅含 `weather:read` 权限，即便遭遇提示词注入也无法写库！"
    },
    "code": "$token = $user->createToken('mcp-weather-bot', ['weather:read'], now()->addDays(7));\n\n// Route protection:\nRoute::get('/api/weather', WeatherController::class)\n    ->middleware(['auth:sanctum', 'ability:weather:read']);",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "abilities",
            "v": "['weather:read'], expires: 7d"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A lejárati idő (`now()->addDays(7)`) és szűk képesség-lista automatikusan csökkenti a kockázatot.",
          "en": "Expiring tokens paired with narrow abilities minimize blast radius.",
          "zh": "短期过期叠加最小能力清单，将风险半径降至最低。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "middleware",
            "v": "ability:weather:read"
          }
        ],
        "out": [
          "200 OK (scoped token verified)"
        ],
        "explain": {
          "hu": "A middleware elutasít minden tokent, amely nem rendelkezik a pontos `weather:read` képességgel.",
          "en": "Middleware rejects any token lacking the exact `weather:read` scope.",
          "zh": "中间件自动拦截不具备 `weather:read` 能力的请求。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes mindig szűk `abilities` tömböt és lejárati időt adni egy ágens Sanctum tokenjének?",
        "en": "Why scope Sanctum agent tokens with narrow `abilities` and an expiration date?",
        "zh": "为什么智能体的 Sanctum 令牌必须限定窄 `abilities` 与过期时间？"
      },
      "opts": [
        {
          "hu": "A legkisebb jogosultság elve: kompromittált token csak a megengedett műveletet érheti el korlátozott ideig",
          "en": "Least privilege: a leaked token can only access allowed endpoints until expiry",
          "zh": "最小权限原则：令牌泄露后也仅能访问极少数接口且自动失效"
        },
        {
          "hu": "Különben nem működik a JSON",
          "en": "JSON requires it",
          "zh": "JSON 需要"
        },
        {
          "hu": "Gyorsítja az adatbázist",
          "en": "Speeds up SQL",
          "zh": "加速数据库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Soha ne adj `['*']` wildcard jogot külső AI/MCP integrációknak!",
        "en": "Never grant `['*']` wildcard scopes to automated AI integrations!",
        "zh": "切勿向外部 AI/MCP 集成签发 `['*']` 通配全权令牌！"
      }
    }
  },
  {
    "id": "27-eloquent-api-resources",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Eloquent API Resources: Tiszta, PII-mentes JSON kimenet",
      "en": "Eloquent API Resources: Clean, PII-Safe JSON Contracts",
      "zh": "Eloquent API Resource：整洁且防隐私泄露的 JSON 契约"
    },
    "summary": {
      "hu": "Alakítsd át modelljeidet explicit `JsonResource` osztályokkal, elrejtve a belső oszlopokat és jelszó-hasheket.",
      "en": "Transform models through explicit `JsonResource` schemas so internal fields never leak to agents.",
      "zh": "通过显式 `JsonResource` 转换模型输出，绝不向智能体或前端泄露内部隐私字段。"
    },
    "agenticNote": {
      "hu": "A `JsonResource` pontosan meghatározza, mit lát az LLM — `temp_c` őszintén `null` marad, a belső `api_secret` pedig sosem kerül ki!",
      "en": "`JsonResource` guarantees the LLM sees exact typed fields (`temp_c: null` or `0`) and zero internal secrets!",
      "zh": "`JsonResource` 保证大模型只见精确类型字段，绝不泄密内部密钥列！"
    },
    "code": "final class StationResource extends JsonResource {\n    public function toArray(Request $request): array {\n        return [\n            'station' => $this->name,\n            'temp_c'  => $this->temp_c, // int or null\n            'online'  => $this->temp_c !== null,\n        ];\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "null_fidelity",
            "v": "0 -> online:true, null -> online:false"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szigorú `$this->temp_c !== null` pontosan jelzi a kliensnek és az LLM-nek a szenzor állapotát.",
          "en": "Strict `$this->temp_c !== null` gives both UI and LLM an unambiguous `online` flag.",
          "zh": "严格 `$this->temp_c !== null` 为前端与大模型提供明确 `online` 标志。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "output",
            "v": "{\"station\":\"Lake\",\"temp_c\":null,\"online\":false}"
          }
        ],
        "out": [
          "{\"station\":\"Lake\",\"temp_c\":null,\"online\":false}"
        ],
        "explain": {
          "hu": "Csak a felsorolt 3 mező jut ki a JSON-ba — nulla véletlen PII szivárgás.",
          "en": "Only the 3 allowlisted keys leave your API — zero accidental PII exposure.",
          "zh": "仅白名单列出的 3 个字段输出，彻底防范意外隐私泄露。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb `StationResource::make($model)`-t visszaadni, mint közvetlenül `return $model;`?",
        "en": "Why return `StationResource::make($model)` instead of `return $model;` directly?",
        "zh": "为什么应返回 `StationResource::make($model)` 而非直接 `return $model;`？"
      },
      "opts": [
        {
          "hu": "Explicit fehérlistás API szerződést ad és elkerüli a véletlen belső oszlop-szivárgást",
          "en": "Enforces an explicit allowlisted JSON contract and prevents accidental column leaks",
          "zh": "提供显式白名单 JSON 契约，防止意外泄露内部表字段"
        },
        {
          "hu": "Kisebb SQL lekérdezést futtat",
          "en": "Runs smaller SQL",
          "zh": "减少 SQL"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A stabil API szerződés különösen fontos, ha külső AI ágensek fogyasztják a végpontot.",
        "en": "Stable JSON contracts keep AI agent tool integrations reliable across schema evolutions.",
        "zh": "稳定契约让智能体工具集成在表结构演进时依然零破坏。"
      }
    }
  }
];
