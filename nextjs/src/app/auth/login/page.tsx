// src/app/auth/login/page.tsx
'use client';

import { createSPASassClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SSOButtons from '@/components/SSOButtons';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showMFAPrompt, setShowMFAPrompt] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const client = await createSPASassClient();
            const { error: signInError } = await client.loginEmail(email, password);

            if (signInError) throw signInError;

            const supabase = client.getSupabaseClient();
            const { data: mfaData, error: mfaError } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();

            if (mfaError) throw mfaError;

            if (mfaData.nextLevel === 'aal2' && mfaData.nextLevel !== mfaData.currentLevel) {
                setShowMFAPrompt(true);
            } else {
                const { data: { user } } = await supabase.auth.getUser();

                if (!user) throw new Error('No user found');

                const { data: profile, error: profileError } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single();

                if (profileError || !profile) throw new Error('Profile not found');

                const roleRedirects: Record<string, string> = {
                    admin: '/admin/dashboard',
                    teacher: '/teacher/dashboard',
                    student: '/student/dashboard',
                };

                router.push(roleRedirects[profile.role] ?? '/auth/login');
                return;
            }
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

    useEffect(() => {
        if (showMFAPrompt) {
            router.push('/auth/2fa');
        }
    }, [showMFAPrompt, router]);

    return (
        <div className="bg-neutral/40 backdrop-blur-xl py-8 px-6 border border-white/5 shadow-2xl rounded-3xl sm:px-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1.5 ml-1">
                        <label htmlFor="password" className="block text-sm font-semibold text-base-content/85">
                            Password
                        </label>
                        <div className="text-sm">
                            <Link href="/auth/forgot-password" className="font-semibold text-primary hover:text-primary-focus transition-colors hover:underline">
                                Forgot password?
                            </Link>
                        </div>
                    </div>
                    <div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </div>
            </form>

            <SSOButtons onError={setError} />

            <div className="mt-6 text-center text-sm border-t border-white/5 pt-5">
                <span className="text-base-content/60">Don&#39;t have an account?</span>
                {' '}
                <Link href="/auth/register" className="font-semibold text-primary hover:text-primary-focus transition-colors hover:underline">
                    Create one now
                </Link>
            </div>
        </div>
    );
}