'use client';

import { useState, useEffect } from 'react';
import { createSPASassClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { CheckCircle, Key } from 'lucide-react';

export default function ResetPasswordPage() {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const router = useRouter();

    // Check if we have a valid recovery session
    useEffect(() => {
        const checkSession = async () => {
            try {
                const supabase = await createSPASassClient();
                const { data: { user }, error } = await supabase.getSupabaseClient().auth.getUser();

                if (error || !user) {
                    setError('Invalid or expired reset link. Please request a new password reset.');
                }
            } catch {
                setError('Failed to verify reset session');
            }
        };

        checkSession();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);

        try {
            const supabase = await createSPASassClient();
            const { error } = await supabase.getSupabaseClient().auth.updateUser({
                password: newPassword
            });

            if (error) throw error;

            setSuccess(true);
            setTimeout(() => {
                router.push('/admin/dashboard');
            }, 3000);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Failed to reset password');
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
                        Password reset successful
                    </h2>

                    <p className="text-base-content/75 mb-8 text-sm leading-relaxed">
                        Your password has been successfully reset.
                        You will be redirected to the app in a moment.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-neutral/40 backdrop-blur-xl py-8 px-6 border border-white/5 shadow-2xl rounded-3xl sm:px-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-4">
                    <Key className="h-12 w-12 text-primary animate-bounce duration-1000" />
                </div>
                <h2 className="text-2xl font-bold text-center text-white mb-8">
                    Create new password
                </h2>
            </div>

            {error && (
                <div className="mb-4 p-4 text-sm text-error bg-error/10 border border-error/20 rounded-2xl">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label htmlFor="new-password" className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                        New Password
                    </label>
                    <div>
                        <input
                            id="new-password"
                            name="new-password"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="••••••••"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="confirm-password" className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                        Confirm New Password
                    </label>
                    <div>
                        <input
                            id="confirm-password"
                            name="confirm-password"
                            type="password"
                            autoComplete="new-password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl"
                            placeholder="••••••••"
                        />
                    </div>
                    <p className="mt-2 text-xs text-base-content/60 ml-1">
                        Password must be at least 6 characters long
                    </p>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50"
                    >
                        {loading ? 'Resetting password...' : 'Reset password'}
                    </button>
                </div>
            </form>
        </div>
    );
}
