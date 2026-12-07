export type ButtonVariant =
  | "primary"
  | "outline"
  | "sage"
  | "inverted"
  | "outline-onink";

const BASE_BUTTON =
  "inline-flex items-center justify-center gap-2 min-h-11 rounded-full px-6 py-2.5 text-[0.95rem] font-medium transition-opacity duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-sage";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-ink text-onink border border-ink hover:opacity-85",
  outline:
    "bg-transparent text-ink border-[1.5px] border-line hover:border-ink",
  sage: "bg-sage-d text-white dark:text-bg border border-sage-d hover:opacity-90",
  inverted: "bg-onink text-ink border border-onink hover:opacity-90",
  "outline-onink":
    "bg-transparent text-onink border-[1.5px] border-onink/60 hover:border-onink",
};

export function buttonClass(
  variant: ButtonVariant,
  extra = ""
): string {
  return `${BASE_BUTTON} ${VARIANT_CLASSES[variant]} ${extra}`.trim();
}
