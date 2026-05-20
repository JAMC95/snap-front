import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '@/hooks/useAuth';
import { RegisterRequestSchema } from '@/types/auth.types';
import { extractErrorMessage } from '@/api/client';
import { toFieldErrors } from '@/lib/formErrors';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { AuthCard } from './AuthCard';

export function RegisterForm() {
  const register = useRegister();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});

    const formData = new FormData(e.currentTarget);
    const result = RegisterRequestSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
    });

    if (!result.success) {
      setFieldErrors(toFieldErrors(result.error));
      return;
    }

    register.mutate(result.data);
  };

  return (
    <AuthCard
      title="Create an account"
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-indigo-600 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Input
          name="name"
          label="Name"
          placeholder="Your name"
          autoComplete="name"
          error={fieldErrors.name}
        />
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
          autoComplete="new-password"
          error={fieldErrors.password}
        />

        {register.isError && <ErrorMessage message={extractErrorMessage(register.error)} />}

        <Button type="submit" isLoading={register.isPending} className="mt-2">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
