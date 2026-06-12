import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    const productName = process.env.NEXT_PUBLIC_PRODUCTNAME;
    const testimonials = [
        {
            quote: "The grading and marks entry system saved me hours of manual labor. Publishing assignments and keeping parents in the loop has never been so seamless.",
            author: "Kamala Devi",
            role: "Senior Mathematics Teacher",
            avatar: "KD"
        },
        {
            quote: "Having a single unified dashboard to view class schedules, student rosters, exam results, and fee reporting gives me complete administrative oversight.",
            author: "Sridhar Raghumanda",
            role: "Principal, Oakridge Academy",
            avatar: "SR"
        },
        {
            quote: "I can easily monitor my son's daily attendance, view exam schedules, and pay quarterly fees securely in under a minute.",
            author: "Rajesh Kusumanchi",
            role: "Parent of Student",
            avatar: "RK"
        }
    ];

    return (
        <div className="flex min-h-screen bg-base-100 text-base-content transition-colors duration-500">
            {/* Form side (left) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-base-100 relative z-10">
                <Link
                    href="/"
                    className="absolute left-8 top-8 flex items-center text-sm text-base-content/70 hover:text-primary transition-all duration-300 ease-in-out transform hover:-translate-x-1"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Homepage
                </Link>

                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <h2 className="text-center text-3xl font-extrabold tracking-wider text-primary drop-shadow-md">
                        {productName}
                    </h2>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    {children}
                </div>
            </div>

            {/* Testimonials side (right) - Animated forest glow theme */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-base-200 overflow-hidden items-center justify-center p-12 border-l border-base-300">
                {/* Dynamic animated glow circles */}
                <div className="absolute -top-10 -left-10 w-96 h-96 bg-primary/15 rounded-full blur-[120px] animate-pulse duration-[8000ms]" />
                <div className="absolute -bottom-10 -right-10 w-[450px] h-[450px] bg-accent/10 rounded-full blur-[140px] animate-pulse duration-[12000ms]" />
                <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-success/10 rounded-full blur-[100px] animate-pulse duration-[10000ms]" />
                
                <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:30px_30px]" />

                <div className="w-full flex items-center justify-center relative z-10">
                    <div className="space-y-6 max-w-lg">
                        <h3 className="text-white text-3xl font-extrabold mb-8 tracking-tight bg-gradient-to-r from-white via-primary-100 to-primary-300 bg-clip-text text-transparent">
                            Empowering academic excellence and communication
                        </h3>
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="relative bg-neutral/20 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:border-primary/20 hover:bg-neutral/30"
                            >
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-full bg-primary/25 border border-primary/30 flex items-center justify-center text-white font-semibold">
                                            {testimonial.avatar}
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-slate-200 mb-2 font-light leading-relaxed">
                                            &#34;{testimonial.quote}&#34;
                                        </p>
                                        <div className="mt-3">
                                            <p className="text-sm font-semibold text-white">
                                                {testimonial.author}
                                            </p>
                                            <p className="text-xs text-primary-300/80 mt-0.5">
                                                {testimonial.role}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div className="mt-8 text-center">
                            <p className="text-primary-200/60 text-xs tracking-wider">
                                Connect with your school community via {productName}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
