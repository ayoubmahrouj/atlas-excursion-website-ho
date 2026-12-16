"use client"

import { Star, Quote } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Reviews() {
  const { language, content } = useLanguage()
  const { reviews } = content
  const pick = (value: { fr: string; en: string }) => (language === "fr" ? value.fr : value.en)

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-primary/10 text-primary text-xs font-bold tracking-wider px-5 py-2 rounded-full mb-5 uppercase">
            {pick(reviews.badge)}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            {pick(reviews.title)}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {pick(reviews.subtitle)}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.items.map((review, index) => (
            <div key={index} className="bg-secondary rounded-3xl p-8 relative">
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(Math.min(5, Math.max(1, review.rating)))].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-foreground mb-6 leading-relaxed">
                &ldquo;{pick(review.text)}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">
                    {(review.name || "?").charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-foreground">{review.name}</div>
                  <div className="text-sm text-muted-foreground">{review.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
