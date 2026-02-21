// Open source — authored by Lilith6666666

onLibrary_EmojiOnly();

const modifier = (text) => {
  onLibrary_EmojiOnly();

  EmojiOnly.advanceTurn();

  const commandMessage = String(EmojiOnly.popCommandMessage() || "").trim();
  if (commandMessage) {
    return { text: commandMessage };
  }

  const cfg = EmojiOnly.getConfig();
  if (cfg.mute === "y") {
    return { text: String(text || "") };
  }

  // Hard enforcement: always replace model output with emoji-only content.
  return { text: EmojiOnly.buildOutput(String(text || "")) };
};

modifier(text);
