# @nookly/pebble-icons

Soft solid icons for React: smooth, rounded shapes in one colour, with the layers of an icon
cut apart by a thin gap. Plain SVG, no dependencies and no stylesheet.

![The same icons in motion, on a light and a dark surface](https://raw.githubusercontent.com/Daanieeel/nookly-icons/main/pebble-icons/assets/motion.gif)

**[Browse all icons at nookly.work →](https://nookly.work/open-source/pebble-icons)**

```bash
npm install @nookly/pebble-icons
```

```tsx
import { HomeIcon, SearchIcon } from "@nookly/pebble-icons";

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
colour of the text. Every other icon ignores `tone`.

```tsx
<WindowsIcon size={32} tone="brand" />
<LinuxIcon size={32} tone="brand" theme="dark" />
```

## The style

Pebble icons are solid, smooth and soft, like stones worn by water. They are flat: no gradient,
no shine and no second colour. They are bold enough for small sizes and for navigation that has
to be found at a glance.

- **One colour.** The whole icon is drawn in the one colour it is given, or the text colour
  around it. A neutral icon is simply a grey one.
- **Layers.** An icon is a front shape, sometimes with a second one behind it. A thin gap, 1.3 on
  the 24 grid, is cut into the back shape all round the front one, so the two read as separate
  layers without needing a second colour.
- **Cut through.** Details, such as a pill on a calendar or the lens of a magnifier, are cut
  through the shape rather than painted over it. Gaps and cut-outs show whatever is behind the
  icon, so the same icon works on any surface, light or dark, and in any state, such as a
  highlighted row.
- **Corners.** None are sharp. Every corner of every shape is rounded, the rounder the bigger the
  shape, and the tips of stars and moons keep their points while still being soft.
- **Size.** Drawn on a 24 grid, with the shapes reaching to about 2 from the edge, and made to
  hold at 20 and 24 pixels.

[`@nookly/duotone-icons`](../duotone-icons) draws the same set as an outline with a tinted fill.

## Motion

Every icon has a small cartoon motion of its own for hover: the lid of the trash flies open, the
bell swings, the bars of the chart spring up. Import the stylesheet once and turn it on around
the icons, for a whole app on `<html>`:

```tsx
import "@nookly/pebble-icons/motion.css";

<nav data-pebble-motion="">
  <button>
    <TrashIcon />
  </button>
</nav>;
```

How exaggerated the bounce is comes from one number, `--pebble-spring`: `0` moves stiffly, `1`
is the full cartoon and the default is `0.75`. Set it on `:root`, or on any element for the icons
inside it.

```css
:root {
  --pebble-spring: 0.5;
}
```

An icon moves when the pointer is on it, or on the button, link, menu item, option, tab, tree
item, summary or `data-slot="badge"` around it. Mark any other row or card with
`data-pebble-group`. A button of its own inside a hovered row waits for the pointer itself. Nothing
moves without a pointer that can hover, or for someone who asked their system for less motion.

### A motion for a new icon

`src/motion.css` is written from the tables in `motion/`, never by hand.

1. Name the parts that move on their own in the drawing: `moving("lid", [rect(…)])`. Every
   other part answers to its layer: `back`, `front` (what is cut out of it too), `mark` or
   `over`. A badge and the strike of a crossed out picture move by themselves.
2. Add the drawing to the table of its family in `motion/sets/`. Most of what an icon needs is
   in `motion/shared.ts` (`jelly`, `pop`, `hop`, `draw`, `lunge`, …); write its own keyframes
   with `performer` where the picture calls for it.
3. Run `bun run motion`, then `bun run test`. The tests fail for a drawing without a motion, a
   part that does not exist and a stylesheet that is out of date.

## Icons

312 icons, from `AlarmClockIcon` to `ZoomOutIcon`. They are exported from the package, and
by family from `@nookly/pebble-icons/icons/<family>` (`arrows`, `brands`, `calendar`, `core`,
`devices`, `documents`, `editor`, `interface`, `symbols` and `world`), so a bundler that does not
shake trees can take only a family.

`AlarmClockIcon`, `AppleIcon`, `AppleLogoIcon`, `AppWindowIcon`, `ArchiveIcon`,
`ArrowAutofitWidthIcon`, `ArrowBackUpIcon`, `ArrowBarToLeftIcon`, `ArrowBarToRightIcon`,
`ArrowForwardUpIcon`, `ArrowLeftIcon`, `ArrowLineDownIcon`, `ArrowLineLeftIcon`,
`ArrowLineRightIcon`, `ArrowLineUpIcon`, `ArrowRightIcon`, `ArrowsDiffIcon`, `ArrowsMaximizeIcon`,
`ArrowsMinimizeIcon`, `ArrowUpRightIcon`, `AtIcon`, `BackpackIcon`, `BanIcon`, `BeerIcon`,
`BellIcon`, `BikeIcon`, `BinaryTreeIcon`, `BoldIcon`, `BoltIcon`, `BookIcon`, `BookmarkIcon`,
`BookmarkPlusIcon`, `BoxIcon`, `BreadIcon`, `BriefcaseIcon`, `BulbIcon`, `CakeIcon`,
`CalendarBlankIcon`, `CalendarCheckIcon`, `CalendarClockIcon`, `CalendarDotIcon`, `CalendarDueIcon`,
`CalendarGridIcon`, `CalendarIcon`, `CalendarMonthIcon`, `CalendarOffIcon`, `CalendarPlusIcon`,
`CalendarStatsIcon`, `CalendarUserIcon`, `CalendarWeekIcon`, `CalendarXIcon`, `CameraIcon`,
`CardsIcon`, `CaretDownIcon`, `CaretRightIcon`, `CategoryIcon`, `ChartIcon`, `CheckIcon`,
`CheckSquareIcon`, `ChefHatIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`,
`ChevronUpIcon`, `ChipIcon`, `CircleAlertIcon`, `CircleCheckIcon`, `CircleDashedIcon`,
`CircleDotIcon`, `CircleInfoIcon`, `CircleOffIcon`, `CircleXIcon`, `ClipboardCheckIcon`,
`ClipboardIcon`, `ClipboardListIcon`, `ClockEditIcon`, `ClockIcon`, `ClockPlusIcon`, `CloseIcon`,
`CloudCheckIcon`, `CloudDownloadIcon`, `CloudIcon`, `CloudOffIcon`, `CloudStormIcon`, `CloudUpIcon`,
`CloudXIcon`, `CodeIcon`, `CoffeeIcon`, `ColumnInsertLeftIcon`, `ColumnInsertRightIcon`,
`ColumnRemoveIcon`, `ColumnsIcon`, `CommandIcon`, `ConfettiIcon`, `CopyIcon`, `CopyPlusIcon`,
`DashboardIcon`, `DatabaseIcon`, `DesktopAlertIcon`, `DesktopIcon`, `DevicesIcon`, `DotIcon`,
`DotsIcon`, `DotsVerticalIcon`, `DownloadIcon`, `DrumstickIcon`, `EraserIcon`, `ExternalLinkIcon`,
`EyeIcon`, `EyeOffIcon`, `FeatherIcon`, `FileCodeIcon`, `FileDocxIcon`, `FileDownloadIcon`,
`FileExportIcon`, `FileIcon`, `FileImportIcon`, `FileOffIcon`, `FilePdfIcon`, `FilePlusIcon`,
`FileSearchIcon`, `FileSpreadsheetIcon`, `FileTextIcon`, `FileTimeIcon`, `FileUploadIcon`,
`FileZipIcon`, `FilterIcon`, `FilterOffIcon`, `FingerprintIcon`, `FishIcon`, `FlagIcon`,
`FlameIcon`, `FloppyIcon`, `FlowerIcon`, `FolderIcon`, `FolderOpenIcon`, `FolderPlusIcon`,
`FolderSearchIcon`, `FolderShareIcon`, `FootballIcon`, `FriedEggIcon`, `FunctionIcon`, `GearIcon`,
`GitCompareIcon`, `GraduationCapIcon`, `GridIcon`, `GridPlusIcon`, `GripHorizontalIcon`,
`GripVerticalIcon`, `Heading1Icon`, `Heading2Icon`, `Heading3Icon`, `Heading4Icon`, `Heading5Icon`,
`Heading6Icon`, `HeadingIcon`, `HeartIcon`, `HierarchyIcon`, `HighlighterIcon`, `HistoryIcon`,
`HomeIcon`, `HourglassIcon`, `InboxIcon`, `ItalicIcon`, `KanbanIcon`, `KeyboardIcon`, `KeyIcon`,
`LaptopIcon`, `LaptopOffIcon`, `LeafIcon`, `LetterCaseIcon`, `LineChartIcon`, `LinkIcon`,
`LinkPlusIcon`, `LinuxIcon`, `ListChecksIcon`, `ListDetailsIcon`, `ListIcon`, `ListNumbersIcon`,
`LoaderIcon`, `LockIcon`, `LockOpenIcon`, `LogoutIcon`, `MailAlertIcon`, `MailIcon`, `MapPinIcon`,
`MarkdownIcon`, `MathFractionIcon`, `MathSymbolsIcon`, `MaximizeIcon`, `MegaphoneIcon`, `MenuIcon`,
`MessagesIcon`, `MinusIcon`, `MobileIcon`, `MoonIcon`, `MovieIcon`, `MusicIcon`, `NotebookIcon`,
`NoteIcon`, `NumberIcon`, `OctagonAlertIcon`, `PaletteIcon`, `PaperclipIcon`, `PaperPlaneIcon`,
`PapersIcon`, `PauseIcon`, `PawIcon`, `PencilIcon`, `PencilPlusIcon`, `PencilRulerIcon`,
`PepperIcon`, `PhotoIcon`, `PigIcon`, `PinIcon`, `PinOffIcon`, `PinOutlineIcon`, `PlaneIcon`,
`PlantIcon`, `PlayIcon`, `PlugIcon`, `PlusIcon`, `PotIcon`, `PresentationIcon`, `ProgressIcon`,
`PuzzleIcon`, `QuoteIcon`, `RectangleIcon`, `RectangleTallIcon`, `RefreshIcon`, `RegexIcon`,
`RepeatIcon`, `RepeatOffIcon`, `ReplaceIcon`, `RestoreIcon`, `RobotIcon`, `RocketIcon`, `RouteIcon`,
`RowInsertBottomIcon`, `RowInsertTopIcon`, `RowRemoveIcon`, `RowsIcon`, `SaladIcon`, `ScaleIcon`,
`SchemaIcon`, `ScissorsIcon`, `ScreenIcon`, `SearchIcon`, `SeedlingIcon`, `SelectAllIcon`,
`SelectorIcon`, `SeparatorIcon`, `ServerIcon`, `ShareIcon`, `SheetStackIcon`, `ShieldCheckIcon`,
`ShieldLockIcon`, `SidebarLeftCollapseIcon`, `SidebarLeftExpandIcon`, `SidebarLeftIcon`,
`SidebarRightCollapseIcon`, `SidebarRightExpandIcon`, `SidebarRightIcon`, `SlidersIcon`,
`SmileIcon`, `SnowflakeIcon`, `SoupIcon`, `SparklesIcon`, `SpellcheckIcon`, `SquareCheckIcon`,
`StackIcon`, `StarFilledIcon`, `StarIcon`, `StarOffIcon`, `SteakIcon`, `StickyNoteIcon`,
`StrikethroughIcon`, `SubtaskIcon`, `SumIcon`, `SunIcon`, `SwatchIcon`, `TableIcon`, `TableOffIcon`,
`TableRowIcon`, `TabletIcon`, `TagIcon`, `TagOffIcon`, `TargetArrowIcon`, `TargetIcon`,
`TerminalIcon`, `TextSizeIcon`, `TimelineIcon`, `TopologyIcon`, `TransformIcon`, `TrashIcon`,
`TrashXIcon`, `TrophyIcon`, `UnlinkIcon`, `UploadIcon`, `UserCircleIcon`, `UserIcon`,
`UserMinusIcon`, `UsersIcon`, `WandIcon`, `WarningIcon`, `WifiIcon`, `WifiOffIcon`, `WindowsIcon`,
`WorldIcon`, `WritingIcon`, `ZoomInIcon`, `ZoomOutIcon`
