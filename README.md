Конспект с Expo
Структура и организация процессов
Этапы жизненного цикла: Вся документация разделена по шагам работы над приложением. Раздел Develop содержит инструменты для написания кода и навигации, Review отвечает за совместное тестирование, Deploy описывает публикацию в магазины, а Monitor отслеживает работу сервисов в продакшене.

Формат для ИИ-агентов: Текст страниц адаптирован для чтения языковыми моделями (LLM). Если добавить расширение .md к любому URL-адресу документации, она откроется в виде чистого Markdown-файла.

Возможности платформы и SDK
Универсальный код: Разработчик пишет один проект на JavaScript/TypeScript, который работает на Android, iOS и в веб-браузерах.

Файловый роутинг: Модуль Expo Router строит навигацию между экранами приложения автоматически на основе структуры папок и файлов проекта.

Компоненты SDK: Платформа предоставляет встроенные модули для доступа к функциям устройств. В качестве примеров в документации выделены модули Image (изображения), Camera (камера) и Notifications (уведомления).

Тестирование без установки: Инструмент Expo Snack позволяет запускать и проверять код приложения прямо в браузере без настройки локального окружения.

Интеграция с искусственным интеллектом (AI)
Инструменты для агентов: В документацию добавлен отдельный блок по работе с ИИ. Он содержит руководства по Expo Skills, MCP Server, готовые наборы инструментов (Agent toolkits) и разделы для интеграции с LLM.

Примеры реализации: На сайте представлены готовые проекты для изучения, среди которых есть пример интеграции API Routes + OpenAI.

Консольные команды и автоматизация (CLI)
npx create-expo-app@latest — Команда для создания и инициализации нового чистого проекта.

npx testflight — Эксклюзивная команда для iOS, которая загружает готовую сборку приложения на платформу TestFlight.

npx eas-cli deploy — Инструмент для развертывания и публикации веб-версии вашего приложения.

Сервис EAS Workflows: Используется для настройки автоматического CI/CD цикла, позволяя собирать и выпускать релизы напрямую через GitHub.

Конспект Expo Get Started
1. Create a project
Expo — это фреймворк для React Native: он упрощает разработку приложений под Android и iOS, предоставляя файловый роутинг, библиотеку нативных модулей и сервисы Expo на каждом этапе работы над проектом. Платформа открыта, исходники и сообщество — на GitHub и в Discord.

Требования: Node.js версии LTS. Поддерживаются macOS, Windows (PowerShell или WSL 2) и Linux.

Создание проекта:

```bash
npx create-expo-app@latest --template default@sdk-58 
```
Важно про версии: в переходный период команда без флага --template создаёт проект на SDK 57. Если вы тестируете приложение через Expo Go на физическом устройстве — используйте SDK 57 (команда без флага). Для остальных случаев указывайте шаблон SDK 58 явно.

Старт с готового примера: вместо пустого проекта можно взять демонстрационное приложение (Expo Router, виджеты, камера и другое):

```bash
npx create-expo-app@latest --example              # интерактивный выбор из списка
npx create-expo-app@latest --example with-widgets # запуск примера по имени
```
Интеграция ИИ-агентов: новый проект содержит файл AGENTS.md с контекстом для агентов. Для Claude Code и Codex есть официальный плагин Expo — он одной командой устанавливает Expo Skills и подключает MCP-сервер:

```bash
claude plugin install expo@claude-plugins-official
```
2. Set up your environment
Настройка окружения сводится к двум выборам.

Где запускать приложение:

Вариант	Описание
Физическое устройство	Рекомендуемый способ: вы видите ровно то, что увидит пользователь
Android Emulator / iOS Simulator	Быстрее для итераций; iOS Simulator доступен только на macOS
Как запускать:

Вариант	Для чего подходит	Ограничения
Expo Go	«Песочница» для быстрого знакомства с Expo	Ограничен по возможностям, не подходит для продакшена
Development build	Своя сборка приложения с дев-инструментами Expo	Поддерживает кастомные нативные модули, вариант для реальных проектов
Для старта с Android достаточно установить Expo Go из Google Play.

