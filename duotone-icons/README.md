# @nookly/duotone-icons

Soft outlined icons for React: smooth, rounded shapes drawn as an outline round a lightly tinted
fill. Plain SVG, no dependencies and no stylesheet.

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
  one in front, so lines never cross.
- **Holes.** A hole in a shape, such as the eye of a tag or the lens of a magnifier, is outlined
  too, and shows what is behind the icon.
- **Marks.** Small details, such as a door, a dot or a play triangle, are solid, in the strong
  tone.
- **Corners.** None are sharp. Every corner of every shape is rounded, the rounder the bigger the
  shape, and the tips of stars and moons keep their points while still being soft.

[`@nookly/pebble-icons`](../pebble-icons) draws the same set as solid shapes.

## Icons

`BellIcon`, `BoltIcon`, `BookmarkIcon`, `BulbIcon`, `CalendarCheckIcon`, `CalendarPlusIcon`,
`CameraIcon`, `ChartIcon`, `CircleCheckIcon`, `ClockIcon`, `CloudUpIcon`, `CopyIcon`,
`DatabaseIcon`, `DesktopIcon`, `DownloadIcon`, `EyeIcon`, `FileTextIcon`, `FilterIcon`, `FlagIcon`,
`FolderOpenIcon`, `FolderPlusIcon`, `GearIcon`, `HeartIcon`, `HomeIcon`, `KeyIcon`, `LaptopIcon`,
`LineChartIcon`, `LinkIcon`, `LockIcon`, `MailIcon`, `MapPinIcon`, `MessagesIcon`, `MobileIcon`,
`MoonIcon`, `MovieIcon`, `MusicIcon`, `PaperPlaneIcon`, `PencilIcon`, `PhotoIcon`, `RocketIcon`,
`SearchIcon`, `ServerIcon`, `ShareIcon`, `ShieldCheckIcon`, `SlidersIcon`, `SparklesIcon`,
`StarIcon`, `SunIcon`, `TagIcon`, `TerminalIcon`, `TrashIcon`, `TrophyIcon`, `UploadIcon`,
`UserIcon`, `UsersIcon`, `WarningIcon`, `WifiIcon`, `WorldIcon`.
