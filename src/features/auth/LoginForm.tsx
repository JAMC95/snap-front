import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLogin } from '@/hooks/useAuth';
import { LoginRequestSchema } from '@/types/auth.types';
import { extractErrorMessage } from '@/api/client';
import { toFieldErrors } from '@/lib/formErrors';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { AuthCard } from './AuthCard';

export function LoginForm() {
  const login = useLogin();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const result = LoginRequestSchema.safeParse({
      email: formData.get('email'),
      password: formData.get('password'),
    });

    if (!result.success) {
      setFieldErrors(toFieldErrors(result.error));
      return;
    }

    login.mutate(result.data);
  };

  return (
    <AuthCard
      title="Sign in"
      footer={
        <>
          No account?{' '}
          <Link to="/register" className="font-medium text-indigo-600 hover:underline">
            Register
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          error={fieldErrors.email}
        />
        <Input
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          error={fieldErrors.password}
        />

        {login.isError && <ErrorMessage message={extractErrorMessage(login.error)} />}

        <Button type="submit" isLoading={login.isPending} className="mt-2">
          Sign in
        </Button>
      </form>
    </AuthCard>
  );
}