3. Start developing
Шаг 1 — запуск дев-сервера:

```bash
npx expo start
```
Шаг 2 — открыть приложение: отсканируйте QR-код из терминала через Expo Go на телефоне либо нажмите A (Android Emulator) или I (iOS Simulator) прямо в терминале.

Нюанс для iOS: Expo Go на физическом iPhone откроет проект, только если Expo CLI и Expo Go залогинены в один и тот же аккаунт Expo (npx expo login на компьютере).

Шаг 3 — первое изменение: откройте файл src/app/index.tsx, поменяйте текст (например, «Welcome to Expo» на «Hello World!») и сохраните. Благодаря Fast Refresh приложение перезагрузится автоматически при каждом изменении файлов.

Типичные проблемы запуска:

компьютер и телефон должны быть в одной Wi-Fi-сети;
если сеть общественная и соединение не проходит — запустите сервер с флагом --tunnel (npx expo start --tunnel). Перезагрузки при этом заметно медленнее, поэтому tunnel — запасной вариант.
Структура дефолтного проекта: src/app — навигация на основе файлов, src/components — компоненты, src/constants и src/hooks — константы и хуки, assets — статика, app.json — манифест, package.json — зависимости. Из коробки шаблон даёт файловый роутинг, поддержку Android/iOS/web, светлую и тёмную темы, анимации и две вкладки.

4. Next steps
Сброс проекта — убрать демо-код и начать с чистого листа:

```bash
npm run reset-project
```
Команда спросит, перенести существующие каталоги src и scripts в папку example или удалить их, после чего создаст новый src/app с минимальными index.tsx и _layout.tsx.

Дальнейший путь по документации: раздел Develop (UI, тесты, нативные модули) → Review (совместное тестирование) → Deploy (сборка и публикация в сторах). Для пошагового прохождения с нуля существует отдельный туториал — он разобран во второй части конспекта ниже.

5. Tools for development
Expo CLI — устанавливается автоматически вместе с пакетом expo. Развёртывание, компиляция и запуск приложения:

Команда	Назначение
```bash
npx expo start	Запуск дев-сервера
npx expo prebuild	Генерация нативных каталогов android/ios
npx expo run:android / run:ios	Локальная компиляция нативного приложения
npx expo install	Установка библиотек с учётом совместимости версий (с флагом --fix — обновление)
npx expo lint	Настройка и запуск ESLint
```
EAS CLI — устанавливается глобально (npm install --global eas-cli). Нужен для входа в аккаунт Expo и работы с сервисами: облачная сборка (EAS Build), публикация в сторах (EAS Submit), OTA-обновления, управление креденшелами.

Expo Doctor (npx expo-doctor) — диагностика проекта: проверяет конфиги app.json и package.json, совместимость зависимостей, синхронизацию нативных каталогов и выводит описание проблем с советами по исправлению.

Orbit — десктоп-приложение (macOS/Windows/Linux) для установки и запуска сборок и OTA-обновлений на устройствах и эмуляторах, а также локальных файлов .apk и .app.

Expo Tools для VS Code — расширение с автодополнением для app.json, eas.json и конфигов модулей, со встроенным дебаггером (брейкпоинты, инспекция переменных).

Snack — среда разработки в браузере: правите код и сразу видите результат на выбранной платформе, ничего не устанавливая.

React Native directory — поисковая база библиотек: если нужной библиотеки нет в Expo SDK, совместимую можно найти там.

6. Navigation
Ядро React Native не включает навигацию — выбор делается между двумя библиотеками: React Navigation (компонентный подход, навигаторы описываются в коде) и Expo Router (рекомендуется для Expo-проектов, входит в дефолтный шаблон).

Expo Router — файловый роутинг. Файл внутри каталога src/app автоматически становится маршрутом, а URL совпадает с путём файла. Ключевые правила:

