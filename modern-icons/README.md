# modern-icons

Builds a calibre icon theme from Lucide line icons (no calibre code changes).

- `map.json`: calibre icon name -> Lucide icon name. Edit to change an icon.
- `colors.json`: per-icon color overrides. Default color is `DEFAULT` in `build.js`.
- `build.js`: renders 128px PNGs named like `resources/images/*.png` into `theme_src/`.

## Build and install
```
npm install
node build.js
calibre-debug -c "from calibre.utils.rcc import compile_icon_dir_as_themes as c; c('theme_src', 'icons-any.rcc', theme_name='calibre-user-any', inherits='calibre-default')"
```
Copy `icons-any.rcc` to the calibre config dir (`calibre-debug -c "from calibre.constants import config_dir; print(config_dir)"`) and restart calibre.
Delete that file to go back to the default icons. Use absolute Windows-style paths on Windows.

`preview.png` is a contact sheet of the result.
