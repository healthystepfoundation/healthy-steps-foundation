import type { Metadata } from 'next';
import Image from 'next/image';
import LoginForm from './LoginForm';

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage(): React.JSX.Element {
  return (
    <div className="grid min-h-screen bg-warm-white lg:grid-cols-2">
      {/* Laptop only: a real field photo anchors the screen, as on the public site. */}
      <div className="relative hidden overflow-hidden bg-forest-green-900 lg:block">
        <Image
          src="/images/field/food-relief-handoff.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-forest-green-900/40" aria-hidden="true" />
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-soft sm:p-10">
          <Image
            src="/HSF_logo.webp"
            alt="Healthy Steps Foundation"
            width={1848}
            height={851}
            priority
            className="mb-8 h-12 w-auto"
          />
          <div className="mb-4 h-0.5 w-10 bg-amber-500" aria-hidden="true" />
          <h1 className="mb-2 font-serif text-3xl font-bold text-warm-gray-900">Staff Login</h1>
          <p className="mb-8 text-base text-warm-gray-600">
            Healthy Steps Foundation donation records
          </p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
