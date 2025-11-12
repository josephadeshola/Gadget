import React from 'react';

interface NewsletterSectionProps {
  email: string;
  setEmail: (email: string) => void;
  handleSubscribe: (e: React.FormEvent) => void;
  subscribed: boolean;
}

const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  email,
  setEmail,
  handleSubscribe,
  subscribed
}) => {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-white mb-4">Stay Updated</h2>
        <p className="text-gray-300 text-lg mb-8">
          Subscribe to our newsletter and be the first to know about new products and exclusive deals
        </p>
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 outline-none"
            onKeyPress={(e) => e.key === 'Enter' && handleSubscribe(e)}
          />
          <button
            onClick={handleSubscribe}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition whitespace-nowrap"
          >
            Subscribe ✉
          </button>
        </div>
        {subscribed && (
          <p className="mt-4 text-green-400 font-semibold">Thank you for subscribing! 🎉</p>
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;