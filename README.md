# nookly-icons

Monorepo for the `@nookly` icon packs. Each pack is its own workspace and publishes to npm
separately. Run a pack's scripts from its directory, or with `bun run --cwd <pack> <script>`.

| Package                                        | Style                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [`@nookly/glass-icons`](./glass-icons)         | Soft glass gummy icons: a coloured back shape under a pane of frosted glass, with a motion for hover.    |
| [`@nookly/pebble-icons`](./pebble-icons)       | Flat, solid, smooth shapes in one colour. Layers are split by a thin gap and details are cut through.    |
| [`@nookly/duotone-icons`](./duotone-icons)     | The pebble set as an outline round a lightly tinted fill, in one colour. Quieter, for lists and toolbars. |

Every pack also has a React Native entry, `@nookly/<pack>/native`, drawn with `react-native-svg`
from the same drawings. See each pack's README.

Browse every icon: [glass-icons](https://nookly.work/open-source/glass-icons),
[pebble-icons](https://nookly.work/open-source/pebble-icons) and
[duotone-icons](https://nookly.work/open-source/duotone-icons).

`pebble-icons` and `duotone-icons` are drawn from the same shapes, with every corner rounded, so a
product can use one for navigation and the other for dense lists and still feel like one set. They
take the text colour around them, so there is nothing to theme.

## Releasing

Push a tag to publish a pack to npm. The tag has to match the version in the pack's
`package.json`:

- `<pack>-v<version>`, for example `pebble-icons-v0.1.0`.
- `v<version>` publishes `glass-icons`, as it always did.

## Trademarks

The brand logos in the packs (`AppleLogoIcon`, `BunIcon`, `DenoIcon`, `DiscordIcon`, `DockerIcon`,
`DotNetIcon`, `GithubIcon`, `GoIcon`, `JavaIcon`, `JavaScriptIcon`, `KubernetesIcon`, `LinuxIcon`,
`NodeJsIcon`, `OpenTelemetryIcon`, `PythonIcon`, `RustIcon`, `SlackIcon`, `TelegramIcon`,
`TypeScriptIcon` and `WindowsIcon`) are redrawn in each pack's style to name the product, language
or service they stand for. All names and logos are trademarks of their respective owners. These packs
are not affiliated with, endorsed by or sponsored by any of them, and the MIT license of this
repository does not cover their marks: your use of a logo is governed by its owner's brand
guidelines. Some owners restrict modified versions of their logo, so check them before you ship an
icon in a product, and leave out the ones you do not need. Owners who want a logo changed or
removed can open an issue at https://github.com/Daanieeel/nookly-icons/issues and it will be
handled promptly.
