import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { Play, Pause, Star, Quote, ArrowRight, Volume2, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

type Clip = {
  src: string
  poster: string
  title: string
  titleHi: string
  tag: string
  tagHi: string
}

const testimonialClips: Clip[] = [
  {
    src: "/videos/testimonials/patient-testimonial-1.mp4",
    poster: "/videos/testimonials/patient-testimonial-1.jpg",
    title: "Back to pain-free living",
    titleHi: "फिर से दर्द-मुक्त जीवन",
    tag: "Patient Story",
    tagHi: "मरीज की कहानी",
  },
  {
    src: "/videos/testimonials/patient-testimonial-2.mp4",
    poster: "/videos/testimonials/patient-testimonial-2.jpg",
    title: "My recovery journey",
    titleHi: "मेरी रिकवरी यात्रा",
    tag: "Patient Story",
    tagHi: "मरीज की कहानी",
  },
  {
    src: "/videos/testimonials/patient-testimonial-3.mp4",
    poster: "/videos/testimonials/patient-testimonial-3.jpg",
    title: "A mother on her son's progress",
    titleHi: "बेटे की प्रगति पर एक माँ",
    tag: "Parent's Story",
    tagHi: "अभिभावक की कहानी",
  },
]

const therapyClips: Clip[] = [
  {
    src: "/videos/therapy/therapy-session-1.mp4",
    poster: "/videos/therapy/therapy-session-1.jpg",
    title: "Foot & ankle control",
    titleHi: "पैर और टखने का नियंत्रण",
    tag: "Step 1",
    tagHi: "चरण 1",
  },
  {
    src: "/videos/therapy/therapy-session-2.mp4",
    poster: "/videos/therapy/therapy-session-2.jpg",
    title: "Balance training",
    titleHi: "संतुलन प्रशिक्षण",
    tag: "Step 2",
    tagHi: "चरण 2",
  },
  {
    src: "/videos/therapy/therapy-session-3.mp4",
    poster: "/videos/therapy/therapy-session-3.jpg",
    title: "Confident independent walking",
    titleHi: "आत्मविश्वास से स्वतंत्र चलना",
    tag: "Step 3",
    tagHi: "चरण 3",
  },
]

function TestimonialVideoCard({
  clip,
  active,
  onActivate,
  onStop,
}: {
  clip: Clip
  active: boolean
  onActivate: () => void
  onStop: () => void
}) {
  const { lang } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const title = lang === "hi" ? clip.titleHi : clip.title

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (active) {
      video.play().catch(onStop)
    } else {
      video.pause()
    }
  }, [active, onStop])

  return (
    <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black shadow-xl ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1">
      <video
        ref={videoRef}
        src={clip.src}
        poster={clip.poster}
        preload="none"
        playsInline
        controls={active}
        onEnded={onStop}
        className="h-full w-full object-cover"
        aria-label={title}
      />
      {!active && (
        <button
          type="button"
          onClick={onActivate}
          className="absolute inset-0 flex flex-col justify-between p-4 text-left text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-inset"
          aria-label={`${lang === "hi" ? "वीडियो चलाएं" : "Play video"}: ${title}`}
        >
          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30 transition-opacity duration-300 group-hover:opacity-90" />
          <span className="relative inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md">
            <Volume2 className="h-3 w-3" />
            {lang === "hi" ? clip.tagHi : clip.tag}
          </span>
          <span className="relative flex justify-center">
            <span className="relative flex h-16 w-16 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/30 [animation-duration:2.4s]" />
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-1 h-6 w-6 fill-current" />
              </span>
            </span>
          </span>
          <span className="relative block">
            <span className="mb-2 flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            <span className="block text-base font-semibold leading-tight">{title}</span>
          </span>
        </button>
      )}
    </div>
  )
}

