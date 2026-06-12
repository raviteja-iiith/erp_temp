// src/components/MFAVerification.tsx
import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { createSPASassClient } from '@/lib/supabase/client';
import { CheckCircle, Smartphone } from 'lucide-react';
import { Factor } from '@supabase/auth-js';

interface MFAVerificationProps {
    onVerified: () => void;
}

export function MFAVerification({ onVerified }: MFAVerificationProps) {
    const [verifyCode, setVerifyCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [factors, setFactors] = useState<Factor[]>([]);
    const [selectedFactorId, setSelectedFactorId] = useState<string>('');
    const [loadingFactors, setLoadingFactors] = useState(true);

    useEffect(() => {
        loadFactors();
    }, []);

    const loadFactors = async () => {
        try {
            const supabase = await createSPASassClient();
            const { data, error } = await supabase.getSupabaseClient().auth.mfa.listFactors();

            if (error) throw error;

            const totpFactors = data.totp || [];
            setFactors(totpFactors);
            console.log('totpFactors:', totpFactors);

            // If there's only one factor, select it automatically
            if (totpFactors.length === 1) {
                setSelectedFactorId(totpFactors[0].id);
            }
        } catch (err) {
            console.error('Error loading MFA factors:', err);
            setError('Failed to load authentication devices');
        } finally {
            setLoadingFactors(false);
        }
    };

    const handleVerification = async () => {
        if (!selectedFactorId) {
            setError('Please select an authentication device');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const supabase = await createSPASassClient();
            const client = supabase.getSupabaseClient();

            // Create challenge
            const { data: challengeData, error: challengeError } = await client.auth.mfa.challenge({
                factorId: selectedFactorId
            });

            if (challengeError) throw challengeError;

            // Verify the challenge
            const { error: verifyError } = await client.auth.mfa.verify({
                factorId: selectedFactorId,
                challengeId: challengeData.id,
                code: verifyCode
            });

            if (verifyError) throw verifyError;

            onVerified();
        } catch (err) {
            console.error('MFA verification error:', err);
            setError(err instanceof Error ? err.message : 'Failed to verify MFA code');
        } finally {
            setLoading(false);
        }
    };

    if (loadingFactors) {
        return (
            <Card className="w-full bg-neutral/40 backdrop-blur-xl border-white/5 rounded-3xl">
                <CardContent className="flex justify-center items-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </CardContent>
            </Card>
        );
    }

    if (factors.length === 0) {
        return (
            <Card className="w-full bg-neutral/40 backdrop-blur-xl border-white/5 rounded-3xl">
                <CardContent className="py-8">
                    <Alert variant="destructive" className="bg-error/10 border-error/20 text-error">
                        <AlertDescription>
                            No authentication devices found. Please contact support.
                        </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full bg-neutral/40 backdrop-blur-xl border-white/5 rounded-3xl">
            <CardHeader>
                <CardTitle className="text-white text-xl font-bold">Two-Factor Authentication Required</CardTitle>
                <CardDescription className="text-base-content/60">
                    Please enter the verification code from your authenticator app
                </CardDescription>
            </CardHeader>
            <CardContent>
                {error && (
                    <Alert variant="destructive" className="mb-4 bg-error/10 border-error/20 text-error">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                <div className="space-y-4">
                    {factors.length > 1 && (
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-base-content/85 mb-1 ml-1">
                                Select Authentication Device
                            </label>
                            <div className="grid gap-3">
                                {factors.map((factor) => (
                                    <button
                                        key={factor.id}
                                        onClick={() => setSelectedFactorId(factor.id)}
                                        className={`flex items-center space-x-3 p-3 border rounded-xl transition-all duration-300 ${
                                            selectedFactorId === factor.id
                                                ? 'border-primary bg-primary/15 text-white'
                                                : 'border-white/10 hover:border-primary/20 hover:bg-neutral/40 text-base-content/80'
                                        }`}
                                    >
                                        <Smartphone className="h-5 w-5" />
                                        <div className="flex-1 text-left">
                                            <p className="font-semibold text-sm">
                                                {factor.friendly_name || 'Authenticator Device'}
                                            </p>
                                            <p className="text-xs text-base-content/50 mt-0.5">
                                                Added on {new Date(factor.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                        {selectedFactorId === factor.id && (
                                            <CheckCircle className="h-5 w-5 text-primary" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-base-content/85 mb-1.5 ml-1">
                            Verification Code
                        </label>
                        <input
                            type="text"
                            value={verifyCode}
                            onChange={(e) => setVerifyCode(e.target.value.trim())}
                            className="input input-bordered w-full bg-neutral/30 border-white/10 text-base-content focus:input-primary transition-all duration-300 focus:outline-none rounded-2xl text-center tracking-widest text-lg font-bold"
                            placeholder="000000"
                            maxLength={6}
                        />
                        <p className="text-xs text-base-content/50 ml-1">
                            Enter the 6-digit code from your authenticator app
                        </p>
                    </div>

                    <button
                        onClick={handleVerification}
                        disabled={loading || verifyCode.length !== 6 || !selectedFactorId}
                        className="btn btn-primary w-full rounded-2xl border-none shadow-md shadow-primary/20 transition-all duration-300 hover:scale-[1.01] hover:shadow-primary/30 disabled:opacity-50 mt-2"
                    >
                        {loading ? 'Verifying...' : 'Verify'}
                    </button>
                </div>
            </CardContent>
        </Card>
    );
}