Все экраны — файлы в src/app с default export (кроме специальных _layout-файлов).
У каждого экрана есть URL: на вебе это адресная строка, на мобильных платформах — deep link (универсальное линкование работает «из коробки»).
Первый index.tsx — стартовый экран приложения.
Корневой _layout.tsx заменяет классический App.jsx: здесь инициализируются шрифты, провайдеры тем, splash-экран.
Группы маршрутов — каталоги в круглых скобках, например (tabs): они организуют навигацию, но не добавляют сегмент в URL.
Не-навигационные компоненты хранятся вне src/app (обычно в src/components).
Плюсы Expo Router: нативная навигация поверх React Native Screens, автоматические deep links, offline-first с автообновлениями, lazy-загрузка маршрутов, статический рендеринг для веба и типизированные роуты.

Навигация в коде: по умолчанию используется стековый навигатор. Хук useRouter() даёт методы router.navigate(), router.push(), router.back() и router.replace(), а декларативный компонент <Link href="/about"> работает как ссылку (для не-текстовых детей — проп asChild). Параметры маршрута читаются через useLocalSearchParams. Макеты экранов задаются компонентами Stack, Tabs (в новых версиях — NativeTabs с нативным таб-баром) и Drawer.

Конспект Expo tutorial
1. Инициализация и настройка окружения (Introduction & Create your first app)
Шаг 1. Создание проекта и развертывание Expo SDK

Для развертывания базового шаблона на TypeScript и установки всех необходимых нативных модулей выполните в терминале следующие команды:

```bash
npx create-expo-app@latest StickerSmash --template blank-typescript
cd StickerSmash
```
Установка зависимостей Expo SDK для работы с медиа, жестами и графикой:

```bash
npx expo install expo-image-picker react-native-gesture-handler react-native-reanimated react-native-view-shot expo-media-library expo-status-bar
```
Шаг 2. Запуск локального сервера

```bash
npx expo start
```

Перенесите разработку на физическое устройство: отсканируйте появившийся QR-код через мобильное приложение Expo Go.

2. Архитектура файловой навигации (Add navigation)
Вся маршрутизация приложения строится на структуре каталогов внутри папки src/app/.

Корневой файл компоновки (src/app/_layout.tsx)

Инициализирует контекст обработки жестов, настраивает глобальный статус-бар (Configure status bar) и стек экранов.

``` tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// ... остальной код ...
```
export default function RootLayout() {
  return (
    <GestureHandlerRootView>
      {/* ... */}
    </GestureHandlerRootView>
  );
}
```

Компоновка нижнего меню (src/app/(tabs)/_layout.tsx)

Управляет переключением между вкладками при помощи встроенного компонента Tabs.

``` tsx
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

// ... остальной код ...

