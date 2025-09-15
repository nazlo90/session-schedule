export function getCurrentTimezone(timeZone: string | null | undefined = Intl.DateTimeFormat().resolvedOptions().timeZone): {short: string, long: string} {
  const now = new Date();

  const effectiveTimeZone = timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone;

  const shortFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: effectiveTimeZone,
    timeZoneName: "short",
  });

  const longFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: effectiveTimeZone,
    timeZoneName: "long",
  });

  const short = shortFormatter.formatToParts(now).find(p => p.type === "timeZoneName")?.value ?? "";
  const long = longFormatter.formatToParts(now).find(p => p.type === "timeZoneName")?.value ?? "";

  return { short, long };
}
