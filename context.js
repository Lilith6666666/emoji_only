// Open source — authored by Lilith6666666

onLibrary_EmojiOnly();

const modifier = (text) => {
  onLibrary_EmojiOnly();

  const hint = EmojiOnly.maybeContextHint();
  const result = { text: `${hint}${String(text || "")}` };
  if (typeof stop !== "undefined") {
    result.stop = stop;
  }
  return result;
};

modifier(text);
