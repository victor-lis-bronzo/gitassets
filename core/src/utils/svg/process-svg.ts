export const processSvg = ({
  svg,
  fields,
}: {
  svg: string;
  fields: Record<string, string>;
}) => {
  let processed = svg
    .replace(/width="[^"]*"/, 'width="90%"')
    .replace(/height="[^"]*"/, 'height="90%"')
    .replace(
      "<svg",
      '<svg preserveAspectRatio="xMidYMid meet" style="margin: auto;"',
    );

  Object.entries(fields).forEach(([key, value]) => {
    const regex = new RegExp(`{{\\s*${key}\\s*}}`, "g");
    processed = processed.replace(regex, value);
  });

  return processed;
};
