// Shared action styles for the landing page.
// One solid button per screen for the main action; everything else is an underlined text link.

const focus =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export const primaryButton = `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent px-6 font-semibold text-accent-foreground transition-[background-color,transform] duration-200 hover:bg-accent/85 active:translate-y-px ${focus}`;

export const textLink = `inline-flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold underline decoration-1 underline-offset-[6px] transition-[text-decoration-thickness] duration-150 hover:decoration-2 ${focus}`;