export default function TabLayout() {
  return (
    <Tabs>
      {/* ... */}
    </Tabs>
  );
}
```

3. Кастомные компоненты интерфейса (Create a modal)
Универсальный компонент кнопки (src/components/Button.tsx)

Параметр (Prop)	Тип данных	Описание и поведение
``` bash
label	string	Текст, отображаемый внутри кнопки
theme	'primary' | undefined	Если выбран primary — кнопка становится белой с желтой рамкой
onPress	() => void	Функция-обработчик, срабатывающая при тапе по кнопке
tsx
import { StyleSheet, View, Pressable, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

// ... остальной код ...

const styles = StyleSheet.create({
  buttonIcon: { paddingRight: 8 },
  buttonLabel: { color: '#fff', fontSize: 16 },
});
```

Модальное окно выбора стикеров (src/components/EmojiPicker.tsx)

```tsx
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// ... остальной код ...

const styles = StyleSheet.create({
  titleContainer: { height: '16%', backgroundColor: '#464c55', borderTopLeftRadius: 18, borderTopRightRadius: 18, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: '#fff', fontSize: 16 },
});
```

4. Интеграция жестов и анимации (Add gestures)
Поддерживаемые типы жестов в EmojiSticker.tsx

Жест	API	Поведение
Двойной тап	Gesture.Tap().numberOfTaps(2)	Увеличивает размер стикера в 2 раза или возвращает к исходному
Перетаскивание (Pan)	Gesture.Pan()	Свободно перемещает стикер по координатной сетке X и Y
```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

// ... остальной код ...

// внутри компонента:
<GestureDetector gesture={composedGesture}>
  {/* ... */}
</GestureDetector>
```

5. Сборка экрана, галерея и скриншоты (Build a screen, Use an image picker, Take a screenshot & Handle platform differences)
Файл src/app/(tabs)/index.tsx связывает интерфейс, логику expo-image-picker и сохранение готового коллажа через react-native-view-shot. С помощью свойства Platform.OS распределяется логика работы приложения в зависимости от платформы запуска:

Платформа	Поведение
iOS / Android	Запрашивается доступ, делается снимок экрана через captureRef и файл записывается в нативную галерею устройства
Web (Браузер)	Выводится предупреждение (нативный доступ к галереям мобильных ОС из браузера закрыт из соображений безопасности)
```tsx
import { useState, useRef } from 'react';
import { View, StyleSheet, Platform, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// ... остальной код ...

const styles = StyleSheet.create({
  footerContainer: { flex: 1 / 3, alignItems: 'center' },
  optionsContainer: { flex: 1 / 3, justifyContent: 'center', alignItems: 'center' },
});
```

6. Системный манифест приложения (Configure status bar, splash screen and app icon)
Глобальный файл app.json содержит метаданные проекта.

```json
{
  "expo": {
    "name": "StickerSmash",
    "slug": "StickerSmash",
    "splash": {
      "resizeMode": "contain",
      "backgroundColor": "#25292e"
    },
    "ios": { "supportsTablet": true },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/adaptive-icon.png",
        "backgroundColor": "#25292e"
      }
    },
    "web": { "favicon": "./assets/images/favicon.png" }
  }
}
```

7. Дополнительные ресурсы (Learning resources)
Для углубления в экосистему Expo изучите следующие направления:

EAS Build — инструмент облачной компиляции нативных установочных пакетов под iOS (.ipa) и Android (.apk).

Разделение платформенного кода — углубленная работа с расширениями файлов для гибкой кастомизации под веб-интерфейсы (.web.tsx).


Конспект Expo tutorial
Источник: . Цель — освоить базу Expo SDK на примере приложения StickerSmash: сборка из одного кодовой базы для Android, iOS и веба. Туториал рассчитан примерно на два часа и разбит на главы.

Что изучаем по главам: создание проекта на TypeScript, двухэкранная навигация с табами через Expo Router, верстка экрана на flexbox, выбор изображения через системный UI, модальное окно выбора стикера, жесты, снятие скриншота сторонней библиотекой, обработка различий платформ и настройка иконки, статус-бара и splash-экрана.

1. Подготовка (Introduction)
Что строим: приложение StickerSmash — пользователь выбирает фото, накладывает на него стикер (перетаскивает, увеличивает двойным тапом) и сохраняет результат. Полный код примера — .

Предварительные требования:

Требование	Примечание
Node.js (LTS)	на компьютере разработчика
Expo Go на физическом устройстве	Android или iOS
VS Code или любой редактор	—
macOS, Linux или Windows (PowerShell/WSL2)	терминал
Туториал предполагает знание TypeScript и React.

2. Создание первого приложения (Create your first app)
Шаг 1. Инициализация проекта

```bash
npx create-expo-app@latest StickerSmash
cd StickerSmash
```
При создании выбираем шаблон SDK 54 (туториал рассчитан на него). Дефолтный шаблон даёт: установленный пакет expo и Expo CLI, таб-навигатор Expo Router, мультиплатформенность (Android, iOS, веб) из коробки и TypeScript по умолчанию.

Шаг 2. Загрузка ассетов. Скачиваем архив с изображениями для приложения и заменяем ими содержимое assets/images.

Шаг 3. Сброс шаблонного кода

```bash
npm run reset-project
```
Скрипт убирает бойлерплейт: старые файлы переносятся в каталог app-example (его можно удалить), а в app остаются только index.tsx и _layout.tsx.

Шаг 4. Запуск дев-сервера

```bash
npx expo start
```
Терминал показывает QR-код: на Android сканируем через Expo Go, на iOS — камерой. Для веба нажимаем W в терминале.

Шаг 5. Правка первого экрана (app/index.tsx): меняем фон и текст, знакомимся со стилями через StyleSheet — объекты JavaScript вместо CSS:

```tsx
import { Text, View, StyleSheet } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: '#fff' },
});
```
После сохранения изменения автоматически применяются в запущенных приложениях.

3. Добавление навигации (Add navigation)
База Expo Router — файловый роутинг:

Конвенция	Описание
каталог app	только роуты и их layout-файлы; каждый файл — экран в нативном приложении и страница на вебе
app/_layout.tsx	корневой layout: общие UI-элементы (шапки, таб-бары) для всех роутов
index.tsx	имя без сегмента пути — соответствует родительскому каталогу (/)
роут-файл	экспортирует React-компонент по умолчанию (.js/.jsx/.ts/.tsx)
единая структура	Android, iOS и веб используют одну навигацию
Новый экран — app/about.tsx:

```tsx
import { Text, View, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>About screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: { color: '#fff' },
});
```
Стек-навигатор в app/_layout.tsx. Stack — основа навигации между экранами: на Android новый экран анимируется поверх текущего, на iOS — справа:

```tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />
    </Stack>
  );
}
```
Переход между экранами — компонент Link с пропом href (в app/(tabs)/index.tsx):

```tsx
import { Text, View, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
      <Link href="/about" style={styles.button}>
        Go to About screen
      </Link>
    </View>
  );
}
```
Fallback-экран 404 — app/+not-found.tsx: показывает свой экран вместо падения приложения (на вебе — вместо ошибки 404) и содержит ссылку назад на /.

Таб-навигатор. Создаём каталог app/(tabs) — скобки означают группу роутов без сегмента в URL. Переносим index.tsx и about.tsx внутрь и настраиваем app/(tabs)/_layout.tsx: иконки из набора Ionicons, активный цвет #ffd33d, тёмный фон шапки и таб-бара:

```tsx
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#25292e' },
        headerShadowVisible: false,
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#ffd33d',
        tabBarStyle: { backgroundColor: '#25292e' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'home-sharp' : 'home-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'About',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? 'information-circle' : 'information-circle-outline'}
              color={color}
              size={24}
            />
          ),
        }}
      />
    </Tabs>
  );
}
```
4. Построение экрана (Build a screen)
Разбор макета: крупное изображение по центру и две кнопки в нижней трети. Кнопка «Choose a photo» — с жёлтой рамкой, иконкой и текстом в ряд.

Компонент Image из библиотеки expo-image (уже в шаблоне) — кроссплатформенная загрузка изображений: источник может быть статическим ассетом или URI из сети.

Выносим логику показа картинки в отдельный компонент components/ImageViewer.tsx — все файлы внутри app считаются роутами, поэтому кастомные компоненты живут вне этого каталога. Символ @ в импорте — алиас пути, который Expo CLI прописывает в tsconfig.json автоматически:

```tsx
import { ImageSourcePropType, StyleSheet } from 'react-native';
import { Image } from 'expo-image';

