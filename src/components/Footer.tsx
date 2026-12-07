import { BRAND_NAME, BRAND_SLOGAN } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line py-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-center text-sm text-mute">
      <div className="mx-auto w-full max-w-[1080px] px-5">
        <p>
          © 2026 {BRAND_NAME} · {BRAND_SLOGAN}
        </p>
      </div>
    </footer>
  );
}
