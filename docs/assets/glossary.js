// Match the printed term. Keep the two explanations together for review.
export const glossary = {
  "Section ID": { en: "Hexadecimal tag identifying the type of a RenderWare section in a binary stream." },
  "Код секции": { ru: "Шестнадцатеричное число, по которому движок определяет тип секции RenderWare в файле." },
  "Table": { en: "The logical database table number. For example, fb0x05 corresponds to the NPC file _fb0x05.fbs." },
  "Таблица": { ru: "Обозначение таблицы в базе игры. Например, fb0x05 соответствует файлу персонажей _fb0x05.fbs." },
  "ZanZarah Studio": {
    en: "Editor for authoring and inspecting mod projects. Players can use exported mods without installing the editor.",
    ru: "Редактор для создания и проверки модов. Игрок может установить готовый архив без редактора."
  },
  "Defeated": {
    en: "The NPC lost the duel. Run the player's victory branch.",
    ru: "NPC проиграл дуэль. Выполняется ветвь победы игрока."
  },
  "Victorious": {
    en: "The NPC won the duel. Run the player's defeat branch.",
    ru: "NPC победил в дуэли. Выполняется ветвь поражения игрока."
  },
  "ZanGlobals.zmod": {
    en: "Mod preferences shared by characters in one installation.",
    ru: "Общие настройки модов для всех персонажей этой установки игры."
  },
  UID: {
    en: "Unique key of a database row. A script uses it to find a record such as a dialogue line.",
    ru: "Уникальный ключ записи в таблице. По нему скрипт находит, например, реплику персонажа."
  },
  CardId: {
    en: "A packed value combining a type and a number within that type. Multiple inventory entries can share it.",
    ru: "Число, объединяющее тип и номер феи, предмета или заклинания. У разных экземпляров в инвентаре оно может совпадать."
  },
  modId: {
    en: "Stable name of the mod that owns a change. Changing it can break links to existing saves.",
    ru: "Постоянное имя мода, которому принадлежит изменение. Смена имени может нарушить связь со старыми сохранениями."
  },
  ItemUsed: {
    en: "Foundation event that runs when a player uses an item. Compatible handlers are combined at deployment.",
    ru: "Событие Foundation при использовании предмета. Совместимые обработчики объединяются при развёртывании."
  },
  expected: {
    en: "Original script text the compiler expects in the base campaign, including line endings.",
    ru: "Исходный скрипт базовой кампании, с которым компилятор сверяет запись. Учитываются переводы строк."
  },
  "base campaign": { en: "The original game or a conversion supplying the records that other mods edit." },
  "базовую кампанию": { ru: "Оригинальная игра или крупная модификация, чьи записи служат основой для остальных правок." },
  "base campaign files": { en: "Starting files before additional mod edits are applied." },
  "базовая кампания": { ru: "Набор исходных таблиц и сцен, к которым применяются изменения модов." },
  "Modding Foundation": {
    en: "Shared services for mods, including event composition, settings, UI and save data.",
    ru: "Общие службы для модов. Объединяют события, предоставляют интерфейс, настройки и хранение данных."
  },
  Vortex: {
    en: "Mod manager. Deployment applies the enabled mods and their ordering rules to the game.",
    ru: "Менеджер модов. При развёртывании применяет включённые моды с учётом правил приоритета."
  },
  NPC: {
    en: "A non-player character. Some interactive objects also use NPC records.",
    ru: "Неигровой персонаж. Записи NPC также используются для некоторых интерактивных объектов."
  },
  HP: { en: "Health points. Healing is limited by the fairy’s maximum health.", ru: "Очки здоровья. Лечение ограничено максимальным здоровьем феи." },
  FBS: { en: "Game database table format. Each record has a UID and typed fields.", ru: "Формат таблиц игры. У каждой записи есть UID и набор полей определённых типов." },
  SCN: { en: "Scene file with placements, triggers and environment settings.", ru: "Файл сцены с расположением объектов, триггерами и параметрами окружения." },
  DAT: { en: "Native save file containing scene state, inventory and player progress.", ru: "Файл сохранения игры с состоянием сцен, инвентарём и прогрессом игрока." },
  RGBA: { en: "Red, green, blue and alpha channels. Check the field type for the size of each component.", ru: "Красный, зелёный, синий и альфа-канал. Размер компонента зависит от типа поля." },
  zstring: { en: "A string preceded by a 32-bit length. Account for the length field when reading the next value.", ru: "Строка, перед которой записана длина в 32-битном поле. При переходе к следующему значению учитывайте и само поле длины." },
  uint: { en: "Unsigned integer. The size column gives its width.", ru: "Целое число без знака. Разрядность указана в столбце размера." },
  Vec3f: { en: "Three floating-point coordinates, usually X, Y and Z.", ru: "Три координаты с плавающей точкой, обычно X, Y и Z." },
  Opcode: { en: "The single character the game reads at the start of a script instruction." },
  "Код команды": { ru: "Один символ в начале строки скрипта. По нему игра выбирает действие." },
  "Max args": { en: "Maximum number of arguments after the command. Periods separate the arguments." },
  "Аргументы": { ru: "Максимальное число параметров после имени команды. В скрипте их разделяют точками." },
  Stops: { en: "Stops the current execution pass. Some commands resume later, for example after player input." },
  "Остановка": { ru: "Прерывает текущее выполнение скрипта. Некоторые команды позволяют продолжить его позже, например после ответа игрока." },
  "Trigger 45": { en: "An arena exit. Reaching it starts retreat, separate from winning or losing the duel." },
  "Триггер 45": { ru: "Выход с арены. При входе в него начинается отступление, которое игра обрабатывает отдельно от победы и поражения." }
}
