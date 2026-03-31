import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah, 34",
    role: "Marketing Exec",
    text: "I work 50 hours a week and thought I had no time. I lost 18 lbs in 3 months and my energy is through the roof.",
    rating: 5
  },
  {
    name: "Marcus, 41",
    role: "Software Engineer",
    text: "No BS, no starving. Just a system that actually fits my chaotic schedule.",
    rating: 5
  },
  {
    name: "David, 38",
    role: "Business Owner",
    text: "The mental clarity I've gained is worth more than the physical changes. I'm a better leader now.",
    rating: 5
  },
  {
    name: "Elena, 29",
    role: "Project Manager",
    text: "Finally a program that doesn't require me to live in the gym. 3 hours a week is all it takes.",
    rating: 5
  },
  {
    name: "James, 45",
    role: "CEO",
    text: "The VIP coaching is a game changer. Everything is handled for me, from groceries to mindset.",
    rating: 5
  }
];

export default function SocialProof() {
  return (
    <section className="py-20 bg-white/5 border-y border-white/10 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Rated 4.9/5 by over 200+ Busy Professionals
        </h2>
        <div className="flex justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-mint text-mint" />
          ))}
        </div>
      </div>

      <div className="flex gap-8 animate-marquee whitespace-nowrap">
        {[...testimonials, ...testimonials].map((t, i) => (
          <div 
            key={i} 
            className="inline-block w-[350px] bg-charcoal p-8 rounded-2xl border border-white/10 shadow-xl"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(t.rating)].map((_, j) => (
                <Star key={j} className="w-4 h-4 fill-mint text-mint" />
              ))}
            </div>
            <p className="text-white/80 italic mb-6 whitespace-normal">
              "{t.text}"
            </p>
            <div>
              <p className="font-bold text-white">{t.name}</p>
              <p className="text-sm text-white/50">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
