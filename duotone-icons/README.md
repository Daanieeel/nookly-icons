# @nookly/duotone-icons

Soft outlined icons for React: smooth, rounded shapes drawn as an outline round a lightly tinted
fill. Plain SVG, no dependencies and no stylesheet.

![Duotone icons, a selection on a light and a dark surface](https://raw.githubusercontent.com/Daanieeel/nookly-icons/main/duotone-icons/assets/preview.png)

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

| Prop    | Default | What it does                                                          |
| ------- | ------- | --------------------------------------------------------------------- |
| `size`  | `24`    | Width and height.                                                     |
| `color` |         | Any CSS colour. Without it the icon takes the text colour around it.  |
| `title` |         | Names the icon for screen readers. Without it the icon is decoration. |

Every other SVG attribute is passed to the `<svg>`.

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

## Icons

309 icons, from `AlarmClockIcon` to `ZoomOutIcon`, the same as in `@nookly/pebble-icons`. They
are exported from the package, and by family from `@nookly/duotone-icons/icons/<family>`
(`arrows`, `calendar`, `core`, `devices`, `documents`, `editor`, `interface`, `symbols` and
`world`), so a bundler that does not shake trees can take only a family.

`AlarmClockIcon`, `AppleIcon`, `AppWindowIcon`, `ArchiveIcon`, `ArrowAutofitWidthIcon`,
`ArrowBackUpIcon`, `ArrowBarToLeftIcon`, `ArrowBarToRightIcon`, `ArrowForwardUpIcon`,
`ArrowLeftIcon`, `ArrowLineDownIcon`, `ArrowLineLeftIcon`, `ArrowLineRightIcon`,
`ArrowLineUpIcon`, `ArrowRightIcon`, `ArrowsDiffIcon`, `ArrowsMaximizeIcon`, `ArrowsMinimizeIcon`,
`ArrowUpRightIcon`, `AtIcon`, `BackpackIcon`, `BanIcon`, `BeerIcon`, `BellIcon`, `BikeIcon`,
`BinaryTreeIcon`, `BoldIcon`, `BoltIcon`, `BookIcon`, `BookmarkIcon`, `BookmarkPlusIcon`,
`BoxIcon`, `BreadIcon`, `BriefcaseIcon`, `BulbIcon`, `CakeIcon`, `CalendarBlankIcon`,
`CalendarCheckIcon`, `CalendarClockIcon`, `CalendarDotIcon`, `CalendarDueIcon`,
`CalendarGridIcon`, `CalendarIcon`, `CalendarMonthIcon`, `CalendarOffIcon`, `CalendarPlusIcon`,
`CalendarStatsIcon`, `CalendarUserIcon`, `CalendarWeekIcon`, `CalendarXIcon`, `CameraIcon`,
`CardsIcon`, `CaretDownIcon`, `CaretRightIcon`, `CategoryIcon`, `ChartIcon`, `CheckIcon`,
`CheckSquareIcon`, `ChefHatIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`,
`ChevronUpIcon`, `ChipIcon`, `CircleAlertIcon`, `CircleCheckIcon`, `CircleDashedIcon`,
`CircleDotIcon`, `CircleInfoIcon`, `CircleOffIcon`, `CircleXIcon`, `ClipboardCheckIcon`,
`ClipboardIcon`, `ClipboardListIcon`, `ClockEditIcon`, `ClockIcon`, `ClockPlusIcon`, `CloseIcon`,
`CloudCheckIcon`, `CloudDownloadIcon`, `CloudIcon`, `CloudOffIcon`, `CloudStormIcon`,
`CloudUpIcon`, `CloudXIcon`, `CodeIcon`, `CoffeeIcon`, `ColumnInsertLeftIcon`,
`ColumnInsertRightIcon`, `ColumnRemoveIcon`, `ColumnsIcon`, `CommandIcon`, `ConfettiIcon`,
`CopyIcon`, `CopyPlusIcon`, `DashboardIcon`, `DatabaseIcon`, `DesktopAlertIcon`, `DesktopIcon`,
`DevicesIcon`, `DotIcon`, `DotsIcon`, `DotsVerticalIcon`, `DownloadIcon`, `DrumstickIcon`,
`EraserIcon`, `ExternalLinkIcon`, `EyeIcon`, `EyeOffIcon`, `FeatherIcon`, `FileCodeIcon`,
`FileDocxIcon`, `FileDownloadIcon`, `FileExportIcon`, `FileIcon`, `FileImportIcon`, `FileOffIcon`,
`FilePdfIcon`, `FilePlusIcon`, `FileSearchIcon`, `FileSpreadsheetIcon`, `FileTextIcon`,
`FileTimeIcon`, `FileUploadIcon`, `FileZipIcon`, `FilterIcon`, `FilterOffIcon`, `FingerprintIcon`,
`FishIcon`, `FlagIcon`, `FlameIcon`, `FloppyIcon`, `FlowerIcon`, `FolderIcon`, `FolderOpenIcon`,
`FolderPlusIcon`, `FolderSearchIcon`, `FolderShareIcon`, `FootballIcon`, `FriedEggIcon`,
`FunctionIcon`, `GearIcon`, `GitCompareIcon`, `GraduationCapIcon`, `GridIcon`, `GridPlusIcon`,
`GripHorizontalIcon`, `GripVerticalIcon`, `Heading1Icon`, `Heading2Icon`, `Heading3Icon`,
`Heading4Icon`, `Heading5Icon`, `Heading6Icon`, `HeadingIcon`, `HeartIcon`, `HierarchyIcon`,
`HighlighterIcon`, `HistoryIcon`, `HomeIcon`, `HourglassIcon`, `InboxIcon`, `ItalicIcon`,
`KanbanIcon`, `KeyboardIcon`, `KeyIcon`, `LaptopIcon`, `LaptopOffIcon`, `LeafIcon`,
`LetterCaseIcon`, `LineChartIcon`, `LinkIcon`, `LinkPlusIcon`, `ListChecksIcon`,
`ListDetailsIcon`, `ListIcon`, `ListNumbersIcon`, `LoaderIcon`, `LockIcon`, `LockOpenIcon`,
`LogoutIcon`, `MailAlertIcon`, `MailIcon`, `MapPinIcon`, `MarkdownIcon`, `MathFractionIcon`,
`MathSymbolsIcon`, `MaximizeIcon`, `MegaphoneIcon`, `MenuIcon`, `MessagesIcon`, `MinusIcon`,
`MobileIcon`, `MoonIcon`, `MovieIcon`, `MusicIcon`, `NotebookIcon`, `NoteIcon`, `NumberIcon`,
`OctagonAlertIcon`, `PaletteIcon`, `PaperclipIcon`, `PaperPlaneIcon`, `PapersIcon`, `PauseIcon`,
`PawIcon`, `PencilIcon`, `PencilPlusIcon`, `PencilRulerIcon`, `PepperIcon`, `PhotoIcon`,
`PigIcon`, `PinIcon`, `PinOffIcon`, `PinOutlineIcon`, `PlaneIcon`, `PlantIcon`, `PlayIcon`,
`PlugIcon`, `PlusIcon`, `PotIcon`, `PresentationIcon`, `ProgressIcon`, `PuzzleIcon`, `QuoteIcon`,
`RectangleIcon`, `RectangleTallIcon`, `RefreshIcon`, `RegexIcon`, `RepeatIcon`, `RepeatOffIcon`,
`ReplaceIcon`, `RestoreIcon`, `RobotIcon`, `RocketIcon`, `RouteIcon`, `RowInsertBottomIcon`,
`RowInsertTopIcon`, `RowRemoveIcon`, `RowsIcon`, `SaladIcon`, `ScaleIcon`, `SchemaIcon`,
`ScissorsIcon`, `ScreenIcon`, `SearchIcon`, `SeedlingIcon`, `SelectAllIcon`, `SelectorIcon`,
`SeparatorIcon`, `ServerIcon`, `ShareIcon`, `SheetStackIcon`, `ShieldCheckIcon`, `ShieldLockIcon`,
`SidebarLeftCollapseIcon`, `SidebarLeftExpandIcon`, `SidebarLeftIcon`, `SidebarRightCollapseIcon`,
`SidebarRightExpandIcon`, `SidebarRightIcon`, `SlidersIcon`, `SmileIcon`, `SnowflakeIcon`,
`SoupIcon`, `SparklesIcon`, `SpellcheckIcon`, `SquareCheckIcon`, `StackIcon`, `StarFilledIcon`,
`StarIcon`, `StarOffIcon`, `SteakIcon`, `StickyNoteIcon`, `StrikethroughIcon`, `SubtaskIcon`,
`SumIcon`, `SunIcon`, `SwatchIcon`, `TableIcon`, `TableOffIcon`, `TableRowIcon`, `TabletIcon`,
`TagIcon`, `TagOffIcon`, `TargetArrowIcon`, `TargetIcon`, `TerminalIcon`, `TextSizeIcon`,
`TimelineIcon`, `TopologyIcon`, `TransformIcon`, `TrashIcon`, `TrashXIcon`, `TrophyIcon`,
`UnlinkIcon`, `UploadIcon`, `UserCircleIcon`, `UserIcon`, `UserMinusIcon`, `UsersIcon`,
`WandIcon`, `WarningIcon`, `WifiIcon`, `WifiOffIcon`, `WorldIcon`, `WritingIcon`, `ZoomInIcon`,
`ZoomOutIcon`