export function VideoTestimonialsSection({ showViewAll = false, className }: { showViewAll?: boolean; className?: string }) {
  const { lang } = useI18n()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const stop = useRef(() => setActiveIndex(null)).current

  return (
    <section className={cn("relative overflow-hidden bg-[oklch(0.22_0.04_190)] py-16 text-white md:py-24", className)}>
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[oklch(0.55_0.12_175)] opacity-25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-[oklch(0.6_0.1_210)] opacity-20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/90 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.75_0.14_160)]" />
              {lang === "hi" ? "वीडियो प्रशंसापत्र" : "Video Testimonials"}
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              {lang === "hi" ? "हमारे मरीजों की ज़ुबानी" : "Hear it from our patients"}
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              {lang === "hi"
                ? "असली लोग, असली रिकवरी। सुनिए कि नारायणा फिजियो केयर में उपचार ने उनके जीवन को कैसे बदला।"
                : "Real people, real recoveries. Listen to how treatment at Narayana Physio Care changed their everyday lives."}
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <Quote className="h-6 w-6 text-[oklch(0.75_0.14_160)]" />
              <p className="mt-3 text-sm italic leading-relaxed text-white/85">
                {lang === "hi"
                  ? "डॉ. अंजू मूल कारण को समझती हैं और ऐसे व्यायाम बनाती हैं जो सच में काम करते हैं।"
                  : "She carefully understands the root cause and designs exercises that actually work."}
              </p>
              <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4">
                <p className="text-2xl font-bold">5.0</p>
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-white/65">{lang === "hi" ? "Google रेटिंग" : "Google rating"}</p>
                </div>
              </div>
            </div>
            {showViewAll && (
              <Link to="/testimonials" className="mt-8 inline-block">
                <Button variant="secondary" className="gap-2">
                  {lang === "hi" ? "सभी समीक्षाएं देखें" : "Read all reviews"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
          <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
            {testimonialClips.map((clip, i) => (
              <div key={clip.src} className={cn("w-[70%] shrink-0 snap-center sm:w-auto", i === 1 && "sm:mt-10")}>
                <TestimonialVideoCard
                  clip={clip}
                  active={activeIndex === i}
                  onActivate={() => setActiveIndex(i)}
                  onStop={stop}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TherapyClipCard({ clip, index }: { clip: Clip; index: number }) {
  const { lang } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(true)
  const title = lang === "hi" ? clip.titleHi : clip.title

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => setPaused(true))
        else video.pause()
      },
      { threshold: 0.5 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) video.play().catch(() => setPaused(true))
    else video.pause()
  }

  return (
    <figure className="group relative">
      <button
        type="button"
        onClick={toggle}
        className="relative block aspect-[9/16] w-full overflow-hidden rounded-2xl bg-muted shadow-md ring-1 ring-border transition-all duration-500 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={`${paused ? (lang === "hi" ? "चलाएं" : "Play") : lang === "hi" ? "रोकें" : "Pause"}: ${title}`}
      >
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          <span className={cn("h-1.5 w-1.5 rounded-full", paused ? "bg-white/60" : "animate-pulse bg-red-500")} />
          {paused ? (lang === "hi" ? "रुका हुआ" : "Paused") : lang === "hi" ? "चल रहा है" : "Playing"}
        </span>
        <span
          className={cn(
            "absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-primary shadow-lg transition-all duration-300",
            paused ? "scale-100 opacity-100" : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          )}
        >
          {paused ? <Play className="ml-0.5 h-5 w-5 fill-current" /> : <Pause className="h-5 w-5 fill-current" />}
        </span>
        <span className="absolute right-3 bottom-3 left-3 text-left text-white">
          <span className="text-xs font-medium tracking-wide text-white/75 uppercase">{lang === "hi" ? clip.tagHi : clip.tag}</span>
          <span className="mt-0.5 block text-sm font-semibold leading-tight md:text-base">{title}</span>
        </span>
      </button>
      <span className="pointer-events-none absolute -top-3 -right-3 hidden h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-lg ring-4 ring-background sm:flex">
        {index + 1}
      </span>
    </figure>
  )
}

export function TherapyInActionSection({ showViewAll = false, className }: { showViewAll?: boolean; className?: string }) {
  const { lang } = useI18n()

  return (
    <section className={cn("relative overflow-hidden py-16 md:py-24", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top,_var(--color-primary)_0%,_transparent_60%)] opacity-[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium tracking-wide text-primary uppercase">
            <Activity className="h-3.5 w-3.5" />
            {lang === "hi" ? "थेरेपी एक्शन में" : "Therapy in Action"}
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            {lang === "hi" ? "कदम दर कदम, असली प्रगति" : "Step by step, real progress"}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            {lang === "hi"
              ? "हमारे क्लिनिक के वास्तविक सत्रों की एक झलक - नियंत्रण और संतुलन बनाने से लेकर आत्मविश्वास से चलने तक।"
              : "A glimpse of real sessions at our clinic - from building control and balance to walking with confidence."}
          </p>
        </div>
        <div className="relative mx-auto mt-12 max-w-4xl">
          <div className="pointer-events-none absolute top-1/2 right-[16%] left-[16%] hidden h-0.5 -translate-y-1/2 bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 sm:block" />
          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pt-3 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
            {therapyClips.map((clip, i) => (
              <div key={clip.src} className="w-[65%] shrink-0 snap-center sm:w-auto">
                <TherapyClipCard clip={clip} index={i} />
              </div>
            ))}
          </div>
        </div>
        {showViewAll && (
          <div className="mt-10 text-center">
            <Link to="/services">
              <Button variant="outline" className="gap-2">
                {lang === "hi" ? "हमारी सेवाएं देखें" : "Explore our services"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
