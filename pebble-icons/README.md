# @nookly/pebble-icons

Soft solid icons for React: smooth, rounded shapes in one colour, with the layers of an icon
cut apart by a thin gap. Plain SVG, no dependencies and no stylesheet.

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

| Prop    | Default | What it does                                                          |
| ------- | ------- | --------------------------------------------------------------------- |
| `size`  | `24`    | Width and height.                                                     |
| `color` |         | Any CSS colour. Without it the icon takes the text colour around it.  |
| `title` |         | Names the icon for screen readers. Without it the icon is decoration. |

Every other SVG attribute is passed to the `<svg>`.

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