type Props = {
  imgSource: ImageSourcePropType;
};

export default function ImageViewer({ imgSource }: Props) {
  return <Image source={imgSource} style={styles.image} />;
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
});
```
Кнопка на Pressable. Для обработки касаний React Native рекомендует Pressable: он умеет одиночные тапы, долгие нажатия и отдельные события нажатия/отпускания. Создаём переиспользуемый components/Button.tsx с пропами label, theme и onPress. Тема primary стилизуется инлайн-стилями (белый фон с жёлтой рамкой) — инлайн-стили перекрывают значения из StyleSheet.create() для конкретного случая:

```tsx
import { StyleSheet, View, Pressable, Text } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

type Props = {
  label: string;
  theme?: 'primary';
  onPress?: () => void;
};

export default function Button({ label, theme, onPress }: Props) {
  if (theme === 'primary') {
    return (
      <View
        style={[
          styles.buttonContainer,
          { borderWidth: 4, borderColor: '#ffd33d', borderRadius: 18 },
        ]}>
        <Pressable
          style={[styles.button, { backgroundColor: '#fff' }]}
          onPress={onPress}>
          <FontAwesome
            name="picture-o"
            size={18}
            color="#25292e"
            style={styles.buttonIcon}
          />
          <Text style={[styles.buttonLabel, { color: '#25292e' }]}>{label}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View
      style={[styles.buttonContainer, { borderWidth: 4, borderColor: '#ffd33d', borderRadius: 18 }]}>
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonLabel}>{label}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    width: 320,
    height: 68,
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
  button: {
    borderRadius: 10,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonIcon: { paddingRight: 8 },
  buttonLabel: { color: '#fff', fontSize: 16 },
});
```
5. Выбор изображения (Use an image picker)
Выбрать фото из галереи ядрами React Native нельзя — нужен модуль из SDK: expo-image-picker, дающий доступ к системному UI для выбора изображений и видео.

Установка (сервер останавливаем Ctrl + C, после установки запускаем снова):

```bash
npx expo install expo-image-picker
```
Запуск системной галереи — метод launchImageLibraryAsync() с опциями (mediaTypes, allowsEditing — кадрирование на Android и iOS, quality):

```tsx
import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import Button from '@/components/Button';
import ImageViewer from '@/components/ImageViewer';

const PlaceholderImage = require('@/assets/images/background-image.png');

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
    } else {
      alert('You did not select any image.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
      </View>
      <View style={styles.footerContainer}>
        <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
        <Button label="Use this photo" />
      </View>
    </View>
  );
}
```
Метод возвращает объект-результат с массивом assets (URI, размеры, MIME-тип, имя файла) и флагом canceled. Пример результата на Android: uri: "file:///data/user/0/host.exp.exponent/cache/.../ImagePicker/....jpeg", mimeType: "image/jpeg", размеры в пикселях.

Показ выбранного фото — обновляем ImageViewer: если selectedImage есть, берём { uri: selectedImage }, иначе остаётся плейсхолдер (выбранная картинка — сетевой URI, а не локальный ассет):

```tsx
type Props = {
  imgSource: ImageSourcePropType;
  selectedImage?: string;
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  const imageSource = selectedImage ? { uri: selectedImage } : imgSource;

  return <Image source={imageSource} style={styles.image} />;
}
```
6. Модальное окно (Create a modal)
Компонент Modal из React Native показывает контент поверх остального приложения.

Кнопки-опции. Добавляем булев state showAppOptions: после выбора фото вместо кнопок «Choose a photo» / «Use this photo» показываем три кнопки в ряд — Reset, круглый плюс (открывает модал) и Save:

```tsx
const [showAppOptions, setShowAppOptions] = useState(false);

