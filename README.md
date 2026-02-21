# emoji_only
Open source AI Dungeon scripting authored by Lilith6666666.

## What this script does
- Forces visible AI output to emoji-only lines.
- Expands each response into long emoji strings to aggressively use available output tokens.
- Uses a configurable mode system:
1. `pure_random` (default): random emoji line each turn.
2. `react`: emoji reactions based on the player's last input.
3. `filter`: keeps only emojis found in model output, with fallback if none.
- Supports muting via command so normal text can pass through temporarily.

## Install in AI Dungeon
Paste each file into the matching script phase:
1. `library.js` -> Library
2. `input.js` -> Input
3. `context.js` -> Context
4. `output.js` -> Output

## Commands
- `/emoji help`
- `/emoji status`
- `/emoji mode <pure_random|react|filter>`
- `/emoji set snark <1-5>`
- `/emoji mute`
- `/emoji unmute`

## Configuration keys
Stored in Story Card: `Emoji Only Config`

Default content (auto-created if missing):
```txt
mode=pure_random
snark_level=3
mute=n
output_multiplier=4.5
```

`output_multiplier` controls long emoji output size (range `0.5` to `20`).

Read-only status card: `Emoji Only Status`  
Updated each turn with current mode, snark level, and mute state.

## Output examples
- `✨ 🌙 🫧 😏`
- `😱 🚨 💨 🙄`
- `🤔 ❓ 🌀`
- `😬 🫠 🧍`
- `😄 🎉 ✨ 😏 😄 🎉 ✨ 😏 😄 🎉 ✨ 😏 ...` (long repeated stream)

## Notes
- `context.js` occasionally injects: `Tip: /emoji help`
- `mute=y` disables emoji-only enforcement and returns normal output.

## License
Open source, authored by Lilith6666666.  
license: MIT.
