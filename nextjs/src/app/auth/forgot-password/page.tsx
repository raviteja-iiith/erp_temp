'use client';

import { useState } from 'react';
import { createSPASassClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const supabase = await createSPASassClient();
            const { error } = await supabase.getSupabaseClient().auth.resetPasswordForEmail(email, {
                redirectTo: `${window.location.origin}/auth/reset-password`,
            });

            if (error) throw error;

            setSuccess(true);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="bg-neutral/40 backdrop-blur-xl py-8 px-6 border border-white/5 shadow-2xl rounded-3xl sm:px-10">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <CheckCircle className="h-16 w-16 text-success" />
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-2">
                        Check your email
                    </h2>

                    <p className="text-base-content/75 mb-8 text-sm leading-relaxed">
                        We have sent a password reset link to your email address.
                        Please check your inbox and follow the instructions to reset your password.
                    </p>

                    <div className="mt-6 text-center text-sm border-t border-white/5 pt-5">
                        <Link href="/auth/login" className="font-semibold text-primary hover:text-primary-focus transition-colors hover:underline">
                            Return to login
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-neutral/40 backdrop-blur-xl py-8 px-6 border border-white/5 shadow-2xl rounded-3xl sm:px-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="text-2xl font-bold text-center text-white mb-8">
                    Reset your password
                </h2>
            </div>

            {error && (
                <div className="mb-4 p-4 text-sm text-error bg-error/10 border border-error/20 rounded-2xl">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                        Email address
                    </label>
                    <div>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="you@school.com"
                        />
                    </div>
                    <p className="mt-2 text-xs text-base-content/60 ml-1">
                        Enter your email address and we will send you a link to reset your password.
                    </p>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50"
                    >
                        {loading ? 'Sending reset link...' : 'Send reset link'}
                    </button>
                </div>
            </form>

            <div className="mt-6 text-center text-sm border-t border-white/5 pt-5">
                <span className="text-base-content/60">Remember your password?</span>
                {' '}
                <Link href="/auth/login" className="font-semibold text-primary hover:text-primary-focus transition-colors hover:underline">
                    Sign in
                </Link>
            </div>
        </div>
    );
}
