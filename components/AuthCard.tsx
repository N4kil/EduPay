import Link from 'next/link';
import { Button } from '@/shared/ui/Button';
import { Text } from '@/shared/ui/Text';

type AuthCardProps = {
  title: string;
  submitLabel: string;
  action: (formData: FormData) => void | Promise<void>;
  error?: string;
  isPending?: boolean;
  reverse?: boolean;
  banner: {
    title: string;
    description: string;
    linkText: string;
    linkHref: string;
    mobileText: string;
  };
  children: React.ReactNode;
};

export function AuthCard({
  title,
  submitLabel,
  action,
  error,
  isPending,
  reverse = false,
  banner,
  children,
}: AuthCardProps) {
  return (
    <div
      className={`flex min-h-screen w-full bg-cover bg-center ${
        reverse ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className="flex w-full items-center justify-center bg-white/95 px-8 py-12 backdrop-blur-md md:w-5/12 lg:px-16">
        <form action={action} className="flex w-full max-w-md flex-col gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
              EduPay
            </p>
            <Text variant="h1" as="h1" tone="dark" className="text-3xl md:text-4xl">
              {title}
            </Text>
          </div>

          {children}

          {error && <span className="text-xs text-red-500">{error}</span>}

          <Button
            type="submit"
            disabled={isPending}
            className="mt-2 w-fit bg-brand! px-10 py-3 text-white! hover:bg-brand-hover! disabled:opacity-60"
          >
            {isPending ? 'Please wait...' : submitLabel}
          </Button>

          <Link
            href={banner.linkHref}
            className="text-center text-sm text-neutral-600 hover:underline md:hidden"
          >
            {banner.mobileText}
          </Link>
        </form>
      </div>

      <div
        className={`relative hidden w-7/12 flex-col justify-center overflow-hidden border-white/20 bg-emerald-950/45 p-16 text-white backdrop-blur-xl md:flex lg:p-24 ${
          reverse ? 'border-r' : 'border-l'
        }`}
      >
        <div className="relative z-10 max-w-lg">
          <Text variant="h1" as="h2" tone="light" className="mb-5 text-4xl font-bold md:text-5xl">
            {banner.title}
          </Text>
          <p className="mb-8 text-base leading-relaxed text-white/85 md:text-lg">
            {banner.description}
          </p>
          <Link
            href={banner.linkHref}
            className="inline-block rounded-lg bg-accent px-8 py-3.5 text-base font-semibold text-foreground shadow-lg shadow-black/20 transition hover:bg-accent-hover"
          >
            {banner.linkText}
          </Link>
        </div>
      </div>
    </div>
  );
}
