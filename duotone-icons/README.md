# @nookly/duotone-icons

Soft outlined icons for React and React Native: smooth, rounded shapes drawn as an outline round a lightly tinted
fill. Plain SVG, no dependencies and no stylesheet.

![The same icons in motion, on a light and a dark surface](https://raw.githubusercontent.com/Daanieeel/nookly-icons/main/duotone-icons/assets/motion.gif)

**[Browse all icons at nookly.work →](https://nookly.work/open-source/duotone-icons)**

```bash
npm install @nookly/duotone-icons
```

```tsx
import { HomeIcon, SearchIcon } from "@nookly/duotone-icons";

<HomeIcon />
<SearchIcon size={20} title="Search" />
<HomeIcon color="#3b82f6" />
```

## Props

| Prop    | Default   | What it does                                                          |
| ------- | --------- | --------------------------------------------------------------------- |
| `size`  | `24`      | Width and height.                                                     |
| `color` |           | Any CSS colour. Without it the icon takes the text colour around it.  |
| `tone`  | `"mono"`  | `"brand"` paints the logos in their brand colours, see below.         |
| `theme` | `"light"` | The surface a `brand` icon sits on, `"light"` or `"dark"`.            |
| `title` |           | Names the icon for screen readers. Without it the icon is decoration. |

Every other SVG attribute is passed to the `<svg>`.

### Logos

`WindowsIcon`, `LinuxIcon` and `AppleLogoIcon` are the logos of the three systems an app runs on.
With `tone="brand"` they are painted in the colours of their brand: Windows in its four colours,
Linux in black, white and yellow. Tux is black, which vanishes on a dark surface, so say
`theme="dark"` there and he is charcoal. Apple's mark has no colour of its own, so it stays the
colour of the text. `JsonIcon`, `YamlIcon`, `XmlIcon`, `CsvIcon` and `PatchIcon` are file types: with `tone="brand"` each takes the colour of its type, amber, violet, orange, teal and red (a shade deeper on a light surface). Every other icon ignores `tone`. Linux is drawn solid, with the second tone on its feet, eyes and beak, because a penguin made of outlines is a tangle.

```tsx
<WindowsIcon size={32} tone="brand" />
<LinuxIcon size={32} tone="brand" theme="dark" />
```

## The style

Duotone icons are an outline and a fill, both in the one colour the icon is drawn in, one strong
and one faint. They look quieter than solid icons and fit lists, menus and dense toolbars.

- **Outline.** A rounded line, 2.25 wide on the 24 grid, with round joins. It is drawn at 82% of
  the icon's colour, so it reads without shouting. The softening is one opacity for the whole
  icon, so a stroke is no darker where two cross.
- **Tint.** Every shape is filled with 14% of the icon's colour. The fill is not opaque, so it
  works on any surface, light or dark, and a coloured icon gets a tint of its own colour.
- **Layers.** Where one shape lies in front of another, the one behind stops at the outline of the
  one in front, so lines never cross. Where the parts of one shape overlap, only the outline of the
  whole shape is drawn and the tint is no stronger in the overlap. Where a stack of sheets lies one
  behind the other, each stops at the ones in front.
- **Holes.** A hole in a shape, such as the eye of a tag or the lens of a magnifier, is outlined
  too, and shows what is behind the icon.
- **Marks.** Small details, such as a door, a dot or a play triangle, are solid, in the strong
  tone.
- **Corners.** None are sharp. Every corner of every shape is rounded, the rounder the bigger the
  shape, and the tips of stars and moons keep their points while still being soft.

[`@nookly/pebble-icons`](../pebble-icons) draws the same set as solid shapes.

## React Native

The same icons for React Native, drawn with [`react-native-svg`](https://github.com/software-mansion/react-native-svg)
(15.12 or newer) instead of DOM SVG. The names and the drawings are the same, and so are the props.
No native code of its own: if `react-native-svg` works in your app, so do the icons.

```bash
npm install @nookly/duotone-icons react-native-svg
```

```tsx
import { HomeIcon, SearchIcon } from "@nookly/duotone-icons/native";

<HomeIcon color={colors.text} />
<SearchIcon size={20} color="#3b82f6" title="Search" />
```

`react-native-svg` is an optional peer dependency. The web entry never imports it, and the native
entry never imports `react-dom`, so a web app does not need it. Metro finds `@nookly/duotone-icons/native`
through the package's `exports`, which is on by default from Expo SDK 53 and React Native 0.79;
older setups turn on `resolver.unstable_enablePackageExports`.

What is different on a phone:

- **No `currentColor`.** The icons are drawn in one colour that the web takes from the text around
  them. On a phone there is none, so pass it: `color={colors.text}`. Without `color` the icon is
  black.
- **Motion is a press, and asked for.** There is no hover and no stylesheet on a phone, so
  `motion.css` does not apply; see [Press motion](#press-motion) below.
- Other props of `<Svg>` (`style`, `testID`, accessibility props) are passed through. An icon with
  a `title` is an image for screen readers, and without one it is hidden from them.

## Motion

On the web. On React Native the same motions play when an icon is pressed, see [Press motion](#press-motion).

Every icon has a small cartoon motion of its own for hover: the lid of the trash flies open, the
bell swings, the bars of the chart spring up. Import the stylesheet once and turn it on around
the icons, for a whole app on `<html>`:

```tsx
import "@nookly/duotone-icons/motion.css";

<nav data-duotone-motion="">
  <button>
    <TrashIcon />
  </button>
</nav>;
```

How exaggerated the bounce is comes from one number, `--duotone-spring`: `0` moves stiffly, `1`
is the full cartoon and the default is `0.75`. Set it on `:root`, or on any element for the icons
inside it.

```css
:root {
  --duotone-spring: 0.5;
}
```

An icon moves when the pointer is on it, or on the button, link, menu item, option, tab, tree
item, summary or `data-slot="badge"` around it. Mark any other row or card with
`data-duotone-group`. A button of its own inside a hovered row waits for the pointer itself. Nothing
moves without a pointer that can hover, or for someone who asked their system for less motion.

### Press motion

On React Native an icon plays its motion while it is pressed. The motions are the web's own, from
the same tables, written out as numbers in `src/native/motion/` by `bun run motion`: the same parts
squash, swing and hop, with the same timing and the same spring. It is off until you ask for it:
pass `pressed`, the `pressed` of a `Pressable`.

```tsx
import { Pressable } from "react-native";
import { TrashIcon } from "@nookly/duotone-icons/native";

<Pressable onPress={open}>
  {({ pressed }) => <TrashIcon size={24} pressed={pressed} />}
</Pressable>
```

- **While `true`** the motion plays. A pose that is kept on hover (the lid stays open) is kept
  until `pressed` is `false` again, and eases back.
- **Without `pressed`**, not even `false`, the icon never moves and costs nothing for it: it is
  the same tree as before.
- **Reduced motion.** Nothing moves for someone who asked their phone for less motion
  (`AccessibilityInfo.isReduceMotionEnabled`), as the stylesheet does for `prefers-reduced-motion`.
  `react-native` is imported by the native entry only for this.
- **How it is done.** The parts are moved with `setNativeProps({ matrix })` from a
  `requestAnimationFrame` loop, so a press does not re-render anything. It runs on the JS thread.
  Every icon of a pack shares one file of keyframes, about 45 KB of source and 5 KB gzipped.
- **What stays still.** A motion that only a stylesheet can do has no numbers: the drawn lines
  that grow along their path and the shapes that change their own size (an `rx`, a `height`).
  Those parts of an icon stay still; its other parts move. Some icons have nothing else to move
  and do not move at all.

### A motion for a new icon

`src/motion.css` is written from the tables in `motion/`, never by hand.

1. Name the parts that move on their own in the drawing: `moving("lid", [rect(…)])`. Every
   other part answers to its layer: `back`, `front` (what is cut out of it too), `mark` or
   `over`. A badge and the strike of a crossed out picture move by themselves.
2. Add the drawing to the table of its family in `motion/sets/`. Most of what an icon needs is
   in `motion/shared.ts` (`jelly`, `pop`, `hop`, `draw`, `lunge`, …); write its own keyframes
   with `performer` where the picture calls for it.
3. Run `bun run motion`, then `bun run test`. It writes the stylesheet and the press motion of
   the phone (and `bun run entries` is run for you). The tests fail for a drawing without a motion, a
   part that does not exist and a stylesheet that is out of date.

## Icons

386 icons, from `AlarmClockIcon` to `ZoomOutIcon`, the same as in `@nookly/pebble-icons`. They
are exported from the package, and by family from `@nookly/duotone-icons/icons/<family>`
(`arrows`, `brands`, `calendar`, `core`, `devices`, `documents`, `editor`, `interface`, `symbols`
and `world`), so a bundler that does not shake trees can take only a family.

`ActivityIcon`, `AlarmClockIcon`, `AppleIcon`, `AppleLogoIcon`, `AppWindowIcon`, `ArchiveIcon`,
`ArrowAutofitWidthIcon`, `ArrowBackUpIcon`, `ArrowBarToLeftIcon`, `ArrowBarToRightIcon`,
`ArrowDownIcon`, `ArrowForwardUpIcon`, `ArrowLeftIcon`, `ArrowLineDownIcon`, `ArrowLineLeftIcon`,
`ArrowLineRightIcon`, `ArrowLineUpIcon`, `ArrowRightIcon`, `ArrowsDiffIcon`, `ArrowsExchangeIcon`,
`ArrowsMaximizeIcon`, `ArrowsMinimizeIcon`, `ArrowUpIcon`, `ArrowUpRightIcon`, `AtIcon`,
`AudioIcon`, `BackpackIcon`, `BanIcon`, `BanknoteIcon`, `BeerIcon`, `BellIcon`, `BikeIcon`,
`BinaryTreeIcon`, `BoldIcon`, `BoltIcon`, `BookIcon`, `BookmarkIcon`, `BookmarkPlusIcon`, `BoxIcon`,
`BreadIcon`, `BriefcaseIcon`, `BugIcon`, `BuildingIcon`, `BulbIcon`, `BunIcon`, `CakeIcon`,
`CalendarBlankIcon`, `CalendarCheckIcon`, `CalendarClockIcon`, `CalendarDotIcon`, `CalendarDueIcon`,
`CalendarGridIcon`, `CalendarIcon`, `CalendarMonthIcon`, `CalendarOffIcon`, `CalendarPlusIcon`,
`CalendarStatsIcon`, `CalendarUserIcon`, `CalendarWeekIcon`, `CalendarXIcon`, `CameraIcon`,
`CardsIcon`, `CaretDownIcon`, `CaretRightIcon`, `CategoryIcon`, `ChartIcon`, `ChartPieIcon`,
`CheckCheckIcon`, `CheckIcon`, `CheckSquareIcon`, `ChefHatIcon`, `ChevronDownIcon`,
`ChevronLeftIcon`, `ChevronRightIcon`, `ChevronsDownUpIcon`, `ChevronsUpDownIcon`, `ChevronUpIcon`,
`ChipIcon`, `CIcon`, `CircleAlertIcon`, `CircleCheckIcon`, `CircleDashedIcon`, `CircleDotIcon`,
`CircleHelpIcon`, `CircleInfoIcon`, `CircleOffIcon`, `CircleSegmentsIcon`, `CircleXIcon`,
`ClipboardCheckIcon`, `ClipboardIcon`, `ClipboardListIcon`, `ClockEditIcon`, `ClockIcon`,
`ClockPlusIcon`, `CloseIcon`, `CloudCheckIcon`, `CloudDownloadIcon`, `CloudIcon`, `CloudOffIcon`,
`CloudStormIcon`, `CloudUpIcon`, `CloudXIcon`, `CodeIcon`, `CoffeeIcon`, `ColumnInsertLeftIcon`,
`ColumnInsertRightIcon`, `ColumnRemoveIcon`, `ColumnsIcon`, `CommandIcon`, `ConfettiIcon`,
`CopyIcon`, `CopyPlusIcon`, `CPlusPlusIcon`, `CreditCardIcon`, `CSharpIcon`, `CsvIcon`,
`DashboardIcon`, `DatabaseIcon`, `DatabaseZapIcon`, `DenoIcon`, `DesktopAlertIcon`, `DesktopIcon`,
`DevicesIcon`, `DiceIcon`, `DiscordIcon`, `DockerIcon`, `DotIcon`, `DotNetIcon`, `DotsIcon`,
`DotsVerticalIcon`, `DownloadIcon`, `DrumstickIcon`, `EqualIcon`, `EraserIcon`, `ExternalLinkIcon`,
`EyeIcon`, `EyeOffIcon`, `FeatherIcon`, `FileCodeIcon`, `FileDocxIcon`, `FileDownloadIcon`,
`FileExportIcon`, `FileIcon`, `FileImportIcon`, `FileOffIcon`, `FilePdfIcon`, `FilePlusIcon`,
`FileSearchIcon`, `FileSpreadsheetIcon`, `FileTextIcon`, `FileTimeIcon`, `FileUploadIcon`,
`FileZipIcon`, `FilterIcon`, `FilterOffIcon`, `FingerprintIcon`, `FishIcon`, `FlagCheckeredIcon`,
`FlagIcon`, `FlagOffIcon`, `FlagPennantIcon`, `FlagSwallowtailIcon`, `FlameIcon`, `FlaskIcon`,
`FloppyIcon`, `FlowerIcon`, `FolderIcon`, `FolderOffIcon`, `FolderOpenIcon`, `FolderPlusIcon`,
`FolderSearchIcon`, `FolderShareIcon`, `FootballIcon`, `FriedEggIcon`, `FunctionIcon`, `GearIcon`,
`GitCompareIcon`, `GithubIcon`, `GitIcon`, `GoIcon`, `GraduationCapIcon`, `GridIcon`,
`GridPlusIcon`, `GripHorizontalIcon`, `GripVerticalIcon`, `Heading1Icon`, `Heading2Icon`,
`Heading3Icon`, `Heading4Icon`, `Heading5Icon`, `Heading6Icon`, `HeadingIcon`, `HeartIcon`,
`HierarchyIcon`, `HighlighterIcon`, `HistoryIcon`, `HomeIcon`, `HourglassIcon`, `InboxIcon`,
`ItalicIcon`, `JavaIcon`, `JavaScriptIcon`, `JsonIcon`, `KanbanIcon`, `KeyboardIcon`, `KeyIcon`,
`KotlinIcon`, `KubernetesIcon`, `LaptopIcon`, `LaptopOffIcon`, `LeafIcon`, `LetterCaseIcon`,
`LicenseIcon`, `LineChartIcon`, `LinkIcon`, `LinkPlusIcon`, `LinuxIcon`, `ListChecksIcon`,
`ListDetailsIcon`, `ListEndIcon`, `ListIcon`, `ListNumbersIcon`, `LoaderIcon`, `LockIcon`,
`LockOpenIcon`, `LogoutIcon`, `MailAlertIcon`, `MailIcon`, `MapPinIcon`, `MarkdownIcon`,
`MathFractionIcon`, `MathSymbolsIcon`, `MaximizeIcon`, `MegaphoneIcon`, `MenuIcon`, `MessagesIcon`,
`MinusIcon`, `MobileIcon`, `MoonIcon`, `MovieIcon`, `MusicIcon`, `NodeJsIcon`, `NotebookIcon`,
`NoteIcon`, `NpmIcon`, `NumberIcon`, `OctagonAlertIcon`, `OpenTelemetryIcon`, `PaletteIcon`,
`PaperclipIcon`, `PaperPlaneIcon`, `PapersIcon`, `PatchIcon`, `PauseIcon`, `PawIcon`, `PencilIcon`,
`PencilPlusIcon`, `PencilRulerIcon`, `PepperIcon`, `PercentIcon`, `PhotoIcon`, `PhpIcon`, `PigIcon`,
`PinIcon`, `PinOffIcon`, `PinOutlineIcon`, `PlaneIcon`, `PlantIcon`, `PlayIcon`, `PlugIcon`,
`PlusIcon`, `PotIcon`, `PresentationIcon`, `ProgressIcon`, `PuzzleIcon`, `PythonIcon`, `QueueIcon`,
`QuoteIcon`, `ReactIcon`, `ReceiptIcon`, `RectangleIcon`, `RectangleTallIcon`, `RefreshIcon`,
`RegexIcon`, `RepeatIcon`, `RepeatOffIcon`, `ReplaceIcon`, `RestoreIcon`, `RobotIcon`, `RocketIcon`,
`RouteIcon`, `RowInsertBottomIcon`, `RowInsertTopIcon`, `RowRemoveIcon`, `RowsIcon`, `RubyIcon`,
`RunnerIcon`, `RustIcon`, `SaladIcon`, `SamplingIcon`, `ScaleIcon`, `SchemaIcon`, `ScissorsIcon`,
`ScreenIcon`, `SearchIcon`, `SearchXIcon`, `SeedlingIcon`, `SelectAllIcon`, `SelectorIcon`,
`SeparatorIcon`, `ServerIcon`, `ShareIcon`, `SheetStackIcon`, `ShieldCheckIcon`, `ShieldLockIcon`,
`SidebarLeftCollapseIcon`, `SidebarLeftExpandIcon`, `SidebarLeftIcon`, `SidebarRightCollapseIcon`,
`SidebarRightExpandIcon`, `SidebarRightIcon`, `SlackIcon`, `SlidersIcon`, `SmileIcon`,
`SnowflakeIcon`, `SoupIcon`, `SparklesIcon`, `SpellcheckIcon`, `SquareCheckIcon`, `StackIcon`,
`StarFilledIcon`, `StarIcon`, `StarOffIcon`, `SteakIcon`, `StickyNoteIcon`, `StopIcon`,
`StopwatchIcon`, `StrikethroughIcon`, `SubtaskIcon`, `SumIcon`, `SunIcon`, `SwatchIcon`,
`SwiftIcon`, `TableIcon`, `TableOffIcon`, `TableRowIcon`, `TabletIcon`, `TagIcon`, `TagOffIcon`,
`TargetArrowIcon`, `TargetIcon`, `TelegramIcon`, `TerminalIcon`, `TextIcon`, `TextSizeIcon`,
`TimelineIcon`, `ToggleIcon`, `TopologyIcon`, `TransformIcon`, `TrashIcon`, `TrashXIcon`,
`TrendingDownIcon`, `TrendingUpIcon`, `TrophyIcon`, `TypeScriptIcon`, `UnlinkIcon`, `UnplugIcon`,
`UploadIcon`, `UserCircleIcon`, `UserIcon`, `UserMinusIcon`, `UsersIcon`, `VennIcon`, `WandIcon`,
`WarningIcon`, `WebhookIcon`, `WifiIcon`, `WifiOffIcon`, `WindowsIcon`, `WorldIcon`, `WrenchIcon`,
`WritingIcon`, `XmlIcon`, `YamlIcon`, `ZoomInIcon`, `ZoomOutIcon`.

## Trademarks

The logos in this pack (`AppleLogoIcon`, `BunIcon`, `CIcon`, `CPlusPlusIcon`, `CSharpIcon`,
`DenoIcon`, `DiscordIcon`, `DockerIcon`, `DotNetIcon`, `GithubIcon`, `GitIcon`, `GoIcon`,
`JavaIcon`, `JavaScriptIcon`, `KotlinIcon`, `KubernetesIcon`, `LinuxIcon`, `NodeJsIcon`, `NpmIcon`,
`OpenTelemetryIcon`, `PhpIcon`, `PythonIcon`, `ReactIcon`, `RubyIcon`, `RustIcon`, `SlackIcon`,
`SwiftIcon`, `TelegramIcon`, `TypeScriptIcon` and `WindowsIcon`) are redrawn in this pack's style to
name the product, language or service they stand for. All names and logos are trademarks of their
respective owners. This pack is not affiliated with, endorsed by or sponsored by any of them, and
the MIT license of this repository does not cover their marks: your use of a logo is governed by its
owner's brand guidelines. Some owners restrict modified versions of their logo, so check them before
you ship an icon in a product, and leave out the ones you do not need. Owners who want a logo
changed or removed can open an issue at https://github.com/Daanieeel/nookly-icons/issues and it will
be handled promptly.
