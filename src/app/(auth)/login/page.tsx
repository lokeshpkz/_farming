import { LoginForm } from "@/components/auth/login-form";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | CookieFarmer',
  description: 'Login to your CookieFarmer account.',
};

export default function LoginPage() {
  return <LoginForm />;
}