// после выбора фото:
if (!result.canceled) {
  setSelectedImage(result.assets[0].uri);
  setShowAppOptions(true);
}
```
Новые компоненты в components/:

CircleButton.tsx — круглая кнопка с иконкой add из набора MaterialIcons (рамка #ffd33d);
IconButton.tsx — кнопка с иконкой и подписью, пропы icon, label, onPress.
Функции-заглушки в экране: onReset() скрывает опции, onAddSticker() и onSaveImageAsync() реализуем позже.

Эмодзи-пикер — components/EmojiPicker.tsx. Ключевые пропы Modal: visible (открыт или закрыт), transparent (фон под окном), animationType="slide" (вход снизу). Кнопка закрытия вызывает проп onClose:

```tsx
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import { PropsWithChildren } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
}>;

export default function EmojiPicker({ isVisible, children, onClose }: Props) {
  return (
    <Modal animationType="slide" transparent={true} visible={isVisible}>
      <View style={styles.modalContent}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Choose a sticker</Text>
          <Pressable onPress={onClose}>
            <MaterialIcons name="close" color="#fff" size={22} />
          </Pressable>
        </View>
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContent: {
    height: '25%',
    width: '100%',
    backgroundColor: '#25292e',
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    position: 'absolute',
    bottom: 0,
  },
  titleContainer: {
    height: '16%',
    backgroundColor: '#464C55',
    borderTopRightRadius: 10,
    borderTopLeftRadius: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { color: '#fff', fontSize: 16 },
});
```
Список эмодзи — components/EmojiList.tsx на компоненте FlatList (проп horizontal — горизонтальная прокрутка):

```tsx
import { useState } from 'react';
import { ImageSourcePropType, StyleSheet, FlatList, Platform, Pressable } from 'react-native';
import { Image } from 'expo-image';

type Props = {
  onSelect: (image: ImageSourcePropType) => void;
  onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  const [emoji] = useState([
    require('../assets/images/emoji1.png'),
    require('../assets/images/emoji2.png'),
    require('../assets/images/emoji3.png'),
    require('../assets/images/emoji4.png'),
    require('../assets/images/emoji5.png'),
    require('../assets/images/emoji6.png'),
  ]);

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={Platform.OS === 'web'}
      data={emoji}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item, index }) => (
        <Pressable onPress={() => { onSelect(item); onCloseModal(); }}>
          <Image source={item} style={[styles.image, index === 0 && { marginLeft: 12 }]} />
        </Pressable>
      )}
    />
  );
}
```
Наложение стикера — components/EmojiSticker.tsx принимает imageSize и stickerSource; в экране условие {pickedEmoji && <EmojiSticker ...>} рисует стикер поверх фото.

7. Жесты и анимации (Add gestures)
Библиотека React Native Gesture Handler распознаёт жесты (pan, tap, rotation и другие) через нативную систему касаний; анимации между состояниями — Reanimated.

Обёртка. Для работы жестов корневой View экрана заменяем на GestureHandlerRootView.

Двойной тап — увеличение стикера. В EmojiSticker.tsx:

useSharedValue() — общее значение scaleImage с начальным размером; доступ и запись через свойство .value;
Gesture.Tap().numberOfTaps(2).onStart(...) — удваивает размер или возвращает исходный;
withSpring() — пружинная анимация на реальной физике пружины;
useAnimatedStyle() — обновляет стили при анимации.
```tsx
import { ImageSourcePropType, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = {
  imageSize: number;
  stickerSource: ImageSourcePropType;
};

export default function EmojiSticker({ imageSize, stickerSource }: Props) {
  const scaleImage = useSharedValue(imageSize);

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      if (scaleImage.value !== imageSize * 2) {
        scaleImage.value = scaleImage.value * 2;
      } else {
        scaleImage.value = Math.round(scaleImage.value / 2);
      }
    });

  const imageStyle = useAnimatedStyle(() => {
    return {
      width: withSpring(scaleImage.value),
      height: withSpring(scaleImage.value),
    };
  });

  return (
    <GestureDetector gesture={doubleTap}>
      <Animated.Image
        source={stickerSource}
        resizeMode="contain"
        style={[imageStyle, { width: imageSize, height: imageSize }]}
      />
    </GestureDetector>
  );
}
```
Перетаскивание — Pan. Два новых shared value translateX и translateY (начальная позиция 0). Колбэк onChange() срабатывает во время движения: изменения координат приходят в event.changeX и event.changeY. В transform передаём translateX/translateY — картинка двигается за пальцем:

```tsx
const drag = Gesture.Pan().onChange(event => {
  translateX.value += event.changeX;
  translateY.value += event.changeY;
});

