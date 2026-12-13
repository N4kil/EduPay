'use client';

import { useState, useRef } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { Button } from '@/shared/ui/Button';
import { Input } from '@/shared/ui/Input';
import { Text } from '@/shared/ui/Text';
import { PasswordInput } from '@/components/PasswordInput';

export default function SignInPage() {
  const [err, setErr] = useState('');
  const turnstileRef = useRef<TurnstileInstance>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErr('');

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    });

    if (!res.ok) {
      const data = await res.json();
      setErr(data.error || 'Error sign in');
      turnstileRef.current?.reset();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-4 `">
        <Text variant="h1" className="text-center">Sign In</Text>
        <Input label="login or email" name="login" required autoComplete="username" />
        <PasswordInput label="password" name="password" required autoComplete="current-password" />
        {err && <span className="text-xs text-red-500">{err}</span>}
        <Turnstile 
          ref={turnstileRef} 
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} 
        />
        <Button type="submit">Sign In</Button>
      </form>
    </div>
  );
}
