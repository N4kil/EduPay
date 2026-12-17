import { redirect } from 'next/navigation';
import { AuthCard } from '@/components/AuthCard';
import { Input } from '@/shared/ui/Input';
import { PasswordInput } from '@/components/PasswordInput';

const inputStyle =
  'rounded-none! border-0! border-b! border-gray-300! bg-transparent! pl-0! pr-8! focus:border-brand!';

export default function SignUpPage() {
  async function handleSignUp(formData: FormData) {
    'use server';
    // логика регистрации
    redirect('/signin');
  }

  return (
    <AuthCard
      title="Sign Up"
      submitLabel="Create Account"
      action={handleSignUp}
      reverse
      banner={{
        title: 'Welcome Back',
        description: 'Already have an account? Sign in to access your EduPay dashboard.',
        linkText: 'Sign In',
        linkHref: '/signin',
        mobileText: 'Already have an account? Sign in',
      }}
    >
      <Input placeholder="Full Name" name="name" required autoComplete="name" className={inputStyle} />
      <Input type="email" placeholder="Email" name="email" required autoComplete="email" className={inputStyle} />
      <PasswordInput placeholder="Password" name="password" required autoComplete="new-password" className={inputStyle} />
      <PasswordInput placeholder="Confirm Password" name="confirmPassword" required autoComplete="new-password" className={inputStyle} />
    </AuthCard>
  );
}
