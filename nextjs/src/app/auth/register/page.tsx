'use client';

import {createSPASassClient} from '@/lib/supabase/client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SSOButtons from "@/components/SSOButtons";

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!acceptedTerms) {
            setError('You must accept the Terms of Service and Privacy Policy');
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        setLoading(true);

        try {
            const supabase = await createSPASassClient();
            const { error } = await supabase.registerEmail(email, password);

            if (error) throw error;

            router.push('/auth/verify-email');
        } catch (err: Error | unknown) {
            if(err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    };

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
                    <label htmlFor="password" className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                        Password
                    </label>
                    <div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                        Confirm Password
                    </label>
                    <div>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="flex items-start">
                        <div className="flex h-5 items-center mt-0.5">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                checked={acceptedTerms}
                                onChange={(e) => setAcceptedTerms(e.target.checked)}
                                className="checkbox checkbox-primary checkbox-sm rounded-lg"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="terms" className="text-base-content/75">
                                I agree to the{' '}
                                <Link
                                    href="/legal/terms"
                                    className="font-semibold text-primary hover:text-primary-focus hover:underline"
                                    target="_blank"
                                >
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link
                                    href="/legal/privacy"
                                    className="font-semibold text-primary hover:text-primary-focus hover:underline"
                                    target="_blank"
                                >
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>
                    </div>
                </div>
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50"
                    >
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>
                </div>
            </form>

            <SSOButtons onError={setError}/>

            <div className="mt-6 text-center text-sm border-t border-white/5 pt-5">
                <span className="text-base-content/60">Already have an account?</span>
                {' '}
                <Link href="/auth/login" className="font-semibold text-primary hover:text-primary-focus transition-colors hover:underline">
                    Sign in
                </Link>
            </div>
        </div>
    );
}
