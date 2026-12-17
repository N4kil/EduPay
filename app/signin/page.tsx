import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AuthCard } from '@/components/AuthCard';
import { Input } from '@/shared/ui/Input';
import { PasswordInput } from '@/components/PasswordInput';

const inputStyle =
  'rounded-none! border-0! border-b! border-gray-300! bg-transparent! pl-0! pr-8! focus:border-brand!';

export default function SignInPage() {
  async function handleSignIn(formData: FormData) {
    'use server';
    // логика входа
    redirect('/');
  }

  return (
    <AuthCard
      title="Sign In"
      submitLabel="Sign In"
      action={handleSignIn}
      banner={{
        title: 'Welcome',
        description: "Don't have an account? Create your account, it takes less than a minute.",
        linkText: 'Register Now',
        linkHref: '/signup',
        mobileText: "Don't have an account? Sign up",
      }}
    >
      <Input placeholder="Login or Email" name="login" required autoComplete="username" className={inputStyle} />
      <PasswordInput placeholder="Password" name="password" required autoComplete="current-password" className={inputStyle} />

      <div className="flex items-center justify-between text-xs">
        <label className="flex cursor-pointer items-center gap-2 text-neutral-700">
          <input type="checkbox" name="remember" className="rounded accent-brand" />
          Remember me
        </label>
        <Link href="/restore" className="text-brand-dark hover:underline">
          Forgot password?
        </Link>
      </div>
    </AuthCard>
  );
}
