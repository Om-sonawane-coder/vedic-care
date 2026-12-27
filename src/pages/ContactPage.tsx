import { FormEvent, useState } from 'react';
import { ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react';
import { FAQS } from '../data/storeData';
import { SmallLeafIcon } from '../components/Icons';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div>
      {/* Header Band */}
      <section className="bg-[#f8f5ee] border-b border-[#dfd8ca] py-16 text-center px-6">
        <span className="eyebrow">
          <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
          We’re Here to Help
        </span>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#1f3d2b]">
          Let’s talk haircare
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5c635c] max-w-lg mx-auto">
          Tell us what’s on your mind, from picking a first ritual to using a product.
        </p>
      </section>

      {/* Form & Customer Care */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1f3d2b]">
              Send a message
            </h2>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#4e604b] mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-white border border-[#dfd8ca] px-4 py-3 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#4e604b] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-[#dfd8ca] px-4 py-3 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#4e604b] mb-1.5">
                  How can we help?
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your question or haircare goals..."
                  className="w-full bg-white border border-[#dfd8ca] px-4 py-3 text-sm text-[#292929] focus:outline-none focus:border-[#1f3d2b] resize-y"
                />
              </div>

              <button
                type="submit"
                className="btn-forest px-8 py-3.5 text-xs uppercase tracking-[0.08em]"
              >
                Submit Message
              </button>

              <p aria-live="polite" className="text-xs text-[#5c635c]">
                {submitted
                  ? 'Thank you for reaching out! This is a preview form — no message was sent.'
                  : 'Preview contact form only. No messages are transmitted.'}
              </p>
            </form>
          </div>

          {/* Details */}
          <aside className="lg:col-span-5">
            <div className="bg-[#f8f5ee] border border-[#e3dccf] p-8 space-y-6">
              <h2 className="font-serif text-2xl text-[#1f3d2b]">
                Customer Care
              </h2>
              <p className="text-sm text-[#5c635c] leading-relaxed">
                Our team is available Monday through Saturday, 10:00 AM to 6:00 PM IST.
              </p>

              <div className="space-y-4 pt-2 border-t border-[#e3dccf]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#4e604b] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6d736c]">
                      Email
                    </p>
                    <a
                      href="mailto:care@vediccare.example"
                      className="text-sm text-[#1f3d2b] hover:underline"
                    >
                      care@vediccare.example
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#4e604b] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6d736c]">
                      Phone
                    </p>
                    <p className="text-sm text-[#1f3d2b]">+91 00000 00000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#4e604b] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#6d736c]">
                      Social
                    </p>
                    <p className="text-sm text-[#1f3d2b]">@vediccare</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 pt-16 border-t border-[#dfd8ca] max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="eyebrow">
              <SmallLeafIcon className="w-3.5 h-3.5 text-[#c6a66a]" />
              Good to Know
            </span>
            <h2 className="mt-3 font-serif text-3xl text-[#1f3d2b]">
              Frequently asked questions
            </h2>
          </div>

          <div className="border-t border-[#dfd8ca] divide-y divide-[#dfd8ca]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-serif text-lg text-[#1f3d2b]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#4f544f] leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
