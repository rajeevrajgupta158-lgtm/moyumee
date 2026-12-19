import React, { useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND } from '../data/moyumee';
import { PageHero } from '../components/PageHero';
import { BrandLogo } from '../components/BrandLogo';
import { BoldSeparator, DotSeparator, SectionTitle } from '../components/Ornaments';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Order / General Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappMessageUrl = `https://wa.me/91${BRAND.whatsappRaw}?text=${encodeURIComponent(
    `Hi Moyumee!\nName: ${form.name}\nPhone: ${form.phone}\nTopic: ${form.subject}\nMessage: ${form.message}`
  )}`;

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="See you soon"
        title="Get in Touch"
        subtitle="Visit Moyumee at CBD Belapur, Sec-15 or contact us for daily orders and party catering."
        image="/images/hero-feast.jpg"
        bottomColor="#faf7f2"
      />

      <section className="py-20 lg:py-24 paper-surface">
        <div className="max-w-[1224px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Info + Party Catering Dark Card */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <SectionTitle
                eyebrow="Visit our store"
                title="Contact Information"
                align="left"
                className="mb-6"
              />
              <ul className="space-y-5 text-[13.5px] text-[#5e646a]">
                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 bg-[#f9f9f9] border border-[#eeeeee] flex items-center justify-center text-[#ff3300] shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[#323246] text-[15px]">
                      Store Location
                    </p>
                    <p className="mt-0.5">{BRAND.addressFull}</p>
                    <a
                      href={BRAND.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ff3300] text-[12px] font-semibold hover:underline"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 bg-[#f9f9f9] border border-[#eeeeee] flex items-center justify-center text-[#ff3300] shrink-0">
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[#323246] text-[15px]">
                      Call For Orders
                    </p>
                    <a
                      href={BRAND.phoneHref}
                      className="hover:text-[#ff3300] transition-colors font-medium text-[#323246]"
                    >
                      {BRAND.phoneDisplay}
                    </a>
                    <p className="text-[12px] text-[#5e646a]">{BRAND.hoursNote}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 bg-[#f9f9f9] border border-[#eeeeee] flex items-center justify-center text-[#ff3300] shrink-0">
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[#323246] text-[15px]">Email Us</p>
                    <a
                      href={BRAND.emailHref}
                      className="hover:text-[#ff3300] transition-colors"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 bg-[#f9f9f9] border border-[#eeeeee] flex items-center justify-center text-[#ff3300] shrink-0">
                    <Instagram size={18} />
                  </span>
                  <div>
                    <p className="font-display font-bold text-[#323246] text-[15px]">
                      Follow Our Socials
                    </p>
                    <a
                      href={BRAND.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#ff3300] hover:underline font-medium"
                    >
                      {BRAND.instagramHandle}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Dark Party Catering Box */}
            <div className="bg-[#292929] p-8 text-center border border-white/10">
              <div className="border border-dashed border-white/20 p-6">
                <PartyPopper size={28} className="text-[#ff3300] mx-auto mb-3" />
                <DotSeparator color="accent" className="mb-3" />
                <h3 className="font-display font-bold text-white text-[22px]">
                  {BRAND.cateringHeadline}
                </h3>
                <p className="text-[#ff3300] font-display italic text-[15px] mt-1">
                  {BRAND.cateringTagline}
                </p>
                <BoldSeparator theme="dark" className="my-5" />
                <a
                  href={BRAND.phoneHref}
                  className="glass-btn-hero inline-block px-7 py-3 font-display font-bold text-[20px]"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right: 5-Field Contact / Catering Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#f9f9f9] border border-[#eeeeee] p-8 sm:p-10">
              <SectionTitle
                eyebrow="Drop us a line"
                title="Order or Party Catering Enquiry"
                align="left"
                className="mb-8"
              />

              {submitted ? (
                <div className="bg-white border border-[#1f9d55]/40 p-8 text-center">
                  <CheckCircle2 size={42} className="text-[#1f9d55] mx-auto mb-3" />
                  <h3 className="font-display font-bold text-[#323246] text-[22px]">
                    Message Ready to Send!
                  </h3>
                  <p className="text-[#5e646a] text-[13.5px] mt-2 leading-[24px] max-w-md mx-auto">
                    Thanks {form.name || 'there'}! Tap below to send your enquiry directly to
                    Moyumee on WhatsApp for the fastest response, or call {BRAND.phoneDisplay}.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={whatsappMessageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-btn-accent inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-display text-[14px] min-w-[190px]"
                    >
                      <MessageCircle size={16} />
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="glass-btn-light px-6 py-3.5 font-display text-[14px] cursor-pointer min-w-[160px]"
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rohan Sharma"
                        className="w-full h-12 px-4 bg-white border border-[#e5e5e5] text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full h-12 px-4 bg-white border border-[#e5e5e5] text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full h-12 px-4 bg-white border border-[#e5e5e5] text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1.5"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="contact-subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full h-12 px-4 bg-white border border-[#e5e5e5] text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300]"
                      >
                        <option>Order / General Enquiry</option>
                        <option>Birthday Party Catering</option>
                        <option>Office / Corporate Event</option>
                        <option>Bulk Takeaway Order</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1.5"
                    >
                      Message / Items Needed *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what momos or party catering package you need, event date, and guest count..."
                      className="w-full p-4 bg-white border border-[#e5e5e5] text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mch-btn glass-btn-dark inline-flex items-center justify-center gap-4 px-9 py-4 font-display text-[14px] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <span className="mch-btn-icon">
                      <Send size={15} />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map for CBD Belapur Sec-15 */}
      <section className="h-[360px] bg-[#eeeeee] border-t border-[#e5e5e5]">
        <iframe
          title="Moyumee Location — CBD Belapur Sector 15"
          src={BRAND.mapsEmbedUrl}
          className="w-full h-full border-0 grayscale contrast-110"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* Full-bleed Laphing Brand Banner with 4-side vignette */}
      <section className="vignette-dark relative h-[340px] flex items-center justify-center overflow-hidden bg-[#292929]">
        <img
          src="/images/hero-laphing.jpg"
          alt="Authentic Tibetan Laphing — Moyumee"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 z-[1] bg-black/48" />
        <div className="relative z-10 text-center px-6">
          <BrandLogo variant="light" size="lg" />
          <p className="font-display italic text-white/90 text-[18px] mt-4">
            {BRAND.addressShort} • {BRAND.phoneDisplay}
          </p>
        </div>
      </section>
    </div>
  );
}
