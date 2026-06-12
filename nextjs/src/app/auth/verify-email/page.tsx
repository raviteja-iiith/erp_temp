'use client';

import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import {useState} from "react";
import {createSPASassClient} from "@/lib/supabase/client";

export default function VerifyEmailPage() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const resendVerificationEmail = async () => {
        if (!email) {
            setError('Please enter your email address');
            return;
        }

        try {
            setLoading(true);
            setError('');
            const supabase = await createSPASassClient();
            const {error} = await supabase.resendVerificationEmail(email);
            if(error) {
                setError(error.message);
                return;
            }
            setSuccess(true);
        } catch (err: Error | unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred');
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="bg-neutral/40 backdrop-blur-xl py-8 px-6 border border-white/5 shadow-2xl rounded-3xl sm:px-10 animate-in fade-in duration-500">
            <div className="text-center">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="h-16 w-16 text-success" />
                </div>

                <h2 className="text-2xl font-bold text-white mb-2">
                    Check your email
                </h2>

                <p className="text-base-content/75 mb-8 text-sm leading-relaxed">
                    We&#39;ve sent you an email with a verification link.
                    Please check your inbox and click the link to verify your account.
                </p>

                <div className="space-y-4">
                    <p className="text-xs text-base-content/60">
                        Didn&#39;t receive the email? Check your spam folder or enter your email to resend:
                    </p>

                    {error && (
                        <div className="text-sm text-error bg-error/10 border border-error/20 rounded-xl p-3">
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="text-sm text-success bg-success/10 border border-success/20 rounded-xl p-3">
                            Verification email has been resent successfully.
                        </div>
                    )}

                    <div className="mt-4">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl text-sm"
                        />
                    </div>

                    <button
                        className="btn btn-primary btn-sm rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50 mt-2"
                        onClick={resendVerificationEmail}
                        disabled={loading}
                    >
                        {loading ? 'Sending...' : 'Click here to resend'}
                    </button>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                    <Link
                        href="/auth/login"
                        className="text-sm font-semibold text-primary hover:text-primary-focus transition-colors hover:underline"
                    >
                        Return to login
                    </Link>
                </div>
            </div>
        </div>
    );
}
