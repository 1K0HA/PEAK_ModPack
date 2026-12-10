const CONFIG = Object.freeze({
  proPrice: 9.99,
  currency: 'USD',
  buyUrl: 'https://t.me/Ik0na_tgc?direct',
  freeUrl: 'https://t.me/Ik0na_tgc',
  freeDirect: false,
  telegramUrl: 'https://t.me/Ik0na_tgc',
  art: {
    hero: 'assets/images/hero.webp',
    free: 'assets/images/free.webp',
    pro: 'assets/images/pro.webp',
    winter: 'assets/images/winter.webp',
    utility: 'assets/images/utility-panel.webp',
    utilityRoom: 'assets/images/utility-room.webp',
    itemGuide: 'assets/images/item-guide.webp',
    localization: null,
  }
});
const EN = {
  "Item Guide — каталог предметов": "Item Guide — item catalog",
  "Utility Panel — расширенная комната": "Utility Panel — expanded lobby",
  "Utility Panel — быстрые действия": "Utility Panel — quick actions",
  "Оформленное превью интерфейса ранней версии; не скриншот текущей версии из игры.": "Stylized preview of an earlier interface version; not an in-game screenshot of the current version.",
  "Предпросмотр интерфейса": "Interface preview",
  "Закрыть изображение": "Close image",
  "Увеличить изображение": "Enlarge image",
  "Быстрые действия": "Quick actions",
  "Экраны Utility Panel": "Utility Panel screens",
  "Зимний режим": "Winter mode",
  "Я проверил работу меню и совместимость отключённого зимнего режима с ванильными игроками.": "I tested the menu and compatibility with vanilla players when winter is disabled.",
  "При OFF поддерживается игра с ванильным клиентом в обе стороны: модифицированный хост с ванильным гостем и модифицированный гость у ванильного хоста. DLL по-прежнему отображается в списке модов.": "With winter OFF, vanilla compatibility works both ways: a modded host with a vanilla guest, and a modded guest with a vanilla host. The DLL remains visible in the mod list.",
  "Исходное авторство и уведомления я сохранил. Право на публичное распространение модификации и исходных игровых ресурсов отдельно не подтверждено.": "I preserved the original credits and notices. Public redistribution rights for the modification and original game assets have not been separately confirmed.",
  "Максимальное число игроков в лобби, включая вас: 1–20. Большие группы могут работать нестабильно.": "Maximum lobby size, including yourself: 1–20. Large groups may be unstable.",
  "Я проверил файлы и используемые API относительно PEAK 3.1.": "I checked the files and APIs against PEAK 3.1.",
  "Я перенёс эти значения из PRO. Автоматического предотвращения всех пересечений окон при разных разрешениях здесь нет.": "I transferred these values from PRO. There is no automatic prevention of all window overlaps at different resolutions.",
  "Я добавил оригинальный пакет 1.0.1.": "I included the original 1.0.1 package.",
  "Русский язык": "Russian",
  "Английский язык": "English",

  "1K0HA / PEAK ModPack — твой маршрут к вершине": "1K0HA / PEAK ModPack — your route to the summit",
  "К содержимому": "Skip to content",
  "Меню": "Menu",
  "Редакции": "Editions",
  "Разработки": "My mods",
  "Сравнение": "Compare",
  "Каталог": "Catalog",
  "Справочник": "Field guide",
  "Хоткеи": "Hotkeys",
  "Купить PRO": "Buy PRO",
  "НЕОФИЦИАЛЬНЫЙ МОДПАК ДЛЯ PEAK": "UNOFFICIAL PEAK MODPACK",
  "ВЫШЕ.": "CLIMB.",
  "ВМЕСТЕ.": "TOGETHER.",
  "Я — 1K0HA. Собрал две редакции модпака PEAK для совместных восхождений, добавил удобные инструменты и собственные разработки.": "I'm 1K0HA. I built two editions of my PEAK modpack for shared climbs, with useful tools and original mods of my own.",
  "Выбрать сборку": "Choose an edition",
  "Сравнить FREE и PRO": "Compare FREE and PRO",
  "01 / БАЗОВЫЙ МАРШРУТ": "01 / BASE ROUTE",
  "02 / ПОЛНАЯ ЭКСПЕДИЦИЯ": "02 / FULL EXPEDITION",
  "ЭКСПЕДИЦИЯ": "EXPEDITION",
  "ПУТЬ К ВЕРШИНЕ": "ROUTE TO THE SUMMIT",
  "Идём дальше": "Keep climbing",
  "01 / ВЫБЕРИ МАРШРУТ": "01 / CHOOSE YOUR ROUTE",
  "Две редакции.": "Two editions.",
  "Одна вершина.": "One summit.",
  "Я подготовил FREE для комфортной совместной игры, а PRO — для тех, кому нужны расширенное управление, дополнительные улучшения и мои авторские инструменты.": "I built FREE for comfortable co-op play, and PRO for players who want advanced controls, more improvements and my original tools.",
  "БАЗОВЫЙ МАРШРУТ": "BASE ROUTE",
  "Иллюстрация FREE": "FREE edition artwork",
  "Я сделал FREE самостоятельной бесплатной сборкой без ограничения по времени.": "I made FREE a standalone edition with no time limit.",
  "плагинов": "plugins",
  "описанных настройки": "documented settings",
  "Лобби до 20 игроков (настраивает хост)": "Lobbies for up to 20 players (host configurable)",
  "Позднее подключение и информация о группе": "Late joining and team information",
  "Переключение ракурсов камеры": "Camera perspective switching",
  "Ускоренный запуск и исправление задержек кроссплея": "Faster startup and crossplay stutter fixes",
  "Авторское исправление quicksave": "My quicksave fix",
  "Найти FREE в Telegram": "Get FREE on Telegram",
  "Весь состав и настройки ↓": "Full catalog and settings ↓",
  "ПОЛНАЯ ЭКСПЕДИЦИЯ": "FULL EXPEDITION",
  "Иллюстрация PRO": "PRO edition artwork",
  "Цена в Telegram": "Price on Telegram",
  "В PRO я собрал свои разработки и дополнительные функции для более гибкой игры.": "In PRO, I combined my original mods with additional features for more flexible gameplay.",
  "раздела компонентов": "component entries",
  "описанная настройка": "documented settings",
  "Utility Panel — управление, защита и камеры": "Utility Panel — controls, protection and cameras",
  "Stability Fix — адресные игровые исправления": "Stability Fix — targeted game fixes",
  "Item Guide — 349 записей в игре": "Item Guide — 349 in-game entries",
  "Русификация поддержанных модов": "Russian localization for supported mods",
  "Выбор карты, расширенная графика и рюкзак": "Map selection, advanced graphics and backpack tools",
  "Приобрести PRO": "Get PRO",
  "17 — число плагинов FREE, включая пять служебных компонентов; отдельный патчер quicksave не входит в это число. 44 — число карточек PRO, включая библиотеки, загрузчик и патчер. Это разные единицы подсчёта.": "FREE has 17 plugins, including five infrastructure components; the separate quicksave patcher is not included in that number. PRO has 44 component entries, including libraries, the loader and patcher. These are different counting units.",
  "02 / СДЕЛАНО 1K0HA": "02 / MADE BY 1K0HA",
  "Не просто набор модов.": "More than a collection of mods.",
  "Для PRO я разработал собственные инструменты: от управления комнатой до русификации и исправлений. Авторство сторонних модов я указал в карточках каталога.": "I developed my own tools for PRO, from lobby management to localization and fixes. I credit third-party mod authors in the catalog.",
  "Скриншот Utility Panel": "Utility Panel screenshot",
  "Управляй экспедицией.": "Manage your expedition.",
  "Я объединил управление игроками, защиту, камеры, метки и команды в одной панели. Локальные инструменты доступны участнику; игровые действия требуют разрешения хоста.": "I combined player management, protection, cameras, markers and commands in one panel. Local tools are available to participants; gameplay actions require host permission.",
  "Подробнее ↗": "Learn more ↗",
  "Меньше сбоев.": "Fewer disruptions.",
  "Я собрал адресные исправления загрузки, переподключений, игровых объектов и Photon, добавил диагностику. Конкретный прирост FPS не обещаю.": "I assembled targeted fixes for loading, reconnecting, game objects and Photon, with diagnostics. I do not promise a specific FPS gain.",
  "Скриншот Item Guide": "Item Guide screenshot",
  "Знай свой маршрут.": "Know your route.",
  "Я собрал 349 записей, добавил поиск RU/ENG, условия наград и подборку для текущей карты. Справочник читает состояние коллекции из игры.": "I compiled 349 entries, added RU/ENG search, reward requirements and a current-map selection. The guide reads your collection state from the game.",
  "Скриншот русификации": "Localization screenshot",
  "Понятный интерфейс.": "A clearer interface.",
  "Я перевёл поддержанные окна, меню, подсказки и параметры, сохранив имена игроков, технические ключи и исходные английские подписи.": "I translated supported windows, menus, tooltips and settings while preserving player names, technical keys and the original English labels.",
  "03 / КАРТА ВОЗМОЖНОСТЕЙ": "03 / FEATURE MAP",
  "В чём разница?": "What's the difference?",
  "Я собрал здесь конкретные различия FREE и PRO, чтобы ты мог выбрать подходящую редакцию.": "I've listed the actual differences between FREE and PRO so you can choose the right edition.",
  "Возможность": "Feature",
  "Цена": "Price",
  "Бесплатно": "Free",
  "Расширенная комната / позднее подключение": "Expanded lobby / late joining",
  "Таблица игроков, метки, быстрый запуск": "Scoreboard, markers, fast startup",
  "Есть": "Included",
  "Переключение ракурсов": "Camera perspectives",
  "Utility Panel + свободная камера и зум": "Utility Panel + free camera and zoom",
  "Исправление quicksave": "Quicksave fix",
  "Панель управления и защиты": "Management and protection panel",
  "Расширенная диагностика и исправления": "Advanced diagnostics and fixes",
  "Базовые исправления": "Basic fixes",
  "Stability Fix, WhySoLaggy и другие": "Stability Fix, WhySoLaggy and others",
  "Русский справочник": "Russian-language guide",
  "Localization + справочник": "Localization + guide",
  "Внутриигровой справочник": "In-game guide",
  "Графика / DLSS": "Graphics / DLSS",
  "Выбор карты, статистика, быстрый рюкзак": "Map selection, stats, quick backpack access",
  "В комплекте": "Included",
  "¹ DLSS требует совместимую NVIDIA RTX; в стартовом профиле выключен. Настройки большой группы зависят от хоста; большие лобби могут быть нестабильны.": "¹ DLSS requires a compatible NVIDIA RTX GPU and is off in the default profile. Large-group settings depend on the host; large lobbies may be unstable.",
  "Иллюстрация зимнего события": "Winter event artwork",
  "04 / СЕЗОННОЕ СОБЫТИЕ": "04 / SEASONAL EVENT",
  "Зима": "Winter",
  "на вершине.": "at the summit.",
  "Я включил доработанный PeakWinterEvent 1.0.1.1 в обе редакции: зимнее оформление, события и предметы. По умолчанию оставил зиму выключенной; переключение применяется после полного перезапуска.": "I included my modified PeakWinterEvent 1.0.1.1 in both editions, with winter visuals, events and items. I left winter disabled by default; changes take effect after a full restart.",
  "Как включить зиму ↗": "How to enable winter ↗",
  "Важные условия": "Important requirements",
  "05 / ЧТО В РЮКЗАКЕ": "05 / WHAT'S IN THE PACK",
  "Каталог компонентов.": "Component catalog.",
  "Я описал состав обеих редакций, настройки, версии, управление и авторство. Выбери редакцию и найди нужный мод.": "I documented both editions, including settings, versions, controls and credits. Choose an edition and find the mod you need.",
  "От 1K0HA: я собрал эти карточки по версиям модов в моём комплекте. Технические описания и исходные значения оставляю точными, а авторство сторонних разработок — за их авторами.": "From 1K0HA: I compiled these entries for the versions included in my pack. I preserve technical descriptions and original values, and credit the original authors of third-party mods.",
  "Категория": "Category",
  "Все категории": "All categories",
  "Раскрыть карточки": "Expand cards",
  "Свернуть": "Collapse cards",
  "Ничего не найдено. Измени запрос или категорию.": "No results. Try a different search or category.",
  "06 / ПОЛЕВОЙ СПРАВОЧНИК": "06 / FIELD GUIDE",
  "Управление и настройки.": "Controls and settings.",
  "Я собрал здесь все пояснения, стартовые параметры, мои доработки и ответы на вопросы.": "I collected explanations, starting settings, my modifications and answers to common questions here.",
  "От 1K0HA: здесь я объясняю, как пользоваться моей сборкой и какие настройки подготовил. Исходные технические ключи и значения не переименовываю.": "From 1K0HA: I explain how to use my pack and the settings I've prepared. I keep original technical keys and values unchanged.",
  "07 / У КОСТРА": "07 / BY THE CAMPFIRE",
  "Частые вопросы.": "Frequently asked questions.",
  "Нужно ли покупать PRO всем друзьям?": "Does every friend need to buy PRO?",
  "За что ты платишь в PRO?": "What do you pay for in PRO?",
  "За расширенный комплект, мои разработки, подготовленные настройки, русификацию и интеграцию компонентов. Я не выдаю сторонние моды за свои и указываю их авторов в каталоге.": "The expanded pack, my own development work, prepared settings, Russian localization and component integration. I do not claim third-party mods as my own and credit their authors in the catalog.",
  "FREE — пробная версия?": "Is FREE a trial?",
  "Нет. Я оставил FREE самостоятельной бесплатной редакцией без ограничения по времени.": "No. I kept FREE as a standalone free edition without a time limit.",
  "Гарантирован ли прирост FPS?": "Is higher FPS guaranteed?",
  "Нет. Я включил исправления конкретных проблем и дополнительные настройки графики, но не обещаю гарантированный прирост FPS. Итог зависит от компьютера, сцены, версии игры и конфигурации.": "No. I included targeted fixes and additional graphics settings, but I do not guarantee higher FPS. Results depend on hardware, the scene, game version and configuration.",
  "Где скачать FREE и приобрести PRO?": "Where can I download FREE or buy PRO?",
  "Я распространяю FREE через свой Telegram-канал, а PRO можно приобрести в личных сообщениях канала. Ссылки оставил в карточках редакций.": "I distribute FREE through my Telegram channel, and PRO is available through the channel's direct messages. I've provided links in the edition cards.",
  "ПОСЛЕДНИЙ ШАГ": "THE FINAL STEP",
  "До встречи": "See you",
  "Я развиваю этот неофициальный проект независимо от разработчиков PEAK. Авторов сторонних модов указал в каталоге.": "I develop this unofficial project independently of the PEAK developers. Third-party mod authors are credited in the catalog.",
  "Наверх ↑": "Back to top ↑",
  "Зачем нужен": "Purpose",
  "Как пользоваться": "How to use",
  "Подробнее о работе мода": "How this mod works",
  "Автор мода": "Mod author",
  "Автор пакета": "Package author",
  "Версия в комплекте": "Included version",
  "Версия в сборке": "Included version",
  "Зависимости": "Dependencies",
  "Зависимости в комплекте": "Included dependencies",
  "Как изменить настройки": "How to change settings",
  "Копировать": "Copy",
  "Параметр и исходный ключ": "Setting and original key",
  "Тип": "Type",
  "У автора": "Author default",
  "В сборке": "Pack value",
  "Что меняет": "What it does",
  "выключено": "disabled",
  "включено": "enabled",
  "Значение автора": "Author default",
  "Отдельно не задано в комплекте.": "Not explicitly set in this pack.",
  "Переключатель": "Toggle",
  "Целое число": "Integer",
  "Дробное число": "Decimal",
  "Текст": "Text",
  "Настройки": "Settings",
  "Отдельных пользовательских настроек в этой версии нет.": "This version has no separate user settings.",
  "Как отключить или удалить": "How to disable or remove",
  "Страница автора ↗": "Author's page ↗",
  "Я сверил сведения с DLL и настройками этого комплекта.": "I checked the information against the DLLs and settings in this pack.",
  "Сеть и группа": "Network & team",
  "Оптимизация": "Performance",
  "Интерфейс": "Interface",
  "Камера": "Camera",
  "Экспедиция": "Expedition",
  "Основа": "Infrastructure",
  "Графика": "Graphics",
  "Диагностика": "Diagnostics",
  "Перевод": "Localization",
  "Персонаж": "Character",
  "Моя правка": "My modification",
  "Моя разработка": "My original mod",
  "Дополнительно": "Additional",
  "Основное": "General",
  "Экспериментальное": "Experimental",
  "Настройка": "Setting",
  "Параметр": "Setting",
  "Назначение": "Purpose",
  "По умолчанию": "Default",
  "Старт": "Initial value",
  "Раздел": "Category",
  "Загрузчик BepInEx": "BepInEx loader",
  "Клавиша": "Key",
  "Подробности": "Details",
  "Вкл.": "On",
  "Выкл.": "Off",
  "Максимум игроков": "Maximum players",
  "Дополнительные рюкзаки": "Extra backpacks",
  "Все скауты в вертолёте": "All scouts in the helicopter",
  "Сведения о лобби": "Lobby information",
  "Масштаб рендера": "Render scale",
  "Клавиша меню": "Menu hotkey",
  "Позднее подключение": "Late join",
  "Распределение голосовых групп": "Voice group assignment",
  "Еда для дополнительных игроков": "Food for extra players",
  "Вероятность хот-догов": "Hot dog chance",
  "Еда для поздних участников": "Food for late joiners",
  "Запуск только хостом": "Host-only start",
  "Количество еды: 0 — автоматически": "Food count: 0 = automatic",
  "Количество рюкзаков: 0 — автоматически": "Backpack count: 0 = automatic",
  "Фильтр увеличения": "Upscaling filter",
  "Профиль DLSS": "DLSS preset",
  "Профиль K (Transformer)": "Preset K (Transformer)",
  "Сдвиг выборки DLSS": "DLSS jitter",
  "Сила сдвига DLSS": "DLSS jitter strength",
  "Анизотропная фильтрация": "Anisotropic filtering",
  "Детализация вдали": "Distance detail",
  "Разрешение теней": "Shadow resolution",
  "Дальность теней": "Shadow distance",
  "Каскады теней": "Shadow cascades",
  "Мягкие тени": "Soft shadows",
  "Сглаживание камеры": "Camera anti-aliasing",
  "Многовыборочное сглаживание MSAA": "Multisample anti-aliasing (MSAA)",
  "0,77 с DLSS; 0,8 без DLSS": "0.77 with DLSS; 0.8 without DLSS",
  "Linear с DLSS; Auto без DLSS": "Linear with DLSS; Auto without DLSS",
  "Кнопки под рукой": "Controls at a glance",
  "Таблица игроков": "Scoreboard",
  "Удерживать": "Hold",
  "Рейтинг и шкала высоты": "Leaderboard and altitude scale",
  "Показать / скрыть": "Show / hide",
  "Настройки большой группы": "Large-group settings",
  "Ракурс камеры": "Camera perspective",
  "Следующий режим": "Next mode",
  "Паспорт": "Passport",
  "Открыть / закрыть": "Open / close",
  "Постоянный рейтинг": "Persistent leaderboard",
  "Рейтинг и высота": "Leaderboard and altitude",
  "Игроки, защита и команды": "Players, protection and commands",
  "Настройки графики": "Graphics settings",
  "Предметы, значки и награды": "Items, badges and rewards",
  "Осмотр предмета": "Inspect item",
  "В обычном режиме": "In normal mode",
  "Надетый рюкзак": "Worn backpack",
  "Удерживать для выбора слота": "Hold to select a slot",
  "Камера от плеча": "Shoulder camera",
  "Три дистанции → первый вид": "Three distances → first person",
  "Плечо камеры / обзор": "Camera shoulder / look",
  "Нажать / удерживать": "Press / hold",
  "Свободная камера": "Free camera",
  "Включить / выключить": "Toggle",
  "Камеру к себе": "Reset camera to self",
  "В свободной камере": "In free camera mode",
  "Цель наблюдения": "Spectator target",
  "Предыдущий / следующий игрок": "Previous / next player",
  "Подписи во фрикаме": "Freecam labels",
  "Скрыть / сменить вид": "Hide / change view",
  "Зум камеры": "Camera zoom",
  "Удерживать; можно переназначить": "Hold; rebindable",
  "Расширенный отчёт": "Extended report",
  "На итоговом экране": "On the results screen",
  "Кто такой хост?": "Who is the host?",
  "Что такое cfg?": "What is a cfg file?",
  "Что значат true и false?": "What do true and false mean?",
  "Что означают true и false?": "What do true and false mean?",
  "Почему часть меню на английском?": "Why are some menus in English?",
  "Как вернуть параметр?": "How do I restore a setting?",
  "Моды дадут больше FPS?": "Will the mods increase FPS?",
  "Почему остались английские слова?": "Why are some words still in English?",
  "Как вернуть настройку?": "How do I restore a setting?",
  "Предупреждение — это поломка?": "Does a warning mean something is broken?",
  "Лёгкий старт.": "An easy start.",
  "Полезные мелочи.": "Helpful extras.",
  "БЕСПЛАТНО · 17 МОДОВ": "FREE · 17 MODS",
  "Я оставил в бесплатной сборке помощь для совместной игры, удобный интерфейс и несколько исправлений. Здесь описано именно то, что лежит в этом комплекте.": "I kept co-op improvements, a convenient interface and several fixes in FREE. This guide describes what is actually included.",
  "КОМАНДА": "TEAM",
  "Идём вместе": "Climb together",
  "Я добавил расширенное лобби, позднее подключение и метки упавших игроков, чтобы помочь команде держаться вместе.": "I added expanded lobbies, late joining and downed-player markers to help the team stay together.",
  "Настройки группы ↗": "Team settings ↗",
  "ОБЗОР": "VIEW",
  "Больше видно": "See more",
  "Я включил переключение камеры, таблицу игроков и расстояние до меток, чтобы во время подъёма было больше полезной информации.": "I included camera switching, a scoreboard and marker distances for more useful information during the climb.",
  "Кнопки под рукой ↗": "Controls at a glance ↗",
  "УДОБСТВО": "CONVENIENCE",
  "Проще настроить": "Easier to configure",
  "Я добавил поиск и дерево настроек, а в карточках объяснил, что меняет каждый параметр.": "I added search and a settings tree, and explained what each setting does in the cards.",
  "Открыть описание меню ↗": "Open menu description ↗",
  "Как считаются 17 модов?": "How are the 17 mods counted?",
  "В комплекте 17 плагинов: 12 игровых модов и меню, а также пять служебных компонентов — Core, UI, ModConfig, Items и SoftDependencyFix. Дополнительно включён ранний патчер 1K0HA.PEAK310.QuicksaveFix; он не является отдельным плагином в меню.": "The pack contains 17 plugins: 12 gameplay mods and menus, plus five infrastructure components — Core, UI, ModConfig, Items and SoftDependencyFix. The early patcher 1K0HA.PEAK310.QuicksaveFix is also included; it is not a separate plugin in the menu.",
  "Интерфейсы разведены по экрану": "UI elements are spaced across the screen",
  "Рейтинг игроков расположен ниже верхней границы экрана: отступ 180. Индикатор микрофона — слева. H открывает таблицу игроков, F7 скрывает или показывает постоянный рейтинг и шкалу высоты. Меню PEAKUnlimited открывается на F2. Настройки лучше менять в главном меню до начала забега.": "The leaderboard is offset 180 from the top of the screen. The microphone indicator is on the left. H opens the scoreboard; F7 toggles the persistent leaderboard and altitude scale. F2 opens PEAKUnlimited. I recommend changing settings in the main menu before a run.",
  "УПРАВЛЕНИЕ БЕСПЛАТНОЙ СБОРКИ": "FREE EDITION CONTROLS",
  "Я сверил эти назначения с файлами комплекта и кодом установленных версий. Твой личный cfg может задавать другие клавиши.": "I checked these bindings against the included files and installed versions' code. Your own cfg may define different keys.",
  "Таблица видна, пока удерживаешь клавишу. Хочешь открывать её нажатием — включи": "The scoreboard is visible while you hold the key. To toggle it with a press, enable",
  "Пара слов у костра": "A word by the campfire",
  "ПОНЯТНЫЕ ОТВЕТЫ": "CLEAR ANSWERS",
  "Тот, кто создал лобби. Настройки группы согласуй с ним.": "The person who created the lobby. Coordinate team settings with them.",
  "Текстовый файл с настройками. Секция записана в квадратных скобках, а значение — справа от знака равенства.": "A text settings file. Sections appear in square brackets; the value is to the right of the equals sign.",
  "— включено,": "— enabled,",
  "— выключено. В файл записывай именно эти слова.": "— disabled. Use these exact words in the file.",
  "Справочник полностью на русском. Перевод самих модов зависит от их поддержки языков; отдельные словари полной версии здесь не поставляются.": "The original guide is in Russian. In-game mod translations depend on language support; the full edition's separate dictionaries are not included here.",
  "Смотри колонку «У автора». Если мод поддерживает сброс в меню настроек, можно воспользоваться им.": "Check the Author default column. If the mod supports resetting through its settings menu, you can use that option.",
  "CrossplayStutterFix исправляет определённые задержки. Частота кадров зависит от сцены, компьютера и нагрузки; одинаковый прирост для всех не обещается.": "CrossplayStutterFix addresses specific stutters. FPS depends on the scene, hardware and workload; the same increase is not guaranteed for everyone.",
  "Что ещё входит в служебную основу?": "What else is included in the infrastructure?",
  "Загрузчик BepInEx 5.4.23.6, Harmony, MonoDetour и его интеграция, AutoHookGenPatcher и исправление DetourContext.Dispose. Эти библиотеки и загрузочные компоненты сохранены для работы модов; отдельных игровых окон у них нет.": "BepInEx 5.4.23.6, Harmony, MonoDetour and its integration, AutoHookGenPatcher and the DetourContext.Dispose fix. These libraries and loader components are needed by mods; they have no separate in-game windows.",
  "Общий журнал загрузчика:": "General loader log:",
  ". Если мод не появился в игре, сначала проверь его загрузку в этом файле.": ". If a mod does not appear in game, check this file for its load status first.",
  "ЕЩЁ ОДИН ШАГ": "ONE MORE STEP",
  "Подбор и настройка бесплатной сборки — 1K0HA. Авторы модов указаны в карточках.": "I selected and configured FREE — 1K0HA. Mod authors are credited in the cards.",
  "Один рюкзак.": "One backpack.",
  "Много полезного.": "Packed with useful tools.",
  "ЧТО ДАЁТ ЭТА СБОРКА": "WHAT THIS PACK OFFERS",
  "Я собрал моды, с которыми удобнее идти к вершине: видеть состояние команды, следить за маршрутом и управлять большой группой. А ещё добавил переводы и собственные исправления.": "I assembled mods that make the climb easier: track the team, follow the route and manage a large group. I also added translations and my own fixes.",
  "Места хватит": "Room for everyone",
  "Utility Panel расширяет группу и обрабатывает размещение новых участников, подключившихся во время забега.": "Utility Panel expands the group and handles placement of players who join during a run.",
  "Сеть и группа ↗": "Network & team ↗",
  "ИНФОРМАЦИЯ": "INFORMATION",
  "Всё перед глазами": "Everything in view",
  "Высота, выносливость, метки и таблица игроков помогают быстрее понять, что происходит с командой.": "Altitude, stamina, markers and the scoreboard help you understand what is happening with the team.",
  "Посмотреть управление ↗": "View controls ↗",
  "РУССКИЙ ЯЗЫК": "RUSSIAN LANGUAGE",
  "Меню понятнее": "Clearer menus",
  "Переводы настроек и собственных окон модов собраны в словари. Ники, названия модов и знакомые обозначения сохранены.": "Translations for settings and custom mod windows are stored in dictionaries. Nicknames, mod names and familiar abbreviations are preserved.",
  "Подробнее о переводе ↗": "More about localization ↗",
  "Этот файл — твоя памятка.": "This guide is your reference.",
  "Сначала короткое объяснение, затем управление и подробности. Все значения настроек и пути к файлам можно раскрыть внутри карточки нужного мода.": "A short explanation comes first, then controls and details. You can expand each mod card to find settings values and file paths.",
  "ОСНОВНЫЕ НАЗНАЧЕНИЯ СБОРКИ": "DEFAULT PACK CONTROLS",
  "Чтобы не вспоминать посреди подъёма. Если ты уже менял управление, твои личные назначения могут отличаться.": "Keep these handy during the climb. Your own bindings may differ if you have changed the controls.",
  "Запомни три клавиши:": "Remember three keys:",
  "F5 — панель, Z — быстрый рюкзак, C — зум камеры. Настройки удобнее менять в главном меню до начала игры; локальные камеры доступны в комнате без доверия; игровые команды требуют допуска хоста.": "F5 — panel, Z — quick backpack access, C — camera zoom. Settings are best changed in the main menu before a run; local cameras work in the lobby without trust permissions; gameplay commands require host authorization.",
  "Таблицу игроков нужно": "You need to",
  "удерживать": "hold the scoreboard key",
  ". Остальные назначения смотри в подписи рядом с кнопкой.": ". See the labels next to the other keys for their controls.",
  "Перед восхождением": "Before the climb",
  "СТАРТОВЫЕ НАСТРОЙКИ ГРУППЫ И ГРАФИКИ": "DEFAULT GROUP AND GRAPHICS SETTINGS",
  "Я задал эти значения для сборки PRO. Здесь они собраны вместе, чтобы было удобно сверить меню модов со сборкой.": "I set these values for PRO and collected them here so you can compare the mod menus with my pack defaults.",
  "СНАЧАЛА НАСТРОЙКИ — ПОТОМ ПОДЪЁМ": "SET UP FIRST, THEN CLIMB",
  "Лучше настраивать в главном меню, до начала игры.": "Configure settings in the main menu before starting a run.",
  "Открой": "Open",
  "для группы и": "for the group and",
  "для графики. Для сравнения меняй один параметр за раз. Настройки расширения лобби согласуй с хостом — тем, кто создал комнату.": "for graphics. Change one setting at a time to compare results. Coordinate lobby expansion with the host — the person who created the room.",
  "Расширенная комната": "Expanded lobby",
  "Настройки расширенной комнаты в Utility Panel": "Expanded lobby settings in Utility Panel",
  "F5 → Расширенная комната": "F5 → Expanded lobby",
  "Зачем нужна каждая настройка ↗": "What each setting does ↗",
  "Стартовые значения PEAK Visuals": "PEAK Visuals default values",
  "Два важных уточнения.": "Two important notes.",
  "После изменения экспериментального": "After changing the experimental",
  "перезапусти PEAK. DLSS в этом профиле выключен: сохранённые профиль K и параметры сдвига не включают его сами по себе.": "restart PEAK. DLSS is disabled in this profile: saved preset K and jitter settings do not enable it by themselves.",
  "Мои доработки": "My changes",
  "ЧТО ИЗМЕНИЛ 1K0HA": "CHANGES BY 1K0HA",
  "Сборка — это не только список модов. Здесь переводы, настройки и исправления, которые я подготовил для сборки PRO.": "The pack is more than a mod list. Here are the translations, settings and fixes I prepared for PRO.",
  "Теперь понятнее.": "Clearer now.",
  "По-русски.": "In Russian.",
  "1K0HA.LOCALIZATION + СЛОВАРИ МОДОВ": "1K0HA.LOCALIZATION + MOD DICTIONARIES",
  "Я сохранил прежний перевод настроек и добавил отдельный модуль для собственных окон модов. Русский перевод теперь учитывает выбранный язык: режим ENG сохраняет английский интерфейс.": "I kept the previous settings translation and added a separate module for custom mod windows. Russian translation now follows the selected language: ENG retains the English interface.",
  "Меню графики, большая группа, таблица игроков, отчёт, карта и справочник значков получили русские подписи. Для поддержанных окон предусмотрена кириллица.": "Graphics menus, large-group controls, scoreboard, report, map and badge guide now have Russian labels. Cyrillic is supported in the covered windows.",
  "Словари лежат отдельно от DLL. Их можно дополнять; для нового необычного интерфейса может понадобиться дополнительный обработчик.": "Dictionaries are stored separately from DLLs and can be extended. A new custom interface may need another handler.",
  "Открыть карточку русификации ↗": "Open localization entry ↗",
  "ЗНАКОМЫЙ СМЫСЛ, ПОНЯТНЫЕ СЛОВА": "FAMILIAR MEANING, CLEAR WORDS",
  "Названия модов, ники, клавиши и обозначения вроде FPS и DLSS остаются точными.": "Mod names, nicknames, keys and abbreviations such as FPS and DLSS stay unchanged.",
  "Что важно знать о переводе": "Important localization notes",
  "Новая версия мода может изменить его интерфейс. Если DLL не совпадает с проверенной, её перевод пропускается, а исходный текст остаётся доступным. Неизвестные фразы требуют дополнения словаря. Сырые журналы и технические записи об ошибках сохраняются.": "A new mod version may change its interface. If its DLL does not match the checked version, translation is skipped and original text remains available. Unknown phrases require dictionary updates. Raw logs and technical error records are preserved.",
  "Проверки словарей и обработчиков выполнены отдельно. Отображение всех окон, переносов и шрифтов в самой Unity требует игрового теста.": "Dictionaries and handlers were checked separately. Display of all windows, wrapping and fonts in Unity still requires in-game testing.",
  "БЕЗ СЛОЖНЫХ ОБЪЯСНЕНИЙ": "NO COMPLICATED EXPLANATIONS",
  "Тот, кто создал лобби. Часть настроек группы работает именно у него; это отмечено в описании мода.": "The person who created the lobby. Some team settings work on the host only; this is marked in the mod description.",
  "Обычный текстовый файл с настройками. В карточке показано, где он лежит и за что отвечает каждое значение.": "A plain-text settings file. The card shows where it is stored and what each value does.",
  "— выключено. Внутри файла записываются именно эти слова.": "— disabled. These exact words are used in the file.",
  "Имена игроков, названия модов, файлы и обозначения сохранены. Для новых неподдержанных фраз словарь нужно дополнить.": "Player names, mod names, files and abbreviations are preserved. New unsupported phrases require dictionary updates.",
  "В таблице есть значение «У автора». Его можно вернуть вручную или кнопкой сброса, если она есть в меню мода.": "The table shows the Author default value. Restore it manually or use the reset button if the mod menu has one.",
  "Не всегда. Например, сообщение о частых RPC означает превышение счётчика. Оно само по себе не доказывает ни читерство, ни причину просадки кадров.": "Not always. For example, an RPC frequency warning means a counter threshold was exceeded. It alone does not prove cheating or explain a frame-rate drop.",
  "Я — 1K0HA. Собрал, настроил и русифицировал комплект, добавил собственные доработки. Авторы оригинальных модов указаны в карточках.": "I'm 1K0HA. I assembled, configured and localized this pack, and added my own modifications. Original mod authors are credited in the cards.",
  "1K0HA — на главную": "1K0HA — home",
  "Основная навигация": "Main navigation",
  "Поиск по каталогу": "Search the catalog",
  "Пример перевода меню": "Menu translation example",
  "Редакция": "Edition",
  "Редакция справочника": "Guide edition",
  "Найти мод или функцию…": "Find a mod or feature…",
  "Скопировать путь настроек Stability Fix": "Copy Stability Fix settings path",
  "Больше места для друзей": "Room for more friends",
  "Я включил расширение лобби, чтобы в поход можно было взять больше друзей и подготовить дополнительные припасы.": "I added expanded lobbies so you can bring more friends and prepare extra supplies for the expedition.",
  "Присоединение во время забега": "Join during a run",
  "Я добавил этот мод, чтобы поздно подключившиеся игроки могли оказаться рядом с командой.": "I added this mod so late joiners can appear near the team.",
  "Исправление задержек кроссплея": "Crossplay stutter fix",
  "Для более комфортной игры я включил исправление части кратких зависаний кроссплея.": "I included a fix for some short crossplay freezes for smoother play.",
  "Недавние совместные игры": "Recently played with",
  "Я добавил возможность видеть участников совместного прохождения в списке недавних игроков Steam.": "I added the ability to see people you played with in Steam's recent players list.",
  "Команда перед глазами": "Team at a glance",
  "Я включил таблицу состояния команды, рейтинг высоты и шкалу биомов.": "I included a team scoreboard, altitude leaderboard and biome scale.",
  "Расстояние до меток": "Marker distances",
  "Я добавил отображение числового расстояния до обычных игровых меток.": "I added numeric distances to regular in-game markers.",
  "Метки упавших игроков": "Downed player markers",
  "Я включил метки, которые помогают заметить нуждающегося в помощи игрока и временно показывают место гибели.": "I included markers to help locate players in need and temporarily show where a player died.",
  "Индикатор микрофона": "Microphone indicator",
  "Я добавил возможность выбрать положение значка голосового чата и подсказки его клавиши.": "I added the option to reposition the voice chat icon and its key hint.",
  "Переключение камеры": "Camera switching",
  "Я включил переключение между видом от первого лица и двумя внешними ракурсами.": "I included switching between first person and two external perspectives.",
  "Быстрый запуск": "Fast startup",
  "Чтобы быстрее попасть в главное меню, я добавил пропуск стартовых заставок.": "I added startup splash skipping to get to the main menu faster.",
  "Удобное меню настроек": "Convenient settings menu",
  "Я включил удобное меню с поиском, деревом разделов, описаниями параметров и обзором модов.": "I included a menu with search, a settings tree, parameter descriptions and mod overview.",
  "Основа PEAKLib": "PEAKLib Core",
  "Я включил общую библиотеку, необходимую интерфейсу PEAKLib и меню настроек.": "I included the shared library required by PEAKLib UI and the settings menu.",
  "Интерфейс PEAKLib": "PEAKLib UI",
  "Я включил общие элементы интерфейса, необходимые меню настроек и его расширению.": "I included shared UI components required by the settings menu and its extension.",
  "Страницы настроек модов": "Mod settings pages",
  "Я добавил страницы параметров совместимых модов прямо в игровое меню PEAK.": "I added settings pages for compatible mods directly in PEAK's in-game menu.",
  "Исправление необязательных зависимостей": "Soft dependency fix",
  "Я включил исправление обработки необязательных зависимостей через игровой ReflectionUtility.": "I included a fix for optional dependencies handled by the game's ReflectionUtility.",
  "Зимнее событие PEAK": "PEAK Winter Event",
  "Предметы PEAKLib": "PEAKLib Items",
  "Я включил библиотеку новых предметов как обязательную зависимость зимнего мода.": "I included the new-item library required by the winter mod.",
  "Моё исправление quicksave": "My quicksave fix",
  "Я исправил завершение обработки отклонённого несовместимого быстрого сохранения.": "I fixed the termination of processing for rejected incompatible quicksaves.",
  "Я включил общую библиотеку для модов, использующих PEAKLib.": "I included the shared library for mods that use PEAKLib.",
  "Я включил библиотеку элементов интерфейса, необходимую модам PEAKLib.": "I included the UI component library required by PEAKLib mods.",
  "Меню настроек модов": "Mod settings menu",
  "Я добавил единое игровое меню настроек совместимых модов.": "I added a unified in-game settings menu for compatible mods.",
  "Тема времени суток": "Time-of-day theme",
  "Я включил тему интерфейса, меняющуюся вместе со временем суток.": "I included an interface theme that changes with the time of day.",
  "Расширенные настройки модов": "Advanced mod settings",
  "Я добавил расширенное меню с поиском, деревом разделов, описаниями, назначениями клавиш и переводом.": "I added an expanded menu with search, a settings tree, descriptions, key bindings and translation.",
  "Головные уборы призраков": "Ghost hats",
  "Я включил мод, сохраняющий видимость головных уборов у призраков.": "I included a mod that keeps hats visible on ghosts.",
  "Расширенная статистика": "Advanced stats",
  "Я добавил числовые показатели выносливости, сведения о союзниках и данные прохождения.": "I added numeric stamina indicators, ally information and run data.",
  "Я включил исправление работы игрового ReflectionUtility с необязательными зависимостями модов.": "I included a fix for the game's ReflectionUtility handling optional mod dependencies.",
  "Выбор карты": "Map selection",
  "Я добавил выбор карты и предварительный просмотр сведений о её биомах.": "I added map selection and biome previews.",
  "Содержимое рюкзака": "Backpack contents",
  "Я включил отображение предметов внутри рюкзака без открытия его окна.": "I included a view of the items inside a backpack without opening its window.",
  "Я добавил отображение расстояния от твоего персонажа до поставленной метки.": "I added distances from your character to placed markers.",
  "Я включил метки, которые помогают заметить потерявшего сознание союзника и добраться до него.": "I included markers to help spot and reach an unconscious ally.",
  "Расширенные настройки графики": "Advanced graphics settings",
  "Я добавил расширенное управление сглаживанием, тенями, детализацией, разрешением рендера и DLSS.": "I added advanced controls for anti-aliasing, shadows, detail, render resolution and DLSS.",
  "Продлённые эмоции": "Extended emotes",
  "Я включил мод, который продолжает эмоцию до начала движения персонажа.": "I included a mod that continues an emote until the character starts moving.",
  "Паспорт в любой момент": "Passport anytime",
  "Я добавил возможность открыть штатный паспорт вне аэропорта.": "I added the ability to open the built-in passport outside the airport.",
  "Диагностика задержек": "Stutter diagnostics",
  "Для диагностики задержек я включил сбор данных о времени кадра, памяти, методах и сетевых RPC.": "I included diagnostics that collect frame timing, memory, method and network RPC data.",
  "Русский шрифт": "Russian font",
  "Я включил замену шрифта русского интерфейса PEAK.": "I included a replacement font for PEAK's Russian interface.",
  "Положение микрофона": "Microphone position",
  "Я добавил возможность перемещать индикатор голосового чата и подсказку его клавиши.": "I added the option to move the voice chat indicator and key hint.",
  "Осмотр предметов": "Item inspection",
  "Я включил анимации осмотра предметов в руках и визуальные взмахи.": "I included held-item inspection animations and visual swings.",
  "Я включил исправление части задержек, связанных с интеграцией кроссплея.": "I included a fix for some stutters related to crossplay integration.",
  "Для быстрого запуска я добавил пропуск стартовых заставок.": "I added startup splash skipping for a faster launch.",
  "Я добавил возможность видеть участников совместных игр PEAK в списке недавних игр Steam.": "I added the ability to see PEAK co-op participants in Steam's recent players list.",
  "Расширенный отчёт скаута": "Extended scout report",
  "Я включил дополнительную информацию о забеге в итоговом отчёте.": "I included additional run information in the final report.",
  "Оптимизация пузырей лавы": "Lava bubble optimization",
  "Я добавил мод, отключающий эффект пузырей лавы в Caldera.": "I added a mod that disables the lava bubble effect in Caldera.",
  "Исправление сухих кактусов": "Dry cactus fix",
  "Я включил исправление выбора уровня детализации сухих кактусов в MESA.": "I included a fix for dry cactus level-of-detail selection in MESA.",
  "Исправление подключения к лобби": "Lobby connection fix",
  "Я добавил защиту от отдельных причин бесконечной загрузки при входе в лобби и позднем подключении.": "I added protection against some causes of infinite loading when joining a lobby or joining late.",
  "Рюкзак без снятия": "Backpack without dropping",
  "Я включил возможность открыть рюкзак на спине удержанием клавиши, не сбрасывая его на землю.": "I included the ability to open a worn backpack by holding a key instead of dropping it.",
  "FPS и состояние видеокарты": "FPS and GPU status",
  "Я добавил индикатор частоты кадров, загрузки и температуры NVIDIA GPU.": "I added an indicator for frame rate, NVIDIA GPU utilization and temperature.",
  "Регистрация и поведение торнадо": "Tornado registration and behavior",
  "Я включил мод для предварительной регистрации торнадо в Photon и исправления отдельных ошибок инициализации и синхронизации.": "I included a mod for early tornado registration in Photon and fixes for specific initialization and synchronization errors.",
  "1K0HA.Item.Guide": "1K0HA.Item.Guide",
  "Я разработал внутриигровой справочник предметов, значков и внешности с подборкой наград для текущей карты.": "I developed an in-game guide to items, badges and cosmetics, with a selection of rewards for the current map.",
  "Я включил BepInEx для запуска плагинов и патчеров сборки при старте PEAK.": "I included BepInEx to load the pack's plugins and patchers when PEAK starts.",
  "Библиотека MonoDetour": "MonoDetour library",
  "Я включил библиотеку перенаправления и анализа вызовов .NET.": "I included a .NET call detouring and analysis library.",
  "Интеграция MonoDetour": "MonoDetour integration",
  "Я включил интеграцию MonoDetour с BepInEx 5 и HarmonyX.": "I included MonoDetour integration with BepInEx 5 and HarmonyX.",
  "Генератор перехватов": "Hook generator",
  "Я добавил генератор сборок MMHOOK, необходимых модам на этапе предварительной загрузки.": "I added a generator for MMHOOK assemblies required by mods during preloading.",
  "Исправление DetourContext.Dispose": "DetourContext.Dispose fix",
  "Я включил исправление освобождения контекста перехватов MonoMod.RuntimeDetour.": "I included a fix for disposing MonoMod.RuntimeDetour hook contexts.",
  "Библиотека масштабирования": "Upscaling library",
  "Я включил библиотеку масштабирования изображения, необходимую PEAK Visuals.": "I included the image upscaling library required by PEAK Visuals.",
  "Русификация модов от 1K0HA": "1K0HA mod localization",
  "Я разработал модуль перевода поддержанных меню, подсказок, таблиц и сообщений модов на русский язык.": "I developed a module to translate supported mod menus, tooltips, tables and messages into Russian.",
  "Стабильность долгих походов": "Long expedition stability",
  "Я объединил точечные исправления загрузки, истории похода и отсутствующих игровых объектов, а также добавил журнал с подсчётом повторов.": "I combined targeted fixes for loading, run history and missing game objects, with a log that counts recurring events.",
  "1K0HA Utility Panel": "1K0HA Utility Panel",
  "Я разработал единую панель игроков, защиты, камер, меток и команд с интерфейсом RU/ENG.": "I developed a unified RU/ENG panel for players, protection, cameras, markers and commands.",
  "Переноска игроков в сознании": "Carry conscious players",
  "Я включил возможность поднять и нести товарища, даже если он в сознании.": "I included the ability to lift and carry a teammate even when they are conscious.",
  "Все настройки · 14": "All settings · 14",
  "Файлы в комплекте · 1": "Included files · 1",
  "Все настройки · 1": "All settings · 1",
  "Все настройки · 18": "All settings · 18",
  "Файлы в комплекте · 2": "Included files · 2",
  "Все настройки · 4": "All settings · 4",
  "Настройки · 1": "Settings · 1",
  "Все настройки · 2": "All settings · 2",
  "Все настройки · 11": "All settings · 11",
  "Состав файлов · 7": "File list · 7",
  "Состав файлов · 2": "File list · 2",
  "Состав файлов · 1": "File list · 1",
  "Состав файлов · 3": "File list · 3",
  "Все настройки · 23": "All settings · 23",
  "Все настройки · 15": "All settings · 15",
  "Все настройки · 41": "All settings · 41",
  "Все настройки · 5": "All settings · 5",
  "Все настройки · 3": "All settings · 3",
  "Состав файлов · 353": "File list · 353",
  "Состав файлов · 22": "File list · 22",
  "Состав файлов · 21": "File list · 21",
  "Все настройки · 28": "All settings · 28",
  "Все настройки · 7": "All settings · 7",
  "Графическое обозначение функций": "Feature illustration",
  "Язык и тема": "Language and theme",
  "Язык": "Language",
  "Тема": "Theme",
  "Авто": "Auto",
  "Светлая": "Light",
  "Тёмная": "Dark",
  "Английская версия: презентация, каталог и основные инструкции переведены. Часть подробных технических описаний и настроек пока доступна только на русском.": "English edition: the presentation, catalog summaries and main instructions are translated. Some detailed technical descriptions and settings are currently available in Russian only.",
  "Аа": "Aa",
  "1K0HA’s PEAK ModPack — FREE и PRO. Сравнение редакций, авторские разработки, каталог и инструкции.": "1K0HA’s PEAK ModPack — FREE and PRO. Edition comparison, original mods, catalog and instructions.",
  "Я включил доработанный PeakWinterEvent 1.0.1.1 в обе редакции — FREE и PRO. Он возвращает зимнее оформление PEAK, праздничные события и особые предметы. Я добавил глобальный переключатель, чтобы зимнее приключение оставалось полностью добровольным.": "I included my modified PeakWinterEvent 1.0.1.1 in both FREE and PRO. It brings back winter visuals, festive events and special items in PEAK. I added a global switch to make the winter adventure entirely optional.",
  "Я оставил зимний режим выключенным по умолчанию. Покупать PRO ради зимы не нужно: в бесплатной редакции уже есть совместимый мод.": "I left winter mode disabled by default. You do not need to buy PRO for winter: the free edition already includes a compatible mod.",
  "Зимний мир": "Winter world",
  "Снег на поверхности и в дополнительных биомах, снегопад, снежные кучи и следы скаутов.": "Snow-covered terrain and additional biomes, falling snow, snow piles and scout footprints.",
  "Праздничная атмосфера": "Festive atmosphere",
  "Рождественский аэропорт и Void, подарочный багаж, снеговики, огни костров, зимние облики и шапки Bing Bong и древнего идола.": "Christmas airport and Void, gift luggage, snowmen, campfire lights, winter skins and hats for Bing Bong and the ancient idol.",
  "Новые предметы": "New items",
  "Обёрточная бумага для лазания, печенье в виде скаутов, лечебная омела, фруктовый кекс, свитер и снежный шар для укрытия от ветра.": "Climbable wrapping paper, scout-shaped cookies, healing mistletoe, fruitcake, a sweater and a snow globe for shelter from the wind.",
  "Настройка события": "Event customization",
  "Пресеты All, Original Winter Update и Custom, горячие источники капибар и отдельная настройка альпийского ветра.": "All, Original Winter Update and Custom presets, capybara hot springs and a separate alpine wind setting.",
  "Зима выключена": "Winter OFF",
  "Можно играть с ванильными игроками без BepInEx и модов — как хостом, так и гостем. Остальные моды сборки не требуют установки у всех участников.": "You can play with vanilla players without BepInEx or mods, as either host or guest. The other mods in the pack do not require installation by every participant.",
  "Зима включена": "Winter ON",
  "Игроки без зимнего мода не смогут играть с тобой. Всем участникам нужна совместимая версия PeakWinterEvent с включённым зимним режимом. Достаточно FREE или PRO — покупать PRO всей команде не нужно.": "Players without the winter mod cannot play with you. Every participant needs a compatible version of PeakWinterEvent with winter mode enabled. FREE or PRO is sufficient; the whole team does not need to buy PRO.",
  "Совместная игра: важное исключение": "Multiplayer: the important exception",
  "Зимний мод — единственный мод в моих сборках, который при активации требует установки у всех участников.": "The winter mod is the only mod in my packs that requires installation by every participant when enabled.",
  "Что я добавил в зимнее событие": "What I included in the winter event",
  "Как включить или выключить зиму": "How to enable or disable winter",
  "Открой настройки игры → настройки модов → PEAK Winter Event. Измени «Новогодний режим / Winter Event», затем полностью перезапусти PEAK. При отключении зимы перезапуск тоже обязателен.": "Open game settings → mod settings → PEAK Winter Event. Change “Winter Event”, then fully restart PEAK. A restart is also required when disabling winter.",
  "Все настройки зимнего мода ↗": "All winter mod settings ↗",
  "Я доработал зимний мод для FREE и PRO: по умолчанию он выключен, а переключение применяется после полного перезапуска.": "I modified the winter mod for FREE and PRO: it is off by default, and changes take effect after a full restart.",
  "При ON игроки без зимнего мода не смогут играть вместе с тобой. Всем нужна совместимая активная версия PeakWinterEvent из FREE или PRO. Остальные моды не требуют установки у всех. Совместимость доработанной 1.0.1.1 с исходной 1.0.1 не предполагается. Язык интерфейса не должен менять сетевые идентификаторы.": "With winter ON, players without the winter mod cannot play with you. Everyone needs a compatible, enabled PeakWinterEvent from FREE or PRO. Other mods do not require installation by everyone. Compatibility between modified 1.0.1.1 and original 1.0.1 is not assumed. Interface language must not change network identifiers.",
  "Подготовка к совместной игре": "Preparing for multiplayer",
  "Для игры с ванильными друзьями выбери OFF и полностью перезапусти игру. Для зимней экспедиции попроси всех участников установить совместимый зимний мод, включить его и перезапустить PEAK.": "To play with vanilla friends, select OFF and fully restart the game. For a winter expedition, ask every participant to install a compatible winter mod, enable it and restart PEAK.",
  "Если возникнут проблемы при подключении, проверь активное состояние зимнего режима и версии мода у участников. Для диагностики сохрани свежий": "If connection problems occur, check the active winter mode and mod versions for all participants. For troubleshooting, save the latest",
  "Нет. Остальные моды моих сборок не требуют установки у всех участников: функции работают локально или со стороны хоста. Единственное исключение — активный зимний режим. Тогда всем нужен совместимый включённый PeakWinterEvent, который я добавил и в FREE, и в PRO. Если зима выключена после перезапуска, можно играть с ванильными друзьями без модов.": "No. The other mods in my packs do not require installation by every participant: features work locally or on the host side. The only exception is active winter mode. Everyone then needs a compatible, enabled PeakWinterEvent, which I included in both FREE and PRO. With winter disabled after a restart, you can play with vanilla friends without mods.",
  "В комплекте · OFF по умолчанию": "Included · OFF by default",
  "Игра с ванильными клиентами": "Play with vanilla clients",
  "Да, если зима выключена": "Yes, with winter OFF",
  "С кем можно играть": "Who you can play with",
  "Что доступно при активной зиме": "What is available with winter enabled",
  "Как включить или выключить": "How to enable or disable",
  "По умолчанию зима выключена": "Winter is disabled by default",
  "Что добавлено": "What was added",
  "Оригинальный PeakWinterEvent автора hiccup возвращает зимнее оформление, события и предметы. В этой версии я добавил отсекатель запуска: зимняя часть включается отдельно от страницы настроек. Версия доработанной DLL — 1.0.1.1; она отличается от исходной 1.0.1.": "The original PeakWinterEvent by hiccup restores winter visuals, events and items. In this version, I added a startup gate: winter functionality is activated separately from the settings page. The modified DLL is version 1.0.1.1, distinct from the original 1.0.1.",
  "Сохраняются 16 исходных групп: рождественский аэропорт, снежная поверхность, падающий снег, зима в дополнительных биомах, снежные кучи, подарочный багаж, шапки Bing Bong и древнего идола, зимние облики, огни костров, снеговики, новые зимние предметы, рождественский Void, горячие источники капибар, дополнительный альпийский ветер и следы скаутов.": "All 16 original feature groups are retained: Christmas airport, snow-covered surfaces, snowfall, winter in additional biomes, snow piles, gift luggage, Bing Bong and ancient idol hats, winter skins, campfire lights, snowmen, new winter items, Christmas Void, capybara hot springs, additional alpine wind and scout footprints.",
  "Сохранены пресеты All, Original Winter Update и Custom. Они задают набор зимних функций и не заменяют глобальный переключатель. Дополнительный альпийский ветер остаётся отдельной опцией.": "All, Original Winter Update and Custom presets are retained. They select winter features and do not replace the global switch. Additional alpine wind remains a separate option.",
  "Новые предметы: обёрточная бумага для лазания и оборачивания скаутов, печенье в виде участников, лечебная омела, многократно съедаемый фруктовый кекс, свитер в слоте рюкзака и снежный шар для укрытия от ветра. Все числовые параметры и правила берутся из оригинального мода.": "New items include wrapping paper for climbing and wrapping scouts, player-shaped cookies, healing mistletoe, fruitcake that can be eaten multiple times, a sweater in the backpack slot and a snow globe for wind shelter. All numeric parameters and rules come from the original mod."
};
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const getPref=(key,fallback)=>{try{return localStorage.getItem(key)||fallback;}catch{return fallback;}};
  const setPref=(key,value)=>{try{localStorage.setItem(key,value);}catch{}};
  let lang=getPref('peak-lang','ru')==='en'?'en':'ru';
  const tr=(ru)=>lang==='en'?(EN[ru]||ru):ru;
  const textEntries=[];const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){const node=walker.currentNode; if(node.parentElement.closest('script,style,noscript,code,pre,.original-name')||!/[А-Яа-яЁё]/.test(node.data))continue; const raw=node.data, key=raw.trim(); if(EN[key])textEntries.push({node,raw,key});}
  const attrEntries=[];for(const el of $$('[aria-label],[placeholder],[data-label],[alt],[title],meta[name=description]'))for(const attr of ['aria-label','placeholder','data-label','alt','title','content']){const ru=el.getAttribute(attr);if(ru&&(/[А-Яа-яЁё]/.test(ru)))attrEntries.push({el,attr,ru});}
  const getAttr=(ru)=>ru.startsWith('Скопировать путь ')?'Copy path '+ru.slice('Скопировать путь '.length):(EN[ru]||ru);
  const root=document.documentElement, theme=$('#site-theme'), langSelect=$('#site-lang');
  function syncSegment(group,value){const inputs=$$('input[type=radio]',group);const index=inputs.findIndex(input=>input.value===value);if(index<0)return;inputs[index].checked=true;group.style.setProperty('--segment-index',index);}
  const segmentValue=group=>$("input:checked",group)?.value;
  const systemDark=matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(value){value=['system','light','dark'].includes(value)?value:'system';root.dataset.theme=value;syncSegment(theme,value);setPref('peak-theme',value);const dark=value==='dark'||value==='system'&&systemDark.matches;$('meta[name="theme-color"]').content=dark?'#142c31':'#173b3b';}
  theme.addEventListener('change',()=>applyTheme(segmentValue(theme)));systemDark.addEventListener?.('change',()=>{if(segmentValue(theme)==='system')applyTheme('system');});applyTheme(getPref('peak-theme','system'));
  function updatePrice(){let price=tr('Цена в Telegram');if(typeof CONFIG.proPrice==='number'&&Number.isFinite(CONFIG.proPrice)&&CONFIG.proPrice>=0){try{price=new Intl.NumberFormat(lang==='en'?'en-US':'ru-RU',{style:'currency',currency:CONFIG.currency,maximumFractionDigits:2,minimumFractionDigits:0}).format(CONFIG.proPrice);}catch{price=String(CONFIG.proPrice);}}$$('[data-price]').forEach(el=>el.textContent=price);if(CONFIG.freeDirect)$$('[data-free-label]').forEach(a=>a.textContent=lang==='en'?'Download FREE ↗':'Скачать FREE ↗');}
  function applyLanguage(value){lang=value==='en'?'en':'ru';root.lang=lang;syncSegment(langSelect,lang);setPref('peak-lang',lang);for(const e of textEntries)e.node.data=lang==='en'?e.raw.replace(e.key,EN[e.key]):e.raw;for(const e of attrEntries)e.el.setAttribute(e.attr,lang==='en'?getAttr(e.ru):e.ru);$$('[data-en-notice]').forEach(el=>el.hidden=lang!=='en');updatePrice();}
  function safeUrl(value) {try {const u = new URL(value, location.href); return ['http:','https:'].includes(u.protocol) ? u.href : null;} catch {return null;}}
  $$('[data-link]').forEach(a => {const url = safeUrl(CONFIG[a.dataset.link]); if(url) a.href = url;});
  $$('[data-art]').forEach(slot=>{const path=CONFIG.art[slot.dataset.art];if(!path)return;let img=$('img',slot);if(!img){img=document.createElement('img');img.alt=slot.getAttribute('aria-label')||'';img.decoding='async';img.loading=slot.dataset.art==='hero'?'eager':'lazy';slot.append(img);}img.addEventListener('load',()=>{slot.classList.add('has-art');const label=$('.feature-emblem',slot);if(label)label.hidden=true;});img.addEventListener('error',()=>{img.remove();slot.classList.remove('has-art');const label=$('.feature-emblem',slot);if(label)label.hidden=false;});if(img.getAttribute('src')!==path)img.src=path;});

  $$('[data-showcase]').forEach(gallery=>{
    const buttons=$$('[data-slide]',gallery),slides=$$('.showcase-slide',gallery);
    if(!buttons.length||!slides.length)return;
    let current=0,gesture=null,suppressClickUntil=0;
    gallery.classList.add('is-enhanced');
    function select(index,focus=false){
      index=(index+slides.length)%slides.length;
      current=index;gallery.style.setProperty('--slide',index);
      buttons.forEach((button,i)=>{button.setAttribute('aria-pressed',String(i===index));if(focus&&i===index)button.focus();});
      slides.forEach((slide,i)=>{slide.setAttribute('aria-hidden',String(i!==index));slide.inert=i!==index;});
    }
    buttons.forEach((button,i)=>{button.addEventListener('click',()=>select(i));button.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();select(e.key==='Home'?0:e.key==='End'?slides.length-1:i+(e.key==='ArrowLeft'?-1:1),true);}});});
    const viewport=$('.showcase-viewport',gallery);
    viewport?.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.isPrimary)gesture={id:e.pointerId,x:e.clientX,y:e.clientY};},{passive:true});
    viewport?.addEventListener('pointercancel',()=>{gesture=null;},{passive:true});
    viewport?.addEventListener('pointerup',e=>{if(!gesture||e.pointerId!==gesture.id)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){select(current+(dx<0?1:-1));suppressClickUntil=performance.now()+450;}},{passive:true});
    viewport?.addEventListener('click',e=>{if(performance.now()<suppressClickUntil&&e.detail!==0){e.preventDefault();e.stopImmediatePropagation();}},{capture:true});
    select(0);
  });
  const showcaseDialog=$('#showcase-dialog');let showcaseTrigger;
  const preview=$('img',showcaseDialog), previewTitle=$('#showcase-dialog-title'), previewCaption=$('.showcase-caption',showcaseDialog);
  $$('[data-showcase-open]').forEach(link=>{
    const img=$('img',link);if(!img)return;
    const syncSource=()=>{link.href=img.getAttribute('src');};syncSource();img.addEventListener('load',syncSource);
    link.addEventListener('click',e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||typeof showcaseDialog.showModal!=='function'||!img.naturalWidth)return;
      e.preventDefault();showcaseTrigger=link;preview.src=img.currentSrc||img.src;preview.alt=img.alt;
      previewTitle.textContent=img.alt||tr('Предпросмотр интерфейса');
      previewCaption.hidden=!link.closest('.showcase');
      root.classList.add('lightbox-open');
      try{showcaseDialog.showModal();$('[data-showcase-close]',showcaseDialog).focus({preventScroll:true});}
      catch{root.classList.remove('lightbox-open');location.href=link.href;}
    });
  });
  $('[data-showcase-close]',showcaseDialog).addEventListener('click',()=>showcaseDialog.close());
  showcaseDialog.addEventListener('click',e=>{if(e.target===showcaseDialog||e.target.closest('.lightbox-stage'))showcaseDialog.close();});
  showcaseDialog.addEventListener('close',()=>{root.classList.remove('lightbox-open');preview.removeAttribute('src');preview.alt='';showcaseTrigger?.focus({preventScroll:true});});
  const navButton=$('.nav-toggle'),nav=$('#navigation');const closeNav=()=>{navButton.setAttribute('aria-expanded','false');nav.classList.remove('open');};
  navButton.addEventListener('click',()=>{const open=navButton.getAttribute('aria-expanded')!=='true';navButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
  $$('a',nav).forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav();});
  document.addEventListener('pointerdown',e=>{if(navButton.getAttribute('aria-expanded')==='true'&&!e.target.closest('.nav'))closeNav();},{passive:true});
  matchMedia('(max-width: 700px)').addEventListener?.('change',closeNav);
  matchMedia('(max-width: 1280px)').addEventListener?.('change',closeNav);
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const disclosures=new Map();
  const active=new Set();
  function finishDisclosure(d){
    const state=disclosures.get(d); if(!state)return;
    state.animation?.cancel(); d.open=state.target;
    d.classList.remove('is-animating','is-closing');
    disclosures.delete(d); active.delete(d);
  }
  function setDisclosure(d,open,animate=true){
    const previous=disclosures.get(d);
    if(previous?.target===open&&animate)return;
    if(!previous&&d.open===open)return;
    for(let parent=d.parentElement?.closest('details');parent;parent=parent.parentElement?.closest('details')){
      if(disclosures.has(parent))finishDisclosure(parent);
    }
    if(!open)for(const child of [...active])if(child!==d&&d.contains(child))finishDisclosure(child);
    const from=d.getBoundingClientRect().height;
    if(previous){previous.animation?.cancel();disclosures.delete(d);active.delete(d);}
    d.classList.remove('is-animating','is-closing');
    if(!animate||reducedMotion.matches||!d.getClientRects().length||typeof d.animate!=='function'){
      d.open=open;return;
    }
    d.open=open;
    const to=d.getBoundingClientRect().height;
    if(!open)d.open=true;
    if(Math.abs(from-to)<1){d.open=open;return;}
    d.classList.add('is-animating'); d.classList.toggle('is-closing',!open);
    const animation=d.animate([{height:`${from}px`},{height:`${to}px`}],{
      duration:open?320:260,easing:'cubic-bezier(.22,.8,.24,1)',fill:'both'
    });
    const state={animation,target:open};disclosures.set(d,state);active.add(d);
    animation.onfinish=()=>{if(disclosures.get(d)===state)finishDisclosure(d);};
  }
  document.addEventListener('click',e=>{
    const summary=e.target.closest('summary');
    if(!summary||e.defaultPrevented||e.target.closest('a,button,input,select,textarea'))return;
    const d=summary.parentElement;if(d?.tagName!=='DETAILS')return;
    e.preventDefault();setDisclosure(d,!(disclosures.get(d)?.target??d.open));
  });
  reducedMotion.addEventListener?.('change',()=>{if(reducedMotion.matches)for(const d of [...active])finishDisclosure(d);});
  let edition='pro';const search=$('#search'),category=$('#category'),count=$('#result-count'),empty=$('#catalog-empty');
  const normalize=value=>String(value||'').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/\s+/g,' ');
  const cards=Object.fromEntries(['free','pro'].map(ed=>[ed,$$('.mod',document.getElementById(ed+'-catalog')).map(card=>({card,category:card.dataset.category||'Основа',text:normalize(card.textContent),english:normalize([...card.querySelectorAll('h3,.summary-text,.tag')].map(el=>[...el.childNodes].map(n=>n.nodeType===3?(EN[n.textContent.trim()]||n.textContent):n.textContent).join(' ')).join(' '))}))]));
  function updateCategories(){category.replaceChildren(new Option(tr('Все категории'),''));[...new Set(cards[edition].map(x=>x.category))].sort((a,b)=>tr(a).localeCompare(tr(b),lang)).forEach(c=>category.add(new Option(tr(c),c)));}
  function render(){const terms=normalize(search.value).trim().split(/\s+/).filter(Boolean);let n=0;cards[edition].forEach(x=>{const show=(!category.value||x.category===category.value)&&terms.every(t=>x.text.includes(t)||x.english.includes(t)||normalize(x.card.textContent).includes(t));x.card.hidden=!show;if(show)n++;});count.textContent=lang==='en'?`${edition.toUpperCase()} · ${n} of ${cards[edition].length} entries`:`${edition.toUpperCase()} · ${n} из ${cards[edition].length} карточек`;empty.hidden=n!==0;}
  function selectEdition(ed,{reset=false}={}){if(!cards[ed])return;const changed=edition!==ed;if(changed)for(const d of [...active])finishDisclosure(d);edition=ed;$('[data-nav-keys]').setAttribute('href','#'+ed+'-keys');$$('[data-panel]').forEach(p=>p.hidden=p.dataset.panel!==ed);$$('[data-ed]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ed===ed)));if(changed||reset){search.value='';updateCategories();}render();}
  $$('[data-ed]').forEach(b=>b.addEventListener('click',()=>selectEdition(b.dataset.ed,{reset:true})));
  search.addEventListener('input',render);category.addEventListener('change',render);$('#expand-cards').addEventListener('click',()=>cards[edition].forEach(x=>{if(!x.card.hidden)setDisclosure(x.card,true);}));$('#collapse-cards').addEventListener('click',()=>cards[edition].forEach(x=>setDisclosure(x.card,false,!x.card.hidden)));applyLanguage(lang);updateCategories();selectEdition(edition);langSelect.addEventListener('change',()=>{for(const d of [...active])finishDisclosure(d);const old=category.value;applyLanguage(segmentValue(langSelect));updateCategories();category.value=old;render();});
  function revealHash(hash){let id;try{id=decodeURIComponent(hash.slice(1));}catch{return;}const target=document.getElementById(id);if(!target)return;const panel=target.closest('[data-panel]');if(panel){selectEdition(panel.dataset.panel,{reset:true});for(let p=target;p;p=p.parentElement){if(p.tagName==='DETAILS')setDisclosure(p,true,false);}}target.closest('.reveal')?.classList.add('visible');requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
  document.addEventListener('click',e=>{const anchor=e.target.closest('a[href^="#"]');if(anchor){const hash=anchor.getAttribute('href');if(hash.length>1){e.preventDefault();if(location.hash!==hash)history.pushState(null,'',hash);revealHash(hash);}}const b=e.target.closest('button[data-copy]');if(b){const value=b.dataset.copy;const previous=b.textContent;const fallback=()=>{const field=document.createElement('textarea');field.value=value;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();let ok=false;try{ok=document.execCommand('copy');}catch{}field.remove();return ok;};(async()=>{let ok=false;try{if(navigator.clipboard){await navigator.clipboard.writeText(value);ok=true;}else ok=fallback();}catch{ok=fallback();}b.textContent=ok?(lang==='en'?'Copied':'Скопировано'):(lang==='en'?'Copy failed':'Не удалось');setTimeout(()=>b.textContent=previous,1500);})();}});
  addEventListener('hashchange',()=>revealHash(location.hash));if(location.hash)revealHash(location.hash);
  const reduced=reducedMotion, finePointer=matchMedia('(hover: hover) and (pointer: fine)');
  const hero=$('.hero'),progress=$('.progress');
  const reveals=$$('.reveal,#manual>.section-head,.catalog-controls,.winter-intro,.winter-compat,.winter-features,.winter-instructions'), depthArt=$$('.edition .art-slot.has-art,.winter .art-slot.has-art');
  const atmospheres=[hero,...$$('.wave-art,#work,#winter,.final-cta,#editions,#compare')];
  const depthCards=$$('.edition,.feature');
  let revealObserver, visibilityObserver, queued=false, activeCard=null, pointer=null, heroPointer=null;
  function resetCard(card){if(!card)return;card.style.removeProperty('--tilt-x');card.style.removeProperty('--tilt-y');card.style.removeProperty('--lift');card.classList.remove('depth-active');}
  function resetHero(){hero.style.removeProperty('--camera-x');hero.style.removeProperty('--camera-y');}
  function configureMotion(){
    revealObserver?.disconnect();visibilityObserver?.disconnect();
    if(reduced.matches){root.classList.remove('motion');reveals.forEach(n=>{n.classList.add('visible');n.classList.remove('entering');});depthCards.forEach(resetCard);depthArt.forEach(n=>n.style.removeProperty('--art-depth'));resetHero();activeCard=null;pointer=null;heroPointer=null;atmospheres.forEach(n=>n.classList.remove('in-view'));queue();return;}
    if('IntersectionObserver' in window){
      reveals.forEach((n,i)=>{n.classList.add('reveal');const siblings=[...n.parentElement.children].filter(x=>x.classList.contains('reveal'));const position=Math.max(0,siblings.indexOf(n));n.style.setProperty('--reveal-delay',Math.min(position,3)*65+'ms');n.dataset.enter=n.matches('.edition,.feature,.winter-mode,.winter-feature')?(position%2?'right':'left'):n.matches('.section-head,.winter-intro')?'left':i%3===0?'right':'up';});
      revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const n=entry.target;n.classList.add('visible');if(!n.matches(':focus-within'))n.classList.add('entering');revealObserver.unobserve(n);}}),{threshold:.02,rootMargin:'0px 0px 24px 0px'});
      reveals.filter(n=>!n.classList.contains('visible')).forEach(n=>revealObserver.observe(n));
      visibilityObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('in-view',entry.isIntersecting)),{threshold:0});
      atmospheres.forEach(n=>visibilityObserver.observe(n));
      root.classList.add('motion');
    }else{reveals.forEach(n=>n.classList.add('visible'));}
    queue();
  }
  document.addEventListener('focusin',e=>{const n=e.target.closest('.reveal');n?.classList.add('visible');n?.classList.remove('entering');});
  document.addEventListener('animationend',e=>{if(e.animationName==='peak-enter')e.target.classList.remove('entering');});
  document.addEventListener('visibilitychange',()=>root.classList.toggle('motion-paused',document.hidden));
  function scrollUpdate(){
    queued=false;const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    progress.style.width=(max>0?Math.min(100,100*y/max):0)+'%';
    const motion=!reduced.matches&&!showcaseDialog.open;
    const hr=hero.getBoundingClientRect();
    hero.style.setProperty('--parallax',motion&&hr.bottom>0?Math.min(Math.max(y,0)*.085,32)+'px':'0px');
    if(motion){
      for(const slot of depthArt){const r=slot.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){const shift=Math.max(-1,Math.min(1,(innerHeight/2-r.top-r.height/2)/(innerHeight/2+r.height/2)));slot.style.setProperty('--art-depth',(shift*Math.min(10,r.height*.025)).toFixed(2)+'px');}}
      if(finePointer.matches&&heroPointer){hero.style.setProperty('--camera-x',(heroPointer.x*12).toFixed(2)+'px');hero.style.setProperty('--camera-y',(heroPointer.y*8).toFixed(2)+'px');}
      if(finePointer.matches&&activeCard&&pointer){const r=activeCard.getBoundingClientRect();const x=Math.max(-1,Math.min(1,(pointer.x-r.left-r.width/2)/(r.width/2))),v=Math.max(-1,Math.min(1,(pointer.y-r.top-r.height/2)/(r.height/2)));activeCard.style.setProperty('--tilt-x',(-v*2.5).toFixed(2)+'deg');activeCard.style.setProperty('--tilt-y',(x*2.5).toFixed(2)+'deg');activeCard.style.setProperty('--lift','-4px');activeCard.classList.add('depth-active');}
    }
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(scrollUpdate);}}
  hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!finePointer.matches||reduced.matches)return;const r=hero.getBoundingClientRect();heroPointer={x:(e.clientX-r.left-r.width/2)/(r.width/2),y:(e.clientY-r.top-r.height/2)/(r.height/2)};queue();},{passive:true});
  hero.addEventListener('pointerleave',()=>{heroPointer=null;resetHero();});
  depthCards.forEach(card=>{
    card.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!finePointer.matches||reduced.matches||showcaseDialog.open)return;if(activeCard!==card){resetCard(activeCard);activeCard=card;}pointer={x:e.clientX,y:e.clientY};queue();},{passive:true});
    card.addEventListener('pointerleave',()=>{resetCard(card);if(activeCard===card){activeCard=null;pointer=null;}});
  });
  showcaseDialog.addEventListener('close',queue);
  reduced.addEventListener?.('change',configureMotion);
  finePointer.addEventListener?.('change',()=>{if(!finePointer.matches){resetCard(activeCard);activeCard=null;pointer=null;heroPointer=null;resetHero();}});
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});try{configureMotion();}catch{root.classList.remove('motion');reveals.forEach(n=>n.classList.add('visible'));}
})();
