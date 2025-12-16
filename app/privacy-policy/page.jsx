// app/privacy-policy/page.jsx
import React from "react";

const PrivacyPolicyPage = () => {
    return (
        <div className="bg-[#F4F5F4] text-[#000000]">
            {/* Top Banner */}
            <div className="relative bg-[#224D57] h-[480px] overflow-hidden flex items-center justify-center text-center pt-20">
                {/* Background Mesh Layer */}
                <div className="absolute inset-0 mesh-background z-0 pointer-events-none" />

                {/* Floating Pyramid Glass */}
                <div className="absolute top-1/3 z-10 animate-float">
                    <div className="w-40 h-40 bg-yellow-300/20 backdrop-blur-sm border border-yellow-400/30 rotate-45 transform-gpu shadow-xl rounded-tr-[50%] rounded-bl-[50%]" />
                </div>

                {/* Text Content */}
                <div className="relative z-20 px-6">
                    <h1 className="text-white text-5xl md:text-6xl font-extrabold mb-4 shattered-text">
                        {"Privacy Policy".split('').map((char, i) => (
                            <span
                                key={i}
                                style={{
                                    display: 'inline-block',
                                    transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2}deg)`,
                                    whiteSpace: char === ' ' ? 'pre' : 'normal',
                                }}
                            >
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                    </h1>

                    <p className="text-[#F3C70B] text-xl md:text-2xl italic max-w-2xl mx-auto">
                        Learn how we collect, use, and safeguard your information at Pyramid Home Devine Dehradun.
                    </p>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-6xl mx-auto px-6 py-16 font-alio text-[#333] leading-relaxed">
                <section className="space-y-10">
                    <h2 className="text-3xl font-bold text-[#224D57] mb-6">Privacy Policy</h2>

                    <p>
                        At <strong>Pyramid Home Devine Dehradun</strong>, we value your privacy. This Privacy Policy outlines how we collect, use, and protect your personal information when you use our website and services.
                    </p>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">1. Information We Collect</h3>
                        <p>
                            We may collect personal details including your name, email address, phone number, and payment information when you make a booking or contact us. We also collect non-personal data like browser type, IP address, and site usage to enhance your experience.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">2. How We Use Your Information</h3>
                        <p>
                            Your information is used to confirm bookings, respond to inquiries, process payments, and improve our services. We may also send you booking confirmations or service-related emails.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">3. Data Protection</h3>
                        <p>
                            We implement appropriate security measures to protect your data from unauthorized access, alteration, or disclosure. All sensitive data is stored securely and encrypted where required.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">4. Sharing of Information</h3>
                        <p>
                            We do not sell, trade, or rent your personal information to third parties. Information may only be shared with trusted partners for booking or operational purposes, under strict confidentiality agreements.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">5. Cookies & Tracking</h3>
                        <p>
                            We use cookies to analyze traffic, enhance user experience, and remember your preferences. You can choose to disable cookies via your browser settings, though some features may not function as intended.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">6. Third-Party Links</h3>
                        <p>
                            Our website may contain links to external websites. We are not responsible for the privacy practices or content of those sites. Please review their privacy policies before providing any information.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">7. Your Rights</h3>
                        <p>
                            You may request access to your data, ask for corrections, or request deletion at any time by contacting us. We will respond to all such requests in accordance with applicable data protection laws.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold text-[#224D57] mb-2">8. Changes to Policy</h3>
                        <p>
                            We reserve the right to update this policy as needed. Changes will be posted on this page with a revised effective date. We encourage you to review it periodically.
                        </p>
                    </div>

                    <p>
                        For any questions or concerns about your privacy, contact us at{" "}
                        <a href="mailto:info@pyramidhomedevine.com" className="text-[#224D57] underline">
                            info@pyramidhomedevine.com
                        </a>
                        .
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
