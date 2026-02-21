// Open source — authored by Lilith6666666

onLibrary_EmojiOnly();

const modifier = (text) => {
  onLibrary_EmojiOnly();

  const input = String(text || "");
  const cmd = input.trim();

  if (/^\/emoji\b/i.test(cmd)) {
    let response = "";

    if (/^\/emoji\s*$/i.test(cmd) || /^\/emoji\s+help$/i.test(cmd)) {
      response = EmojiOnly.getHelpText();
    } else if (/^\/emoji\s+status$/i.test(cmd)) {
      response = EmojiOnly.formatStatusText();
    } else {
      const modeMatch = cmd.match(/^\/emoji\s+mode\s+([a-z_]+)$/i);
      const snarkMatch = cmd.match(/^\/emoji\s+set\s+snark\s+([1-5])$/i);
      const mute = /^\/emoji\s+mute$/i.test(cmd);
      const unmute = /^\/emoji\s+unmute$/i.test(cmd);

      if (modeMatch) {
        const mode = modeMatch[1].toLowerCase();
        if (!EmojiOnly.MODES.includes(mode)) {
          response = "Invalid mode. Use pure_random, react, or filter.";
        } else {
          EmojiOnly.setConfigPatch({ mode });
          response = `mode=${mode}`;
        }
      } else if (snarkMatch) {
        const snark = Number.parseInt(snarkMatch[1], 10);
        EmojiOnly.setConfigPatch({ snark_level: snark });
        response = `snark_level=${snark}`;
      } else if (mute) {
        EmojiOnly.setConfigPatch({ mute: "y" });
        response = "mute=on";
      } else if (unmute) {
        EmojiOnly.setConfigPatch({ mute: "n" });
        response = "mute=off";
      } else {
        response = "Unknown command. Use /emoji help.";
      }
    }

    EmojiOnly.setCommandMessage(`<< Emoji Only >>\n${response}`);
    return { text: " " };
  }

  EmojiOnly.setLastInput(input);
  return { text: input };
};

modifier(text);