const containerStyle = useAnimatedStyle(() => {
  return {
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  };
});
```
В итоге GestureDetector с pan-жестом оборачивает контейнер со стикером, а внутри него — GestureDetector с doubleTap вокруг самой картинки.

8. Скриншот (Take a screenshot)
Сохраняем коллаж: react-native-view-shot снимает содержимое View как изображение, expo-media-library записывает его в галерею устройства. Библиотеки ищутся в каталоге .

```bash
npx expo install react-native-view-shot expo-media-library
```
Запрос разрешений. Хук useMediaLibraryPermissions() возвращает статус и функцию requestPermission(). При первом запуске, когда доступ ещё не выдан и не отклонён, статус — null; в useEffect просим разрешение, после подтверждения статус становится granted:

```tsx
const [permissionResponse, requestPermission] = ImagePicker.useMediaLibraryPermissions();

useEffect(() => {
  if (!permissionResponse?.granted) {
    requestPermission();
  }
}, []);
```
Ref на снимаемую область. Метод captureRef() принимает ref на View и возвращает промис с URI скриншота. Фото и стикер оборачиваем во View с ref и пропом collapsable={false} — иначе нативная вёрстка может «схлопнуть» контейнер и снять не то, что нужно:

```tsx
const imageRef = useRef<View>(null);

