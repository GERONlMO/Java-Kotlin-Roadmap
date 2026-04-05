window.__CHAPTERS__ = {
  "categories": [
    {
      "id": "java-core",
      "label": "Java Core",
      "color": "#89b4fa",
      "order": 0
    },
    {
      "id": "jvm",
      "label": "JVM",
      "color": "#74c7ec",
      "order": 1
    },
    {
      "id": "jdbc",
      "label": "JDBC",
      "color": "#89dceb",
      "order": 2
    },
    {
      "id": "oop",
      "label": "ООП и Дизайн",
      "color": "#cba6f7",
      "order": 3
    },
    {
      "id": "spring",
      "label": "Spring",
      "color": "#a6e3a1",
      "order": 4
    },
    {
      "id": "orm",
      "label": "ORM / Hibernate",
      "color": "#94e2d5",
      "order": 5
    },
    {
      "id": "database",
      "label": "Базы данных",
      "color": "#f38ba8",
      "order": 6
    },
    {
      "id": "build-tools",
      "label": "Инструменты сборки",
      "color": "#fab387",
      "order": 7
    },
    {
      "id": "testing",
      "label": "Тестирование",
      "color": "#f9e2af",
      "order": 8
    },
    {
      "id": "security",
      "label": "Безопасность",
      "color": "#eba0ac",
      "order": 9
    },
    {
      "id": "system-design",
      "label": "Системное проектирование",
      "color": "#b4befe",
      "order": 10
    },
    {
      "id": "integration",
      "label": "Интеграция",
      "color": "#6ec2c2",
      "order": 11
    },
    {
      "id": "messaging",
      "label": "Брокеры сообщений",
      "color": "#f2cdcd",
      "order": 12
    },
    {
      "id": "kafka",
      "label": "Apache Kafka",
      "color": "#e0803a",
      "order": 13
    },
    {
      "id": "rabbitmq",
      "label": "RabbitMQ",
      "color": "#e05080",
      "order": 14
    },
    {
      "id": "camunda",
      "label": "Camunda / BPM",
      "color": "#d0a0f0",
      "order": 15
    },
    {
      "id": "kotlin",
      "label": "Kotlin",
      "color": "#a8c8f8",
      "order": 16
    },
    {
      "id": "docker",
      "label": "Docker",
      "color": "#0db7ed",
      "order": 17
    },
    {
      "id": "kubernetes",
      "label": "Kubernetes",
      "color": "#326ce5",
      "order": 18
    },
    {
      "id": "cicd",
      "label": "CI/CD",
      "color": "#f5c518",
      "order": 19
    },
    {
      "id": "observability",
      "label": "Observability",
      "color": "#50fa7b",
      "order": 20
    }
  ],
  "chapters": [
    {
      "id": "java-core-lang",
      "categoryId": "java-core",
      "title": "Java Core: Язык и платформа",
      "subtitle": "Java Language & Platform",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет создавать классы, абстрактные классы, интерфейсы, энамы, аннотации",
            "Знает наследование и полиморфизм (статический и динамический — перегрузка и переопределение)",
            "Знает синтаксис в полном объёме: ключевые слова, модификаторы доступа, static, final, внутренние классы",
            "Знает Object и его методы; контракт equals/hashCode",
            "Знает иерархию исключений, try/catch/finally, try-with-resources",
            "Знает концепцию потоков IO, буферизацию",
            "Знает примитивы и обёртки",
            "Знает иммутабельные классы JDK: строки, обёртки, даты"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет пользоваться Generics: type erasure, wildcard, super/extends"
          ],
          "optional": [
            "Умеет пользоваться Reflection"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает NIO: channels, buffers",
            "Знает Serialization и Deserialization"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "course",
          "title": "Курс от Oracle — dev.java/learn",
          "url": "https://dev.java/learn/"
        },
        {
          "type": "book",
          "title": "Java. Полное руководство — Герберт Шилдт",
          "url": null
        },
        {
          "type": "book",
          "title": "Effective Java — Joshua Bloch",
          "url": null
        },
        {
          "type": "book",
          "title": "Thinking in Java — Bruce Eckel",
          "url": null
        },
        {
          "type": "course",
          "title": "Java. Базовый курс — Computer Science Center (Stepik)",
          "url": "https://stepik.org/course/187"
        }
      ],
      "prerequisites": []
    },
    {
      "id": "java-core-collections",
      "categoryId": "java-core",
      "title": "Java Core: Коллекции и Stream API",
      "subtitle": "Collections Framework & Streams",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает О-нотацию, умеет оценить сложность базовых алгоритмов (хеш-поиск, бинарный поиск)",
            "Знает иерархию Collection Framework и Iterator",
            "Знает основные структуры данных: массив, список, множество, очередь, стек, карта, граф, дерево",
            "Знает устройство ArrayList, HashMap, HashSet (O-характеристики)",
            "Умеет пользоваться Stream API: промежуточные и терминальные операции (map, filter, flatMap, collect, reduce и др.)",
            "Знает Lambda-выражения"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает алгоритмы поиска: BFS, DFS, бинарный поиск",
            "Знает реализации JDK: LinkedList, TreeMap, TreeSet, LinkedHashMap, EnumSet"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Java. Полное руководство — Герберт Шилдт",
          "url": null
        },
        {
          "type": "course",
          "title": "Курс от Oracle — dev.java/learn",
          "url": "https://dev.java/learn/"
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "java-core-multithreading",
      "categoryId": "java-core",
      "title": "Java Core: Многопоточность",
      "subtitle": "Concurrency & Multithreading",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает назначение и основные проблемы многопоточного программирования: дедлок, гонка потоков",
            "Знает как запустить несколько потоков: Thread, Executors",
            "Знает семантическое значение synchronized, volatile"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает ReentrantLock, ReadWriteLock",
            "Умеет пользоваться CompletableFuture",
            "Знает Atomics, compareAnd*, концепция спинлока",
            "Умеет пользоваться ExecutorService, знает виды пулов",
            "Знает потокобезопасные коллекции",
            "Знает JMM (happens-before): понимание концепции",
            "Знает способы борьбы с дедлоками"
          ],
          "optional": []
        },
        {
          "level": 3,
          "required": [
            "Знает Synchronizers из java.util.concurrent",
            "Знает настройки пулов потоков",
            "Знает JMM (happens-before) полностью — все отношения happens-before",
            "Знает способы борьбы с дедлоками, более одного примера"
          ],
          "optional": [
            "Знает wait/notify",
            "Знает Fibers, green threads",
            "Знает Fork/Join Framework, RecursiveTask"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Java Concurrency in Practice — Brian Goetz",
          "url": null
        },
        {
          "type": "course",
          "title": "Курс от Oracle — dev.java/learn",
          "url": "https://dev.java/learn/"
        }
      ],
      "prerequisites": [
        "java-core-lang",
        "java-core-collections"
      ]
    },
    {
      "id": "jvm-internals",
      "categoryId": "jvm",
      "title": "JVM: Внутреннее устройство и GC",
      "subtitle": "JVM Internals, Memory & Garbage Collection",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает чем отличаются JVM, JDK, JRE",
            "Знает зачем нужен байт-код и как он выполняется",
            "Знает что такое heap и stack память и их особенности",
            "Знает принцип работы GC: достижимость из root, регионы памяти"
          ],
          "optional": [
            "Знает что такое JNI"
          ]
        },
        {
          "level": 2,
          "required": [
            "Знает что такое стековая машина в JVM и как она работает",
            "Знает что такое JIT-компиляция",
            "Умеет пользоваться VisualVM, jconsole",
            "Умеет снять и анализировать heap dump, thread dump"
          ],
          "optional": [
            "Умеет пользоваться Flight Recorder",
            "Умеет пользоваться Async Profiler"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает off-heap память и что там хранится",
            "Знает основные флаги JVM",
            "Знает основные реализации GC, их плюсы/минусы и принцип работы",
            "Знает несколько реализаций JVM: Oracle HotSpot, OpenJDK, GraalVM",
            "Знает что такое JVM-агент и как его запустить"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "video",
          "title": "Алексей Шипилёв — Java Memory Model Pragmatics (ч.1)",
          "url": "https://www.youtube.com/watch?v=noDnSV7NCtw"
        },
        {
          "type": "video",
          "title": "Алексей Шипилёв — Java Memory Model Pragmatics (ч.2)",
          "url": "https://www.youtube.com/watch?v=Ky1_5mabd18"
        },
        {
          "type": "video",
          "title": "Андрей Паньгин — Память Java процесса по полочкам",
          "url": "https://www.youtube.com/watch?v=kKigibHrV5I"
        },
        {
          "type": "book",
          "title": "Java Performance: The Definitive Guide — Scott Oaks",
          "url": null
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "jdbc-basics",
      "categoryId": "jdbc",
      "title": "JDBC: Основы работы с базами данных",
      "subtitle": "Java Database Connectivity",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое JDBC-драйвер и базовые понятия: Connection, Statement, ResultSet",
            "Знает как управлять транзакцией через JDBC"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает понятия ConnectionPool, DataSource, fetchSize, batchSize",
            "Знает что такое потоковая обработка, scrollableResultSet, R2DBC",
            "Знает о ResultSetMetaData, DatabaseMetaData",
            "Знает о работе с CLOB/BLOB Stream"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Java Transaction Design Strategies — Mark Richards",
          "url": null
        },
        {
          "type": "book",
          "title": "Java Database Best Practices — George Reese",
          "url": null
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "oop-principles",
      "categoryId": "oop",
      "title": "ООП: Принципы и SOLID",
      "subtitle": "OOP Principles, SOLID, Design Guidelines",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основные термины ООП",
            "Знает как расшифровывается SOLID и понимает практический смысл",
            "Знает базовые паттерны: Singleton, Proxy, Builder, Factory, Decorator",
            "Знает базовые антипаттерны: God Object, Magic Numbers, процедурный стиль",
            "Знает принципы KISS, DRY, YAGNI",
            "Умеет объяснить преимущества агрегации и композиции перед наследованием"
          ],
          "optional": [
            "Знает основы парадигм программирования: императивная/декларативная, ООП, процедурная, функциональная, реактивная"
          ]
        },
        {
          "level": 2,
          "required": [
            "Знает принципы SOLID в деталях, умеет объяснить каждый",
            "Знает отличие связности и сцепленности (coupling vs cohesion)",
            "Умеет применять DRY, KISS, YAGNI, BDUF на практике",
            "Знает принципы Layered/Clean/Hexagonal архитектуры"
          ],
          "optional": [
            "Знаком с DDD подходом",
            "Знает ORM, ActiveRecord и DataMapper паттерны",
            "Знает MVVM, MVC и их отличия",
            "Знает AOP, умеет разделять аспекты"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает подход Graceful Degradation",
            "Умеет применять Defensive Programming"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Gang of Four Design Patterns",
          "url": "https://springframework.guru/gang-of-four-design-patterns/"
        },
        {
          "type": "book",
          "title": "Clean Architecture — Robert Martin",
          "url": null
        },
        {
          "type": "book",
          "title": "Domain-Driven Design — Eric Evans",
          "url": null
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "oop-patterns",
      "categoryId": "oop",
      "title": "ООП: Паттерны проектирования",
      "subtitle": "Design Patterns & Architectural Styles",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает порождающие паттерны: Abstract Factory, Builder, Prototype, Singleton, Factory Method",
            "Знает структурные паттерны: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy",
            "Знает поведенческие паттерны: Chain of Responsibility, Command, Iterator, Mediator, Observer, State, Strategy, Template Method, Visitor"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет выбирать подходящий паттерн для решения задачи",
            "Понимает когда паттерн избыточен (YAGNI)",
            "Знает паттерны работы с данными: Repository, Unit of Work, Data Mapper"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Refactoring.Guru — Паттерны проектирования",
          "url": "https://refactoring.guru/ru/design-patterns"
        },
        {
          "type": "book",
          "title": "Elegant Objects — Yegor Bugayenko",
          "url": null
        }
      ],
      "prerequisites": [
        "oop-principles"
      ]
    },
    {
      "id": "spring-core",
      "categoryId": "spring",
      "title": "Spring Core: IoC, DI, Бины",
      "subtitle": "Spring IoC Container & Dependency Injection",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое Spring и какие задачи он решает",
            "Знает скоупы бинов: singleton, prototype, request, session и др.",
            "Знает способы создания бинов: @Component, @Bean, @Configuration",
            "Знает способы инжектирования бинов и применимость каждого",
            "Умеет создать CRUD-сервис на Spring Boot"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает что такое IoC и DI",
            "Знает жизненный цикл бинов Spring",
            "Умеет решать неоднозначные случаи внедрения: две реализации интерфейса, циклические зависимости",
            "Знает роль паттерна Proxy в Spring, понимает как работают аннотации",
            "Знает основы AOP: pointcut, виды advice"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Spring in Action, 5th Edition — Craig Walls",
          "url": null
        },
        {
          "type": "video",
          "title": "Spring-потрошитель, ч.1 — Евгений Борисов",
          "url": "https://www.youtube.com/watch?v=BmBr5diz8WA"
        },
        {
          "type": "video",
          "title": "Spring-потрошитель, ч.2 — Евгений Борисов",
          "url": "https://www.youtube.com/watch?v=cou_qomYLNU"
        },
        {
          "type": "article",
          "title": "Статьи на Baeldung",
          "url": "https://www.baeldung.com/"
        }
      ],
      "prerequisites": [
        "java-core-lang",
        "oop-principles"
      ]
    },
    {
      "id": "spring-boot",
      "categoryId": "spring",
      "title": "Spring Boot: Автоконфигурация и стартеры",
      "subtitle": "Spring Boot Auto-configuration & Starters",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает механизмы работы Spring Boot: автоконфигурации, стартеры",
            "Умеет настраивать application.properties / application.yml",
            "Умеет настраивать логирование различных компонентов Spring"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает как работает условная конфигурация (@Conditional)",
            "Умеет создавать собственный стартер",
            "Умеет настраивать подключение к Kafka (KafkaTemplate, KafkaListener)",
            "Умеет настраивать подключение к RabbitMQ (RabbitTemplate, RabbitListener)"
          ],
          "optional": [
            "Умеет отключать ненужные автоконфигурации"
          ]
        },
        {
          "level": 3,
          "required": [
            "Понимает разницу: servlet container vs Netty request processing",
            "Умеет организовать async processing в Spring",
            "Умеет разрабатывать cloud-native приложения: retry, config, metrics, service discovery (Spring Cloud)"
          ],
          "optional": [
            "Знает Reactive Spring: Webflux, Netty, R2DBC"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Cloud Native Java — Kenny Bastani, Josh Long",
          "url": null
        },
        {
          "type": "article",
          "title": "Spring Guides",
          "url": "https://spring.io/guides"
        },
        {
          "type": "article",
          "title": "marcobehler.com — Spring Guides",
          "url": "https://www.marcobehler.com/guides"
        }
      ],
      "prerequisites": [
        "spring-core",
        "build-tools-maven-gradle"
      ]
    },
    {
      "id": "spring-mvc",
      "categoryId": "spring",
      "title": "Spring MVC: Web-слой",
      "subtitle": "Spring MVC & Servlet Container",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает внутреннее устройство Spring MVC: DispatcherServlet, HandlerMapping, ViewResolver",
            "Умеет создавать REST-контроллеры (@RestController, @RequestMapping)",
            "Знает взаимодействие с контейнером сервлетов (Servlet API)"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает как работают фильтры и перехватчики (Filter, HandlerInterceptor)",
            "Умеет обрабатывать ошибки: @ExceptionHandler, @ControllerAdvice",
            "Знает как работает валидация (Bean Validation / JSR-303)"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Статьи на Baeldung — Spring MVC",
          "url": "https://www.baeldung.com/spring-mvc-tutorial"
        }
      ],
      "prerequisites": [
        "spring-boot"
      ]
    },
    {
      "id": "spring-data",
      "categoryId": "spring",
      "title": "Spring Data: Работа с репозиториями",
      "subtitle": "Spring Data JPA & Repositories",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет пользоваться Spring Data: DSL интерфейсов, расширения репозиториев",
            "Знает что делает аннотация @Transactional и умеет ей пользоваться",
            "Умеет логировать транзакции Spring"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает как настроить Auditing в Spring Data",
            "Знает Projections и DTO через Spring Data",
            "Знает Querydsl/Specifications для динамических запросов"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Spring Data Documentation",
          "url": "https://spring.io/projects/spring-data"
        }
      ],
      "prerequisites": [
        "spring-boot",
        "orm-hibernate"
      ]
    },
    {
      "id": "spring-security",
      "categoryId": "spring",
      "title": "Spring Security: Аутентификация и авторизация",
      "subtitle": "Spring Security & OAuth2",
      "order": 4,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает как устроена Spring Security: SecurityContextHolder, SecurityFilterChain, Expressions",
            "Умеет настроить базовую аутентификацию и форм-авторизацию",
            "Знает как работают роли и права доступа"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет настроить OAuth2/JWT аутентификацию в Spring Security",
            "Знает метод-уровневую безопасность (@PreAuthorize, @Secured)",
            "Умеет написать кастомный AuthenticationProvider"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Spring Security in Action — Laurentiu Spilca",
          "url": null
        },
        {
          "type": "article",
          "title": "Baeldung — Spring Security",
          "url": "https://www.baeldung.com/security-spring"
        }
      ],
      "prerequisites": [
        "spring-boot",
        "security-fundamentals"
      ]
    },
    {
      "id": "spring-testing",
      "categoryId": "spring",
      "title": "Spring: Тестирование приложений",
      "subtitle": "Spring Testing & Test Slices",
      "order": 5,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет работать с инструментами тестирования Spring: @SpringBootTest, @WebMvcTest, @DataJpaTest",
            "Умеет использовать MockMvc для тестирования REST-контроллеров",
            "Знает как использовать @MockBean и @SpyBean"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет использовать Testcontainers для интеграционного тестирования",
            "Знает Test Slices и их применимость",
            "Умеет тестировать безопасность приложения"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Baeldung — Testing in Spring Boot",
          "url": "https://www.baeldung.com/spring-boot-testing"
        }
      ],
      "prerequisites": [
        "spring-boot",
        "testing-fundamentals"
      ]
    },
    {
      "id": "orm-hibernate",
      "categoryId": "orm",
      "title": "ORM: Hibernate и JPA",
      "subtitle": "Object-Relational Mapping",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает Entity и её состояния в Hibernate (transient, persistent, detached, removed)",
            "Знает виды связей: OneToOne, OneToMany, ManyToOne, ManyToMany",
            "Знает что такое пагинация",
            "Умеет замапить таблицу на сущность",
            "Знает что такое Spring Repository и как он работает",
            "Умеет мониторить и логировать запросы Hibernate",
            "Знает настройки загрузки ассоциаций (FetchType: LAZY, EAGER)"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет настраивать fetchSize, batchSize",
            "Знает EntityGraph и во что он превращается в SQL",
            "Знает проблему N+1 запросов и как её лечить",
            "Знает проблему декартова произведения при join fetch",
            "Знает EntityManager и его API",
            "Знает каскадные операции (JPA CascadeType)",
            "Знает когда коммитит Spring",
            "Знает Hibernate First-Level Cache (L1)",
            "Знает когда происходит flush и commit",
            "Знает свойства транзакций: propagation, isolation, readOnly",
            "Умеет выбрать область транзакции"
          ],
          "optional": [
            "Знает CriteriaAPI, Spring Data Specifications",
            "Знает JPQL с join fetch"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает настройки Hibernate",
            "Знает Hibernate Second-Level Cache (L2) и Query Cache",
            "Умеет делать запросы с проекциями",
            "Знает недостатки ORM и альтернативы: jOOQ, JDBI, MyBatis",
            "Умеет делать пагинацию с join OneToMany",
            "Знает как управляется транзакция в Spring (ThreadLocal map, transactional listener)",
            "Знает вложенные транзакции"
          ],
          "optional": [
            "Знает dirtyChecking",
            "Знает bytecode enhancement (как сделать OneToOne реально lazy)",
            "Знает checkpoint, 2PC"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "High-Performance Java Persistence — Vlad Mihalcea",
          "url": null
        },
        {
          "type": "book",
          "title": "Java Persistence with Hibernate — Bauer, King, Gregory",
          "url": null
        }
      ],
      "prerequisites": [
        "jdbc-basics"
      ]
    },
    {
      "id": "db-design",
      "categoryId": "database",
      "title": "БД: Проектирование доменной модели",
      "subtitle": "Database Design & Normalization",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает DDL операторы: CREATE, ALTER, DROP, TRUNCATE",
            "Знает что такое внешние ключи и зачем они нужны"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет реализовать связи между таблицами: one-to-one, one-to-many, many-to-many",
            "Знает нормальные формы и зачем нормализовывать данные",
            "Умеет проектировать доменную модель"
          ],
          "optional": [
            "Умеет нарисовать модель с помощью ERD (Entity Relationship Diagram)"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает зачем нужна денормализация данных",
            "Знает что такое materialized view и когда применять"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Руководство по проектированию реляционных БД (Habr)",
          "url": "https://habr.com/ru/post/193136/"
        }
      ],
      "prerequisites": []
    },
    {
      "id": "db-sql-syntax",
      "categoryId": "database",
      "title": "БД: SQL синтаксис",
      "subtitle": "SQL Syntax & Query Writing",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основные DML операторы: SELECT, INSERT, UPDATE, DELETE",
            "Знает агрегатные функции: COUNT, SUM, AVG, MIN, MAX",
            "Знает объекты реляционной БД: триггеры, хранимые процедуры, представления (VIEW)",
            "Знает виды JOIN операторов: INNER, LEFT, RIGHT, FULL OUTER, CROSS"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает преимущества и недостатки хранимых процедур и триггеров"
          ],
          "optional": [
            "Знает аналитические оконные функции: ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD",
            "Знает что такое nested loop join"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает что такое курсоры и когда их использовать",
            "Умеет объяснить и применять аналитические оконные функции"
          ],
          "optional": [
            "Знает стратегии join: loop join, hash join, merge join"
          ]
        }
      ],
      "resources": [
        {
          "type": "course",
          "title": "SQLBolt — интерактивный учебник",
          "url": "https://sqlbolt.com"
        },
        {
          "type": "course",
          "title": "Практика SQL на sql-ex.ru",
          "url": "https://sql-ex.com"
        },
        {
          "type": "book",
          "title": "SQL in 10 Minutes — Ben Forta",
          "url": null
        }
      ],
      "prerequisites": [
        "db-design"
      ]
    },
    {
      "id": "db-indices",
      "categoryId": "database",
      "title": "БД: Индексы",
      "subtitle": "Database Indices & Query Plans",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает зачем нужны индексы"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает недостатки индексов и их негативное влияние на INSERT/UPDATE",
            "Знает что такое план запроса (EXPLAIN), как его получить и читать"
          ],
          "optional": [
            "Знает как асинхронно создать индекс (CONCURRENTLY в PostgreSQL)"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает устройство индексов: B-tree, LSM-tree",
            "Умеет оптимизировать запросы с помощью индексов",
            "Знает покрывающие индексы, селективность"
          ],
          "optional": [
            "Знает префиксный и полнотекстовый поиск и индексы для них"
          ]
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Use The Index, Luke!",
          "url": "https://use-the-index-luke.com"
        }
      ],
      "prerequisites": [
        "db-sql-syntax"
      ]
    },
    {
      "id": "db-transactions",
      "categoryId": "database",
      "title": "БД: Транзакции и изоляция",
      "subtitle": "Transactions, ACID & Isolation Levels",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое транзакции и зачем они нужны",
            "Знает SQL операторы для управления транзакциями: BEGIN, COMMIT, ROLLBACK, SAVEPOINT"
          ],
          "optional": [
            "Знает требования ACID: Atomicity, Consistency, Isolation, Durability"
          ]
        },
        {
          "level": 2,
          "required": [
            "Знает уровни изоляции транзакций: Read Uncommitted, Read Committed, Repeatable Read, Serializable",
            "Знает проблемы каждого уровня изоляции: грязное чтение, неповторяемое чтение, фантомное чтение"
          ],
          "optional": []
        },
        {
          "level": 3,
          "required": [
            "Знает что такое распределённые транзакции и как их делать",
            "Знает Open XA, 2 Phase Commit (2PC)"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Что означают уровни изоляции (github.com/ept/hermitage)",
          "url": "https://github.com/ept/hermitage"
        },
        {
          "type": "book",
          "title": "Designing Data-Intensive Applications — Martin Kleppmann",
          "url": null
        }
      ],
      "prerequisites": [
        "db-sql-syntax"
      ]
    },
    {
      "id": "db-locks",
      "categoryId": "database",
      "title": "БД: Блокировки",
      "subtitle": "Database Locks & Concurrency Control",
      "order": 4,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет делать оптимистические и пессимистические блокировки"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает когда применять каждый тип блокировки",
            "Умеет реализовывать распределённую блокировку через БД"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Baeldung — Optimistic vs Pessimistic Locking",
          "url": "https://www.baeldung.com/jpa-optimistic-locking"
        }
      ],
      "prerequisites": [
        "db-transactions"
      ]
    },
    {
      "id": "db-scaling",
      "categoryId": "database",
      "title": "БД: Масштабирование",
      "subtitle": "Sharding, Replication & Partitioning",
      "order": 5,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое шардирование и секционирование",
            "Знает что такое репликация и зачем она нужна",
            "Знает схему репликации master-slave"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает когда нужно использовать секционирование и шардирование",
            "Знает как выбрать ключ партиционирования и ключ шардирования",
            "Знает локальный и глобальный индекс",
            "Знает виды репликаций: master-slave, master-master, событийная, асинхронная, синхронная"
          ],
          "optional": [
            "Знает стратегии разрешения конфликтов репликации",
            "Знает подход Change Data Capture (CDC)"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Designing Data-Intensive Applications — Martin Kleppmann",
          "url": null
        }
      ],
      "prerequisites": [
        "db-sql-syntax"
      ]
    },
    {
      "id": "db-nosql",
      "categoryId": "database",
      "title": "БД: NoSQL базы данных",
      "subtitle": "NoSQL Databases & Use Cases",
      "order": 6,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое документоориентированная БД (MongoDB, CouchDB)",
            "Знает что такое key-value БД (Redis, Tarantool, etcd)",
            "Знает разницу между OLAP и OLTP системами"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает достоинства и недостатки различных типов БД (минимум 1 из каждой категории):",
            "Реляционные: PostgreSQL, MySQL, Oracle",
            "Документные: MongoDB, CouchDB, Couchbase",
            "Key-Value: Redis, Tarantool, etcd, Aerospike",
            "Колоночные: ClickHouse, HBase",
            "Wide-Column: Cassandra",
            "Поисковые: Elasticsearch, Sphinx",
            "Time-Series: Prometheus, InfluxDB",
            "Графовые: Neo4j, OrientDB, ArangoDB",
            "NewSQL: Google Spanner, CockroachDB"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Seven Databases in Seven Weeks — Luc Perkins et al.",
          "url": null
        }
      ],
      "prerequisites": [
        "db-design"
      ]
    },
    {
      "id": "db-query-optimization",
      "categoryId": "database",
      "title": "БД: Оптимизация запросов",
      "subtitle": "Query Optimization & Performance Tuning",
      "order": 7,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет анализировать план выполнения запроса (EXPLAIN ANALYZE)",
            "Знает как использовать покрывающие индексы",
            "Знает что такое селективность индекса"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет оптимизировать медленные запросы",
            "Знает когда индекс не помогает (низкая селективность, LIKE '%...')",
            "Умеет делать пагинацию эффективно (keyset pagination)"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "article",
          "title": "Use The Index, Luke!",
          "url": "https://use-the-index-luke.com"
        }
      ],
      "prerequisites": [
        "db-indices"
      ]
    },
    {
      "id": "db-advanced",
      "categoryId": "database",
      "title": "БД: Распределённые транзакции",
      "subtitle": "Distributed Transactions & Advanced Topics",
      "order": 8,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое распределённые транзакции",
            "Знает 2 Phase Commit (2PC) и его ограничения",
            "Знает паттерн Saga как альтернативу 2PC"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Designing Data-Intensive Applications — Martin Kleppmann",
          "url": null
        }
      ],
      "prerequisites": [
        "db-transactions"
      ]
    },
    {
      "id": "build-tools-maven-gradle",
      "categoryId": "build-tools",
      "title": "Maven и Gradle",
      "subtitle": "Build Tools & Dependency Management",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает для чего нужен инструмент сборки",
            "Знает хотя бы один инструмент Maven/Gradle: добавление зависимостей, основные команды (clean, package, install)",
            "Знает способы сборки артефакта: fat jar, flat jar"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Уверенное знание одного инструмента: секции скрипта, плагины, транзитивные зависимости, dependency tree",
            "Умеет управлять зависимостями: scope, pom, dependency tree",
            "Знает lifecycle (phases и goals)",
            "Знает основные плагины: сборка артефактов, релизы, тестирование, статический анализ",
            "Знает Parent POM, BOM",
            "Умеет организовывать многомодульный проект"
          ],
          "optional": []
        },
        {
          "level": 3,
          "required": [
            "Знает разницу между Maven и Gradle",
            "Умеет правильно организовать релизный цикл",
            "Знает профили Maven/Gradle и их конфигурирование",
            "Умеет кастомизировать сборки"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Maven: The Complete Reference — Sonatype",
          "url": "https://books.sonatype.com/mvnref-book/reference/index.html"
        },
        {
          "type": "book",
          "title": "Gradle in Action — Benjamin Muschko",
          "url": null
        },
        {
          "type": "video",
          "title": "Баттл Maven vs Gradle — Садогурский, Толкачёв",
          "url": "https://www.youtube.com/watch?v=6tnefehAmj0"
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "testing-fundamentals",
      "categoryId": "testing",
      "title": "Тестирование: Основы и пирамида",
      "subtitle": "Testing Fundamentals, TDD & Test Pyramid",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Понимает зачем и когда нужно тестирование",
            "Умеет писать Unit-тесты (JUnit 5, AssertJ)",
            "Знает плюсы и минусы автоматизированного тестирования"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знакомы с концепцией TDD и BDD",
            "Знает несколько типов тестирования: Unit, Интеграционное, End-to-End",
            "Разрабатываемые тесты стабильны",
            "Понимает разницу: smoke-тестирование vs регрессионное тестирование",
            "Знает несколько способов мокирования: stub, mock object, fixture (Mockito)"
          ],
          "optional": []
        },
        {
          "level": 3,
          "required": [
            "Понимает концепцию пирамиды тестирования",
            "Понимает Shift-left testing",
            "Контролирует уровень тестового покрытия"
          ],
          "optional": []
        },
        {
          "level": 4,
          "required": [
            "Знаком с инструментами нагрузочного тестирования (Gatling, k6, JMeter)",
            "Способен спроектировать хорошую тестовую модель",
            "Умеет развернуть и поддерживать инфраструктуру тестирования, интегрировать с CI"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "How Google Tests Software",
          "url": null
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "security-fundamentals",
      "categoryId": "security",
      "title": "Безопасность: Основы и OAuth2",
      "subtitle": "Application Security, OAuth2 & JWT",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основы симметричного и асимметричного шифрования",
            "Знает основы SSL/TLS",
            "Знает что такое аутентификация, авторизация, идентификация",
            "Умеет не допускать SQL injection, XSS, XXE в коде приложений",
            "Знает как защититься от MITM",
            "Знает как безопасно хранить секреты: Vault, K8S Secrets, 1Password"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает основы MAC, ReBAC, DAC, RBAC, ABAC, ACL",
            "Знает основы OAuth2: grant_types, client_credentials, access/refresh/id token, SSO",
            "Знает что такое JWT: структура, стандартные claims, время жизни",
            "Знает OWASP TOP 10"
          ],
          "optional": [
            "Знает 2FA и его разновидности",
            "Умеет не допускать sensitive-данных в логи",
            "Знает актуальные алгоритмы хэширования и шифрования"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает как обезопасить приложение от атак: JSON BigDecimal, ZIP Bomb, JPEG Bomb",
            "Знает основы E2E шифрования"
          ],
          "optional": []
        },
        {
          "level": 4,
          "required": [
            "Знаком с системой CryptoPro и хардварными токенами",
            "Умеет писать код используя Defensive Programming",
            "Может реализовать систему хранения/удаления персональных данных (152-ФЗ)",
            "Знает устройство и требования PCI/DSS"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "API Security in Action — Neil Madden",
          "url": null
        },
        {
          "type": "book",
          "title": "OAuth 2 in Action — Justin Richer, Antonio Sanso",
          "url": null
        }
      ],
      "prerequisites": [
        "integration-http-rest"
      ]
    },
    {
      "id": "sysdesign-basics",
      "categoryId": "system-design",
      "title": "Системное проектирование: Основы",
      "subtitle": "System Design Fundamentals & Client-Server",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основы архитектуры client-server"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Fundamentals of Software Architecture — Mark Richards, Neal Ford",
          "url": null
        }
      ],
      "prerequisites": [
        "oop-patterns",
        "integration-http-rest"
      ]
    },
    {
      "id": "sysdesign-microservices",
      "categoryId": "system-design",
      "title": "Системное проектирование: Микросервисы",
      "subtitle": "Microservices vs Monolith Architecture",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает принципы монолитной архитектуры (включая модульный монолит)",
            "Знает основы микросервисной архитектуры: зачем нужны, плюсы и минусы, service discovery, балансировка",
            "Знает отличия при проектировании синхронных и асинхронных систем",
            "Умеет проектировать системы соблюдая практики безопасности"
          ],
          "optional": [
            "Знает stateless vs stateful сервисы",
            "Знает когда применять микросервисную, а когда монолитную архитектуру"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Building Microservices — Sam Newman",
          "url": null
        },
        {
          "type": "book",
          "title": "Monolith to Microservices — Sam Newman",
          "url": null
        }
      ],
      "prerequisites": [
        "sysdesign-basics"
      ]
    },
    {
      "id": "sysdesign-patterns",
      "categoryId": "system-design",
      "title": "Системное проектирование: Паттерны",
      "subtitle": "CQRS, Event Sourcing, Saga, 2PC",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает и умеет применять паттерны микросервисной архитектуры:",
            "CQRS (Command Query Responsibility Segregation)",
            "Event Sourcing",
            "2PC (Two-Phase Commit)",
            "Saga (choreography и orchestration)",
            "Знаком с архитектурными стилями: event-driven architecture, SOA, Microkernel, Serverless",
            "Умеет документировать систему с помощью UML, ADR, RFC"
          ],
          "optional": [
            "Знает Patterns of Enterprise Application Architecture (Fowler)",
            "Знает основы Service Mesh"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Microservices Patterns — Chris Richardson",
          "url": null
        },
        {
          "type": "article",
          "title": "microservices.io/patterns",
          "url": "https://microservices.io/patterns/index.html"
        }
      ],
      "prerequisites": [
        "sysdesign-microservices"
      ]
    },
    {
      "id": "sysdesign-ddd",
      "categoryId": "system-design",
      "title": "Системное проектирование: DDD",
      "subtitle": "Domain-Driven Design",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает DDD Tactical Patterns: Entity, Value Object, Aggregate, Repository, Domain Service, Domain Event",
            "Знает DDD Strategic Patterns: Bounded Context, Context Map, Ubiquitous Language",
            "Знает Event Storming"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Domain-Driven Design — Eric Evans",
          "url": null
        },
        {
          "type": "article",
          "title": "Event Storming на Habr",
          "url": "https://habr.com/ru/company/oleg-bunin/blog/537862"
        }
      ],
      "prerequisites": [
        "sysdesign-patterns"
      ]
    },
    {
      "id": "sysdesign-reliability",
      "categoryId": "system-design",
      "title": "Системное проектирование: Надёжность",
      "subtitle": "Reliability, Fault Tolerance & Resilience",
      "order": 4,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает паттерны отказоустойчивости: Circuit Breaker, Retry, Fallback, Rate Limiter, Bulkhead",
            "Умеет реализовывать и тестировать распределённые системы",
            "Умеет подготавливать архитектуру к нарастающей нагрузке"
          ],
          "optional": [
            "Знает ChaosMonkey тестирование"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Release It! — Michael T. Nygard",
          "url": null
        }
      ],
      "prerequisites": [
        "sysdesign-patterns"
      ]
    },
    {
      "id": "sysdesign-scalability",
      "categoryId": "system-design",
      "title": "Системное проектирование: Масштабируемость",
      "subtitle": "Scalability & Performance at Scale",
      "order": 5,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает паттерны масштабирования: горизонтальное vs вертикальное",
            "Знает кэширование: стратегии, cache invalidation, CDN",
            "Знает балансировку нагрузки: алгоритмы, L4 vs L7",
            "Умеет решать проблему C10K"
          ],
          "optional": [
            "Умеет решать проблему C10M"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Architecting for Scale — Lee Atchison",
          "url": null
        },
        {
          "type": "article",
          "title": "12 Factor App",
          "url": "https://12factor.net/ru/"
        }
      ],
      "prerequisites": [
        "sysdesign-microservices",
        "db-scaling"
      ]
    },
    {
      "id": "integration-http-rest",
      "categoryId": "integration",
      "title": "Интеграция: HTTP, REST и gRPC",
      "subtitle": "Integration Architecture & Protocols",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основы протокола HTTP: методы, заголовки, структура сообщения",
            "Знает способы интеграции приложений: RPC/SOAP vs REST"
          ],
          "optional": [
            "Знает основные уровни модели OSI",
            "Знает WebSocket, SSE, long polling, polling"
          ]
        },
        {
          "level": 2,
          "required": [
            "Знает подробности HTTP: caching, keep-alive, content-type, cookie, CORS",
            "Знает принципы построения RESTful API",
            "Знает паттерны отказоустойчивости: Circuit Breaker, Retry, Fallback, Rate Limiter",
            "Умеет строить асинхронное взаимодействие"
          ],
          "optional": [
            "Знает принцип работы и применимость gRPC",
            "Знает что происходит когда кликаешь на ссылку в браузере"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает DNS, IP, OSI Model с примерами протоколов, TCP vs UDP",
            "Знает HTTP/2",
            "Знает и умеет применять Enterprise Integration Patterns"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Enterprise Integration Patterns — Hohpe, Woolf",
          "url": null
        },
        {
          "type": "article",
          "title": "enterpriseintegrationpatterns.com",
          "url": "https://www.enterpriseintegrationpatterns.com/"
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "messaging-basics",
      "categoryId": "messaging",
      "title": "Брокеры сообщений: Основы",
      "subtitle": "Message Brokers Fundamentals",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает для чего нужны брокеры сообщений и какие задачи решают",
            "Знает сущности producer, consumer, queue"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Знает гарантии доставки: at-most-once, at-least-once, exactly-once",
            "Знает как и где реализовать каждую гарантию"
          ],
          "optional": []
        },
        {
          "level": 3,
          "required": [
            "Знает о транзакциях и уровнях изоляции в очередях",
            "Умеет организовать идемпотентную обработку в at-least-once delivery",
            "Умеет выбирать брокер при проектировании: commit log, queue, pub/sub (Kafka, RabbitMQ, NATS, Redis, Postgres)"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Understanding Message Brokers — Jakub Korab",
          "url": null
        }
      ],
      "prerequisites": [
        "integration-http-rest"
      ]
    },
    {
      "id": "kafka-basics",
      "categoryId": "kafka",
      "title": "Kafka: Основные концепции",
      "subtitle": "Apache Kafka Core Concepts",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основные понятия: топик, партиция, группа консьюмеров, паттерн producer-consumer",
            "Умеет подключиться к Kafka из приложения, отправить и прочитать сообщение"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kafka: The Definitive Guide — Neha Narkhede et al.",
          "url": null
        }
      ],
      "prerequisites": [
        "messaging-basics"
      ]
    },
    {
      "id": "kafka-producer-consumer",
      "categoryId": "kafka",
      "title": "Kafka: Producer и Consumer",
      "subtitle": "Kafka Configuration & Delivery Semantics",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое offset, retention policy, rebalance в пределах группы",
            "Знает стратегии acks (acks=0, acks=1, acks=all)",
            "Знает типы сериализации: Avro Schema, Protobuf, JSON и Schema Registry",
            "Знает основные параметры настройки топика, продьюсера и консьюмера"
          ],
          "optional": [
            "Знает как работать с партициями и как выбрать ключ партиционирования"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kafka in Action — Dylan Scott et al.",
          "url": null
        }
      ],
      "prerequisites": [
        "kafka-basics"
      ]
    },
    {
      "id": "kafka-streams",
      "categoryId": "kafka",
      "title": "Kafka Streams",
      "subtitle": "Stream Processing with Kafka",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое Kafka Streams и для чего он нужен",
            "Знает базовые концепции: KStream, KTable, GlobalKTable",
            "Умеет написать простой stream processor"
          ],
          "optional": [
            "Знает что такое Kafka Connect и для чего он нужен"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kafka Streams in Action — William P. Bejeck Jr.",
          "url": null
        }
      ],
      "prerequisites": [
        "kafka-producer-consumer"
      ]
    },
    {
      "id": "kafka-advanced",
      "categoryId": "kafka",
      "title": "Kafka: Архитектура и продвинутые темы",
      "subtitle": "Kafka Broker Internals & High Availability",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает архитектуру и внутреннее устройство Kafka broker",
            "Знает как использовать репликацию для повышения доступности"
          ],
          "optional": [
            "Знает паттерны обработки ошибок: fail, ignore, dead letter queue, retry",
            "Знает как интерпретировать Kafka метрики: consumer lag, size и др.",
            "Знает как написать свой partition assignor"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Effective Kafka — Emil Koutanov",
          "url": null
        }
      ],
      "prerequisites": [
        "kafka-streams"
      ]
    },
    {
      "id": "rabbitmq-basics",
      "categoryId": "rabbitmq",
      "title": "RabbitMQ: Основные концепции",
      "subtitle": "RabbitMQ & AMQP Protocol",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает основные понятия AMQP: message, exchanges, queues",
            "Знает типы exchange: direct, fanout, topic",
            "Умеет подключиться к RabbitMQ из приложения, отправить и прочитать сообщение"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "RabbitMQ in Action — Alvaro Videla, Jason J. W. Williams",
          "url": null
        }
      ],
      "prerequisites": [
        "messaging-basics"
      ]
    },
    {
      "id": "rabbitmq-exchanges",
      "categoryId": "rabbitmq",
      "title": "RabbitMQ: Exchanges и маршрутизация",
      "subtitle": "Routing, Bindings & Queue Properties",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает модели подтверждения сообщений: ack, nack, reject",
            "Знает основные свойства очереди: durable, exclusive, auto-delete",
            "Знает основные параметры настройки клиента"
          ],
          "optional": [
            "Умеет настраивать подключение к RabbitMQ для своего стека"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "RabbitMQ in Depth — Gavin M. Roy",
          "url": null
        }
      ],
      "prerequisites": [
        "rabbitmq-basics"
      ]
    },
    {
      "id": "rabbitmq-reliability",
      "categoryId": "rabbitmq",
      "title": "RabbitMQ: Надёжность и ACK",
      "subtitle": "Message Acknowledgement & Reliability Patterns",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает расширенные свойства очереди: type, TTL, queue length, consumer priorities",
            "Знает как выбрать значение prefetch_count",
            "Знает как настроить и использовать dead letter механизм"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "rabbitmq-exchanges"
      ]
    },
    {
      "id": "rabbitmq-advanced",
      "categoryId": "rabbitmq",
      "title": "RabbitMQ: Кластеризация и DLQ",
      "subtitle": "RabbitMQ Clustering & Advanced Features",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает архитектуру и внутреннее устройство RabbitMQ",
            "Знает особенности работы RabbitMQ в кластере: federated plugin"
          ],
          "optional": [
            "Знает как интерпретировать метрики: queue size и др."
          ]
        }
      ],
      "resources": [],
      "prerequisites": [
        "rabbitmq-reliability"
      ]
    },
    {
      "id": "camunda-basics",
      "categoryId": "camunda",
      "title": "Camunda: BPM и BPMN",
      "subtitle": "Business Process Management",
      "order": 0,
      "track": "java",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое BPM (Business Process Management)",
            "Знает что такое DMN (Decision Model and Notation)",
            "Знает что такое BPMN (Business Process Model and Notation)",
            "Знает концепции Camunda Process Engine"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "docs",
          "title": "Документация Camunda",
          "url": "https://docs.camunda.org/manual/7.14/user-guide/process-engine"
        }
      ],
      "prerequisites": [
        "sysdesign-patterns"
      ]
    },
    {
      "id": "camunda-spring",
      "categoryId": "camunda",
      "title": "Camunda: Интеграция со Spring",
      "subtitle": "Camunda Process Engine + Spring Boot",
      "order": 1,
      "track": "java",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает сущности: Incidents, Delegates, Listeners, Process Variables",
            "Знает Camunda data model, Executions, Expression Language",
            "Знает Async Continuations и Transactions в Camunda",
            "Умеет конфигурировать Camunda со Spring Boot"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "docs",
          "title": "Документация Camunda — Spring Boot Integration",
          "url": "https://docs.camunda.org/manual/latest/user-guide/spring-boot-integration/"
        }
      ],
      "prerequisites": [
        "camunda-basics",
        "spring-boot"
      ]
    },
    {
      "id": "camunda-advanced",
      "categoryId": "camunda",
      "title": "Camunda: External Tasks и History",
      "subtitle": "Advanced Camunda Features",
      "order": 2,
      "track": "java",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое External Tasks, Scope Executions, Job Executor",
            "Знает как работает Audit Log и History"
          ],
          "optional": [
            "Знает Data Formats, Spin plugin, Process Engine Plugin"
          ]
        }
      ],
      "resources": [],
      "prerequisites": [
        "camunda-spring"
      ]
    },
    {
      "id": "kotlin-basics",
      "categoryId": "kotlin",
      "title": "Kotlin: Синтаксис и основные фичи",
      "subtitle": "Kotlin Language Fundamentals",
      "order": 0,
      "track": "kotlin",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает синтаксис языка: class, val/var, if/else, elvis operator, for, lambda",
            "Знает базовые фичи: Null safety, extensions, companion objects",
            "Знает data class, sealed class, top-level functions, tailrec",
            "Знает особенности коллекций: mutable/readonly коллекции",
            "Знает что такое suspend с точки зрения языка"
          ],
          "optional": [
            "Знает особенности системы типов: Any?, Nothing, nullability, variance"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kotlin in Action — Dmitry Jemerov, Svetlana Isakova",
          "url": null
        },
        {
          "type": "book",
          "title": "Head First Kotlin — Dawn Griffiths, David Griffiths",
          "url": null
        }
      ],
      "prerequisites": [
        "java-core-lang"
      ]
    },
    {
      "id": "kotlin-types",
      "categoryId": "kotlin",
      "title": "Kotlin: Система типов и продвинутые фичи",
      "subtitle": "Kotlin Type System & Advanced Features",
      "order": 1,
      "track": "kotlin",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает inline functions и inline classes",
            "Знает scoped extensions и как пользоваться DSL",
            "Знает что такое Sequence и его особенности",
            "Знает что такое lateinit и когда он нужен",
            "Знает operator и infix функции"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Programming Kotlin — Venkat Subramaniam",
          "url": null
        }
      ],
      "prerequisites": [
        "kotlin-basics"
      ]
    },
    {
      "id": "kotlin-coroutines",
      "categoryId": "kotlin",
      "title": "Kotlin: Корутины",
      "subtitle": "Kotlin Coroutines & Concurrency",
      "order": 2,
      "track": "kotlin",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает как suspend разворачивается в рантайме (state machine, восстановление локальных переменных)",
            "Знает как работает coroutines framework: dispatchers, scopes, flow API, channels",
            "Знает cancellation and timeouts, coroutine context"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "docs",
          "title": "Kotlinx Coroutines Guide",
          "url": "https://kotlinlang.org/docs/coroutines-guide.html"
        },
        {
          "type": "book",
          "title": "Kotlin Coroutines: Deep Dive — Marcin Moskala",
          "url": null
        }
      ],
      "prerequisites": [
        "kotlin-types"
      ]
    },
    {
      "id": "kotlin-dsl",
      "categoryId": "kotlin",
      "title": "Kotlin DSL и Extension Functions",
      "subtitle": "DSL Design & Functional Kotlin",
      "order": 3,
      "track": "kotlin",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет проектировать DSL с помощью extension functions и receivers",
            "Умеет использовать function types with receiver",
            "Знает как работает apply, let, run, also, with"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "kotlin-basics"
      ]
    },
    {
      "id": "kotlin-multiplatform",
      "categoryId": "kotlin",
      "title": "Kotlin: Интеграция с Java и JVM",
      "subtitle": "Kotlin/JVM Interop & Multiplatform",
      "order": 4,
      "track": "kotlin",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает особенности взаимодействия Kotlin и Java (interop)",
            "Знает как Kotlin компилируется в JVM байт-код",
            "Знает аннотации для Java-совместимости: @JvmStatic, @JvmField, @JvmOverloads"
          ],
          "optional": [
            "Знает Kotlin Multiplatform (KMP) и его возможности"
          ]
        }
      ],
      "resources": [],
      "prerequisites": [
        "kotlin-types",
        "jvm-internals"
      ]
    },
    {
      "id": "docker-basics",
      "categoryId": "docker",
      "title": "Docker: Контейнеры и образы",
      "subtitle": "Docker Fundamentals & Containerization",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет пользоваться docker CLI: pull, push, run, stop, rm",
            "Знает зачем нужен Docker контейнер",
            "Умеет писать Dockerfile и знает его синтаксис (FROM, RUN, COPY, CMD, ENTRYPOINT)"
          ],
          "optional": []
        },
        {
          "level": 2,
          "required": [
            "Умеет получить доступ к работающему контейнеру: docker logs, docker exec",
            "Знает аргументы команды run: volumes, ports, cgroup limits",
            "Знает как устроен Docker образ (слои)",
            "Знает разницу между виртуализацией и контейнеризацией"
          ],
          "optional": [
            "Умеет пользоваться docker-compose CLI"
          ]
        },
        {
          "level": 3,
          "required": [
            "Знает другие рантаймы для контейнеров: containerd, podman, их плюсы и минусы"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Docker Deep Dive — Nigel Poulton",
          "url": null
        },
        {
          "type": "book",
          "title": "Docker in Action — Jeff Nickoloff",
          "url": null
        }
      ],
      "prerequisites": [
        "build-tools-maven-gradle"
      ]
    },
    {
      "id": "docker-compose",
      "categoryId": "docker",
      "title": "Docker Compose и сети",
      "subtitle": "Docker Compose & Container Networking",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет писать docker-compose.yml файлы",
            "Знает как настроить сети между контейнерами",
            "Знает как настроить volumes для персистентности данных",
            "Умеет поднимать локальную среду разработки через docker-compose"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "docs",
          "title": "Docker Compose documentation",
          "url": "https://docs.docker.com/compose/"
        }
      ],
      "prerequisites": [
        "docker-basics"
      ]
    },
    {
      "id": "k8s-basics",
      "categoryId": "kubernetes",
      "title": "Kubernetes: Основные абстракции",
      "subtitle": "Kubernetes Core Concepts",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает концепции и основные абстракции k8s: Namespace, Deployment, ReplicaSet, Pod, Service, Ingress, ConfigMap",
            "Знает что такое пробы: liveness, readiness, startup",
            "Знает управление ресурсами: request, limit"
          ],
          "optional": [
            "Умеет работать с kubectl",
            "Знает жизненный цикл Pod-ов",
            "Знает CronJobs, StatefulSet",
            "Умеет локально развернуть ресурсы (minikube)"
          ]
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kubernetes in Action — Marko Luksa",
          "url": null
        },
        {
          "type": "book",
          "title": "The Kubernetes Book — Nigel Poulton",
          "url": null
        }
      ],
      "prerequisites": [
        "docker-basics"
      ]
    },
    {
      "id": "k8s-workloads",
      "categoryId": "kubernetes",
      "title": "Kubernetes: Workloads и ConfigMaps",
      "subtitle": "K8s Workloads, Secrets & Configuration",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает разные типы Workloads: Deployment, StatefulSet, DaemonSet, Job, CronJob",
            "Умеет работать с ConfigMap и Secrets",
            "Знает стратегии обновления: RollingUpdate, Recreate",
            "Умеет настраивать HPA (Horizontal Pod Autoscaler)"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "k8s-basics"
      ]
    },
    {
      "id": "k8s-helm",
      "categoryId": "kubernetes",
      "title": "Helm и деплой в Kubernetes",
      "subtitle": "Helm Charts & Infrastructure as Code",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Умеет пользоваться Helm: install, upgrade, rollback",
            "Умеет создавать и настраивать Helm Charts",
            "Знает альтернативы: Kustomize, Helmfile, Kapitan"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Kubernetes Patterns — Bilgin Ibryam, Roland Huß",
          "url": null
        }
      ],
      "prerequisites": [
        "k8s-workloads"
      ]
    },
    {
      "id": "k8s-advanced",
      "categoryId": "kubernetes",
      "title": "Kubernetes: Сеть и архитектура кластера",
      "subtitle": "K8s Networking & Cluster Architecture",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает как устроена сеть в k8s: CNI, Service Types (ClusterIP, NodePort, LoadBalancer)",
            "Знает архитектуру кластера: Control Plane, Worker Nodes, etcd",
            "Знает как профилировать и снимать дампы в k8s"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "k8s-helm"
      ]
    },
    {
      "id": "cicd-concepts",
      "categoryId": "cicd",
      "title": "CI/CD: Концепции",
      "subtitle": "Continuous Integration & Continuous Delivery",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает что такое CI (Continuous Integration) и какие задачи он решает",
            "Знает что такое CD (Continuous Delivery/Deployment) и какие задачи он решает"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Continuous Delivery — Jez Humble, David Farley",
          "url": null
        },
        {
          "type": "book",
          "title": "The DevOps Handbook — Kim, Debois, Willis, Humble",
          "url": null
        }
      ],
      "prerequisites": [
        "build-tools-maven-gradle",
        "docker-basics"
      ]
    },
    {
      "id": "cicd-pipelines",
      "categoryId": "cicd",
      "title": "CI/CD: Пайплайны и автоматизация",
      "subtitle": "CI/CD Pipelines (GitHub Actions, GitLab CI, Jenkins)",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает как устроены CI/CD пайплайны в проектах",
            "Умеет вносить правки в существующие CI/CD пайплайны",
            "Знает как работают популярные CI/CD системы: GitHub Actions, GitLab CI, Jenkins"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "cicd-concepts"
      ]
    },
    {
      "id": "cicd-strategies",
      "categoryId": "cicd",
      "title": "CI/CD: Стратегии деплоя",
      "subtitle": "Deployment Strategies & Release Management",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает стратегии деплоя: Canary, Rolling Update, Blue-Green",
            "Умеет настраивать CI/CD пайплайны с нуля",
            "Знает как организовать feature flags"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Accelerate — Nicole Forsgren, Jez Humble, Gene Kim",
          "url": null
        }
      ],
      "prerequisites": [
        "cicd-pipelines",
        "k8s-helm"
      ]
    },
    {
      "id": "cicd-gitops",
      "categoryId": "cicd",
      "title": "GitOps",
      "subtitle": "GitOps & ArgoCD",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает принципы GitOps: декларативность, Git как source of truth",
            "Умеет работать с ArgoCD или Flux для непрерывного деплоя в k8s"
          ],
          "optional": []
        }
      ],
      "resources": [],
      "prerequisites": [
        "cicd-strategies"
      ]
    },
    {
      "id": "obs-metrics",
      "categoryId": "observability",
      "title": "Observability: Метрики и Prometheus",
      "subtitle": "Metrics, Prometheus & Grafana",
      "order": 0,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает типы метрик: Counter, Gauge, Histogram, Summary",
            "Знает структуру метрики: название и лейблы",
            "Понимает что нельзя делать лейблы с бесконечной кардинальностью (например user_id)",
            "Умеет писать запросы на PromQL",
            "Знает базовые индикаторы приложений: 4 Golden Signals, RED, USE",
            "Знает как устроена доставка логов от приложения до UI",
            "Умеет выбрать уровни логирования в приложении"
          ],
          "optional": [
            "Знает базовые концепции SRE: SLA, SLI, SLO",
            "Умеет писать алёрты на основе индикаторов",
            "Знает разницу Histogram vs Summary"
          ]
        },
        {
          "level": 2,
          "required": [
            "Знает разницу между pull и push подходами для сбора метрик",
            "Знает внутреннее устройство Prometheus и VictoriaMetrics",
            "Знает альтернативы: Prometheus, VictoriaMetrics, Thanos, InfluxDB"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Observability Engineering — Charity Majors et al.",
          "url": null
        }
      ],
      "prerequisites": [
        "spring-boot",
        "k8s-basics"
      ]
    },
    {
      "id": "obs-logging",
      "categoryId": "observability",
      "title": "Observability: Логирование",
      "subtitle": "Structured Logging & Log Management",
      "order": 1,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает принципы структурированного логирования",
            "Умеет использовать SLF4J, Logback, Log4j2",
            "Знает как устроен ELK стек (Elasticsearch, Logstash, Kibana)",
            "Знает как корреляционные ID помогают трассировке запросов"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "I Heart Logs — Jay Kreps",
          "url": null
        }
      ],
      "prerequisites": [
        "obs-metrics"
      ]
    },
    {
      "id": "obs-tracing",
      "categoryId": "observability",
      "title": "Observability: Трассировка",
      "subtitle": "Distributed Tracing & OpenTelemetry",
      "order": 2,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает принципы distributed tracing: spans, traces, context propagation",
            "Умеет интегрировать OpenTelemetry в Spring Boot приложение",
            "Знает Jaeger, Zipkin как системы хранения трейсов"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Distributed Systems Observability — Cindy Sridharan",
          "url": null
        }
      ],
      "prerequisites": [
        "obs-metrics"
      ]
    },
    {
      "id": "obs-sre",
      "categoryId": "observability",
      "title": "Observability: SRE и SLO",
      "subtitle": "Site Reliability Engineering & Error Budgets",
      "order": 3,
      "track": "both",
      "levels": [
        {
          "level": 1,
          "required": [
            "Знает концепции SRE: SLA (Service Level Agreement), SLI (Service Level Indicator), SLO (Service Level Objective)",
            "Знает что такое Error Budget и как им пользоваться",
            "Знает принципы построения on-call ротации и post-mortem",
            "Умеет проектировать alerts на основе SLO"
          ],
          "optional": []
        }
      ],
      "resources": [
        {
          "type": "book",
          "title": "Site Reliability Engineering — Google",
          "url": "https://sre.google/sre-book/table-of-contents/"
        }
      ],
      "prerequisites": [
        "obs-tracing",
        "obs-logging",
        "sysdesign-reliability"
      ]
    }
  ]
};