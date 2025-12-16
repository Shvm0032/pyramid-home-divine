// app/terms/page.jsx
import React from "react";

const TermsPage = () => {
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
                        {"Terms & Conditions".split('').map((char, i) => (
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
                        Please read our policies before booking your stay at Pyramid Home Devine Dehradun.
                    </p>
                </div>
            </div>



            {/* Content Section */}

            <div className="max-w-6xl mx-auto px-6 py-16 font-alio text-[#333] leading-relaxed">
  <section className="space-y-10">
    <h1 className="text-3xl font-bold text-[#224D57] mb-6">Terms and Conditions</h1>

    <p>
      Welcome to <strong>Pyramid Home Devine Dehradun</strong>. These Terms and Conditions govern your access to and use of our website, services, and accommodations. By using our website or making a booking, you agree to abide by these terms. Please read them carefully.
    </p>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">1. Booking Policy</h2>
      <p>
        All bookings are subject to room availability. A reservation is only confirmed once you receive a confirmation email or message from our team. We may require advance payment or partial deposit to secure your booking. Prices may vary based on season, demand, or promotional offers.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">2. Cancellation & Refund</h2>
      <p>
        Cancellations made more than 7 days before the scheduled check-in date are eligible for a full refund. Cancellations made within 7 days of check-in will not be refunded. In the event of a no-show, the entire booking amount will be forfeited. Refunds, if applicable, will be processed within 7–10 working days.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">3. Check-In & Check-Out</h2>
      <p>
        Standard check-in time is <strong>12:00 PM</strong> and check-out is at <strong>11:00 AM</strong>. Early check-in and late check-out are subject to availability and may incur additional charges. Please notify our team in advance for any such requests.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">4. Guest Conduct</h2>
      <p>
        Guests are expected to maintain a respectful and peaceful environment. Misconduct, including loud noise, illegal activities, or property damage, will result in immediate eviction without a refund. We reserve the right to refuse service to anyone who violates these terms.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">5. Property Damage</h2>
      <p>
        Any damage caused to the property, furniture, or fixtures by the guest will be charged to the guest at the time of check-out. In severe cases, legal action may be pursued. We request all guests to treat the premises with care and responsibility.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">6. Child & Pet Policy</h2>
      <p>
        Children are welcome at Pyramid Home Devine. However, they must be supervised by adults at all times. We currently do not allow pets on the premises to ensure a hygienic and allergy-free environment for all guests.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">7. Privacy Policy</h2>
      <p>
        We are committed to protecting your privacy. Personal information collected during the booking process is used strictly for service-related purposes and will never be sold or shared with third parties. For more details, please read our complete <a href="/privacy-policy" className="text-[#224D57] underline">Privacy Policy</a>.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">8. Limitation of Liability</h2>
      <p>
        Pyramid Home Devine is not responsible for any loss, theft, or damage to personal belongings during your stay. We recommend securing your valuables and reporting any issues immediately to the management.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">9. Force Majeure</h2>
      <p>
        We are not liable for any failure to perform our obligations due to unforeseen events such as natural disasters, pandemics, government restrictions, or other circumstances beyond our control.
      </p>
    </div>

    <div>
      <h2 className="text-2xl font-semibold text-[#224D57] mb-2">10. Changes to Terms</h2>
      <p>
        Pyramid Home Devine reserves the right to modify or update these Terms and Conditions at any time. Changes will be effective immediately upon being posted on this page. We encourage you to review the terms periodically.
      </p>
    </div>

    <p>
      If you have any questions or concerns regarding these terms, please reach out to us at{" "}
      <a
        href="mailto:info@pyramidhomedevine.com"
        className="text-[#224D57] underline"
      >
        info@pyramidhomedevine.com
      </a>
      .
    </p>
  </section>
</div>

           
        </div>
    );
};

export default TermsPage;