// в JSX:
<View ref={imageRef} collapsable={false}>
  <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
  {pickedEmoji && <EmojiSticker imageSize={250} stickerSource={pickedEmoji} />}
</View>
```
Сохранение. В onSaveImageAsync() снимаем скриншот (опции height, quality) и передаём URI в MediaLibrary.saveToLibraryAsync(localUri):

```tsx
const onSaveImageAsync = async () => {
  try {
    const localUri = await captureRef(imageRef, {
      height: 440,
      quality: 1,
    });

    await MediaLibrary.saveToLibraryAsync(localUri);
    if (localUri) {
      alert('Saved!');
    }
  } catch (e) {
    console.log(e);
  }
};
```
9. Различия платформ (Handle platform differences)
react-native-view-shot работает только на Android и iOS — в браузере нет доступа к нативной галерее (ограничения безопасности). Для веба ставим библиотеку dom-to-image, которая превращает любой DOM-узел в PNG/JPEG/SVG:

```bash
npm install dom-to-image
```
Ветвление по Platform.OS. Если платформа не web — прежняя логика с captureRef; на вебе — domtoimage.toJpeg() для снимка области, после чего программно создаём ссылку <a> с атрибутом download и кликаем по ней — браузер сохраняет файл:

```tsx
const onSaveImageAsync = async () => {
  if (Platform.OS !== 'web') {
    try {
      const localUri = await captureRef(imageRef, {
        height: 440,
        quality: 1,
      });

      await MediaLibrary.saveToLibraryAsync(localUri);
      if (localUri) {
        alert('Saved!');
      }
    } catch (e) {
      console.log(e);
    }
  } else {
    try {
      const dataUrl = await domtoimage.toJpeg(imageRef.current, {
        quality: 0.95,
        width: 320,
        height: 440,
      });

      let link = document.createElement('a');
      link.download = 'sticker-smash.jpeg';
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.log(e);
    }
  }
};
```
Типы для TypeScript: у dom-to-image нет деклараций типов — создаём в корне проекта types.d.ts:

```ts
declare module 'dom-to-image';
```
10. Статус-бар, splash-экран и иконка (Configure status bar, splash screen and app icon)
Статус-бар. Библиотека expo-status-bar предустановлена в каждом проекте. В app/_layout.tsx оборачиваем Stack и StatusBar в React Fragment и задаём стиль:

```tsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />
      </Stack>
    </>
  );
}
```
Иконка приложения. Файл assets/images/icon.png (1024×1024) подключается пропом "icon" в app.json — путь по умолчанию уже прописан правильно. При сборке для сторов EAS автоматически создаёт оптимизированные иконки под каждый тип устройств.

Splash-экран. Показывается до загрузки контента приложения. Настраивается конфиг-плагином expo-splash-screen, который тоже предустановлен — в app.json картинка уже указана:

```json
{
  "plugins": [
    [
      "expo-splash-screen",
      {
        "image": "./assets/images/splash-icon.png",
        "resizeMode": "contain",
        "backgroundColor": "#25292e"
      }
    ]
  ]
}
```
Нюанс: проверить splash-экран в Expo Go нельзя - нужна preview- или production-сборка (гайды по EAS Build: internal distribution, Android и iOS production builds).

11. Дополнительные ресурсы (Learning resources)
Направления для углубления:

React - основа Expo: разделы Quick Start и Hooks в документации React.
React Native - гайд React Native basics; API View, Text, платформенно-специфичный код, вывод списков; Flexbox (Height and Width, Layout with Flexbox).
Жесты и анимации - документация React Native Gesture Handler и React Native Reanimated.
Development tools - справочник инструментов Expo; development builds - полный контроль сборки; Expo Router - продвинутое роутинг-поведение; app config - все свойства app.json.
Распространение и публикация в сторы, а также отладка ошибок рантайма.
Сообщество - Discord Expo.