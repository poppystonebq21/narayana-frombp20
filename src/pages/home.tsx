import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"
import { Phone, Clock, MapPin, Navigation, Star, Hop as HomeIcon, Zap, Shield, Heart, Users, Award, CircleCheck as CheckCircle, ArrowRight, ChevronRight, Activity, Target, Sparkles, Calendar, Brain, Baby } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeader } from "@/components/section-header"
import { VideoTestimonialsSection, TherapyInActionSection } from "@/components/video-sections"
import { useI18n } from "@/lib/i18n"
import { openWhatsApp, buildServiceEnquiryMessage } from "@/lib/whatsapp"

const services = [
  { key: "laser", icon: Zap, img: "/service-laser-therapy.webp" },
  { key: "cupping", icon: Target, img: "/service-cupping-therapy.webp" },
  { key: "dryNeedling", icon: Activity, img: "/service-dry-needling.webp" },
  { key: "taping", icon: Shield, img: "/service-taping-therapy.webp" },
  { key: "mfr", icon: Sparkles, img: "/service-mfr-therapy.webp" },
  { key: "homeVisit", icon: HomeIcon, img: "/service-home-visit.webp" },
]

const conditionsData = [
  { en: "Arthritis", hi: "गठिया", desc: "Joint pain & stiffness relief", descHi: "जोड़ों के दर्द और कठोरता से राहत", img: "/images/conditions/condition-arthritis.webp" },
  { en: "Low Back Pain", hi: "कमर दर्द", desc: "Spinal mobility restoration", descHi: "रीढ़ की गतिशीलता बहाली", img: "/images/conditions/condition-low-back-pain.webp" },
  { en: "Frozen Shoulder", hi: "फ्रोजन शोल्डर", desc: "Shoulder movement recovery", descHi: "कंधे की गति की रिकवरी", img: "/images/conditions/condition-frozen-shoulder.webp" },
  { en: "Cervical Spondylosis", hi: "सर्वाइकल स्पॉन्डिलोसिस", desc: "Neck disc degeneration care", descHi: "गर्दन डिस्क अपक्षय देखभाल", img: "/images/conditions/condition-cervical-spondylosis.webp" },
  { en: "Knee Pain", hi: "घुटने का दर्द", desc: "Knee joint rehabilitation", descHi: "घुटने के जोड़ का पुनर्वास", img: "/images/conditions/condition-knee-pain.webp" },
  { en: "Sciatica", hi: "साइटिका", desc: "Nerve pain & leg numbness", descHi: "तंत्रिका दर्द और पैर सुन्नता", img: "/images/conditions/condition-sciatica.webp" },
  { en: "Tennis Elbow", hi: "टेनिस एल्बो", desc: "Elbow tendon pain relief", descHi: "कोहनी कंडरा दर्द राहत", img: "/images/conditions/condition-tennis-elbow.webp" },
  { en: "Plantar Fasciitis", hi: "प्लांटर फेसाइटिस", desc: "Heel & foot pain treatment", descHi: "एड़ी और पैर दर्द उपचार", img: "/images/conditions/condition-plantar-fasciitis.webp" },
  { en: "Post Fracture", hi: "फ्रैक्चर के बाद", desc: "Fracture recovery & rehab", descHi: "फ्रैक्चर रिकवरी और पुनर्वास", img: "/images/conditions/condition-post-fracture.webp" },
  { en: "Joint Replacement", hi: "जॉइंट रिप्लेसमेंट", desc: "Post-surgery rehabilitation", descHi: "सर्जरी के बाद पुनर्वास", img: "/images/conditions/condition-joint-replacement.webp" },
  { en: "Hemiplegia", hi: "हेमिप्लेजिया", desc: "Neuro rehab & paralysis care", descHi: "न्यूरो पुनर्वास और पक्षाघात देखभाल", img: "/images/conditions/condition-hemiplegia.webp" },
  { en: "Neck Pain", hi: "गर्दन दर्द", desc: "Cervical pain management", descHi: "गर्दन दर्द प्रबंधन", img: "/images/conditions/condition-neck-pain.webp" },
]

const testimonials = [
  { name: "Bonita Roy Choudhury", nameHi: "बोनिता रॉय चौधरी", condition: "Shoulder Injury", conditionHi: "कंधे की चोट", rating: 5, text: "Dr Anju is extremely superb in her work. I came to her with lot of pain in my shoulder post the injury. She really took good care and today I am recovered.", textHi: "डॉ. अंजू अपने काम में बेहद शानदार हैं। मैं चोट के बाद कंधे में बहुत दर्द लेकर उनके पास आई। उन्होंने वास्तव में अच्छी देखभाल की और आज मैं ठीक हो गई हूं।" },
  { name: "Shreenu Mukherjee", nameHi: "श्रीनू मुखर्जी", condition: "Knee Pain", conditionHi: "घुटने का दर्द", rating: 5, text: "I came to Dr. Anju with knee pain just two weeks before a 5K run, and thanks to her meticulous care, I was able to run injury free.", textHi: "मैं 5K दौड़ से सिर्फ दो सप्ताह पहले घुटने के दर्द के साथ डॉ. अंजू के पास आई, और उनकी सावधानीपूर्ण देखभाल की बदौलत मैं बिना चोट के दौड़ सकी।" },
  { name: "Nidhi Arya", nameHi: "निधि आर्या", condition: "Back Pain & Sciatica", conditionHi: "कमर दर्द और साइटिका", rating: 5, text: "Dr. Anju is an excellent physiotherapist! Her personalized treatment made a huge difference. Within a short time, my pain reduced significantly.", textHi: "डॉ. अंजू एक उत्कृष्ट फिजियोथेरेपिस्ट हैं! उनके व्यक्तिगत उपचार ने बहुत बड़ा अंतर बनाया। कम समय में मेरा दर्द काफी कम हो गया।" },
]

const faqs = [
  { q: "How many sessions will I need?", qHi: "मुझे कितने सत्रों की आवश्यकता होगी?", a: "The number of sessions varies based on your condition. Dr. Anju will assess and provide a personalized treatment plan as per your requirement during your first visit.", aHi: "सत्रों की संख्या आपकी स्थिति पर निर्भर करती है। डॉ. अंजू पहली विजिट में मूल्यांकन करके आपकी आवश्यकता के अनुसार व्यक्तिगत उपचार योजना बताएंगी।" },
  { q: "Is physiotherapy painful?", qHi: "क्या फिजियोथेरेपी दर्दनाक है?", a: "Most physiotherapy techniques are gentle and pain-free. Some treatments like dry needling may cause mild discomfort initially, but overall the therapies are designed to reduce your pain.", aHi: "अधिकांश फिजियोथेरेपी तकनीकें सौम्य और दर्द-मुक्त हैं। कुछ उपचार जैसे ड्राई नीडलिंग में शुरू में हल्की असुविधा हो सकती है, लेकिन कुल मिलाकर थेरेपी आपके दर्द को कम करने के लिए डिज़ाइन की गई हैं।" },
  { q: "Do you provide home visit services?", qHi: "क्या आप होम विजिट सेवाएं प्रदान करते हैं?", a: "Yes! We provide complete physiotherapy treatment at your home for patients who cannot visit the clinic. This includes all our therapies with portable equipment.", aHi: "हां! हम उन मरीजों के लिए घर पर पूर्ण फिजियोथेरेपी उपचार प्रदान करते हैं जो क्लिनिक नहीं आ सकते। इसमें पोर्टेबल उपकरणों के साथ हमारी सभी थेरेपी शामिल हैं।" },
  { q: "What should I wear for my appointment?", qHi: "अपॉइंटमेंट के लिए मुझे क्या पहनना चाहिए?", a: "Wear comfortable, loose-fitting clothes that allow access to the affected area. For lower back or leg treatments, shorts or track pants are ideal.", aHi: "आरामदायक, ढीले कपड़े पहनें जो प्रभावित क्षेत्र तक पहुंच की अनुमति दें। कमर या पैर के उपचार के लिए शॉर्ट्स या ट्रैक पैंट आदर्श हैं।" },
  { q: "Is prior appointment necessary?", qHi: "क्या पूर्व अपॉइंटमेंट आवश्यक है?", a: "While walk-ins are welcome, we recommend booking an appointment via WhatsApp or call to avoid waiting time and ensure dedicated attention.", aHi: "वॉक-इन का स्वागत है, लेकिन हम प्रतीक्षा समय से बचने और समर्पित ध्यान सुनिश्चित करने के लिए व्हाट्सएप या कॉल द्वारा अपॉइंटमेंट बुक करने की सलाह देते हैं।" },
]

export function HomePage() {
  const { t, lang } = useI18n()

  return (
    <>
      <Helmet>
        <title>{t("seo.homeTitle")}</title>
        <meta name="description" content={t("seo.homeDesc")} />
        <meta name="keywords" content="physiotherapy Gurugram, physiotherapist Gurgaon, best physiotherapy clinic Gurugram, physio near me, physiotherapy Sector 109, physiotherapy Palam Vihar, home physiotherapy Gurgaon, physiotherapy Dwarka Expressway, Dr Anju Jakhar, back pain treatment, knee pain physiotherapy, frozen shoulder, cervical treatment, dry needling, laser therapy, cupping therapy Gurgaon" />
        <meta property="og:title" content={t("seo.homeTitle")} />
        <meta property="og:description" content={t("seo.homeDesc")} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://narayanaphysiocare.in/images/narayana_physio_care_preview.jpg" />
        <link rel="canonical" href="https://narayanaphysiocare.in" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <Badge variant="secondary" className="mb-4 gap-1.5">
                <HomeIcon className="h-3 w-3" />
                {t("hero.homeVisitBadge")}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {t("hero.title")}
              </h1>
              <p className="mt-4 text-muted-foreground md:text-lg max-w-lg">
                {t("hero.subtitle")}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="h-4 w-4 text-primary" />
                <span>{t("doctor.name")} - {t("doctor.qualifications")}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button size="lg" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    {t("cta.bookAppointment")}
                  </Button>
                </Link>
                <a href="tel:9871001508">
                  <Button variant="outline" size="lg" className="gap-2">
                    <Phone className="h-4 w-4" />
                    {t("cta.callNow")}
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/DrAnjuJakhar..jpeg"
                alt="Dr. Anju Jakhar - Best Physiotherapist in Gurugram at Narayana Physio Care"
                className="rounded-2xl object-cover w-full h-64 md:h-96 shadow-lg"
                loading="eager"
              />
              <div className="absolute -bottom-4 -left-4 rounded-xl bg-card p-3 shadow-lg border md:p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">12+</p>
                    <p className="text-xs text-muted-foreground">{lang === "hi" ? "वर्ष अनुभव" : "Years Experience"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Bar */}
      <section className="border-y bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { value: "12+", label: lang === "hi" ? "वर्ष अनुभव" : "Years Experience", icon: Award },
              { value: "5000+", label: lang === "hi" ? "मरीजों का इलाज" : "Patients Treated", icon: Users },
              { value: "6+", label: lang === "hi" ? "उन्नत थेरेपी" : "Advanced Therapies", icon: Zap },
              { value: "7", label: lang === "hi" ? "दिन खुला" : "Days Open", icon: Calendar },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.services")} subtitle={t("section.servicesSubtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Link key={service.key} to={`/services#${service.key}`}>
                  <Card className="group overflow-hidden transition-shadow hover:shadow-md">
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={service.img}
                        alt={t(`service.${service.key}`)}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90">
                          <Icon className="h-4 w-4 text-primary" />
                        </div>
                        <h3 className="text-sm font-semibold text-white">{t(`service.${service.key}`)}</h3>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground line-clamp-2">{t(`service.${service.key}Desc`)}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm text-primary">
                        {t("cta.learnMore")}
                        <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
          <div className="mt-8 text-center">
            <Link to="/services">
              <Button variant="outline" className="gap-2">
                {t("cta.viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Home Visit Service Banner */}
      <section className="relative overflow-hidden bg-primary py-12 md:py-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1),transparent)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <div className="mx-auto max-w-2xl">
            <HomeIcon className="mx-auto mb-4 h-10 w-10 text-primary-foreground" />
            <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">{t("section.homeVisit")}</h2>
            <p className="mt-3 text-primary-foreground/80">{t("section.homeVisitSubtitle")}</p>
            <p className="mt-2 text-sm text-primary-foreground/70">
              {lang === "hi"
                ? "गुरुग्राम में सभी क्षेत्रों में उपलब्ध - सेक्टर 109, पालम विहार, द्वारका एक्सप्रेसवे और आसपास"
                : "Available across all areas in Gurugram - Sector 109, Palam Vihar, Dwarka Expressway & surroundings"}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                variant="secondary"
                size="lg"
                className="gap-2"
                onClick={() =>
                  openWhatsApp(
                    lang === "hi"
                      ? "नमस्ते, मुझे होम विजिट फिजियोथेरेपी सेवा के बारे में जानकारी चाहिए।"
                      : "Hello, I would like to enquire about home visit physiotherapy service."
                  )
                }
              >
                {t("cta.bookHomeVisit")}
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href="tel:9871001508">
                <Button variant="outline" size="lg" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Phone className="h-4 w-4" />
                  {t("cta.callNow")}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Therapies Preview */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.specializedTherapies")} subtitle={t("section.specializedTherapiesSubtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[
              { key: "painRelief", img: "/images/_SpecializedTherapies-images/PainReliefRootCauseTreatment.jpeg" },
              { key: "holisticHealing", img: "/images/_SpecializedTherapies-images/Holistic_Approach_Healing.jpeg" },
              { key: "stressRelief", img: "/images/_SpecializedTherapies-images/Stress_Relief_&_Emotional_Healing_Therapy.jpeg" },
              { key: "mindBody", img: "/images/_SpecializedTherapies-images/MindBodyBalanceRelaxationTherapy.jpeg" },
              { key: "postPregnancy", img: "/images/_SpecializedTherapies-images/Post-PregnancyCareandRehabilitation.jpeg" },
              { key: "diastasisRecti", img: "/images/_SpecializedTherapies-images/DiastasisRectiCorrectionTherapy.jpeg" },
              { key: "homeVisitSpecialized", img: "/images/_SpecializedTherapies-images/HomeVisitPhysiotherapyAvailable.jpeg" },
            ].map((therapy) => (
              <Link key={therapy.key} to={`/specialized-therapies#${therapy.key}`}>
                <Card className="group overflow-hidden transition-shadow hover:shadow-md h-full">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={therapy.img}
                      alt={t(`specialTherapy.${therapy.key}`)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <h3 className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white leading-tight">
                      {t(`specialTherapy.${therapy.key}`)}
                    </h3>
                  </div>
                  <CardContent className="p-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">{t(`specialTherapy.${therapy.key}Desc`)}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-primary font-medium">
                      {t("cta.learnMore")}
                      <ChevronRight className="h-3 w-3" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/specialized-therapies">
              <Button variant="outline" className="gap-2">
                {t("cta.viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Holistic Approach Highlight */}
      <section className="bg-card py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 items-center md:grid-cols-2 lg:gap-12">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/_SpecializedTherapies-images/Holistic_Approach_Healing.jpeg"
                alt={t("holistic.title")}
                className="h-64 w-full object-cover md:h-80 lg:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>
            <div className="space-y-5">
              <Badge variant="secondary" className="text-xs">{lang === "hi" ? "समग्र दृष्टिकोण" : "Holistic Approach"}</Badge>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl leading-tight">
                {t("holistic.title")}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("holistic.line1")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("holistic.line2")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("holistic.line3")}</p>
              <Link to="/specialized-therapies#holisticHealing">
                <Button className="gap-2 mt-2">
                  {t("holistic.cta")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mind-Body Balance Highlight */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 items-center md:grid-cols-2 lg:gap-12">
            <div className="space-y-5 md:order-2">
              <Badge variant="secondary" className="text-xs">
                <Brain className="h-3 w-3 mr-1" />
                {lang === "hi" ? "मन-शरीर संतुलन" : "Mind-Body Balance"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl leading-tight">
                {t("mindBody.title")}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("mindBody.line1")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("mindBody.line2")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("mindBody.line3")}</p>
              <Link to="/specialized-therapies#mindBody">
                <Button className="gap-2 mt-2">
                  {t("mindBody.cta")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-lg md:order-1">
              <img
                src="/images/_SpecializedTherapies-images/MindBodyBalanceRelaxationTherapy.jpeg"
                alt={t("mindBody.title")}
                className="h-64 w-full object-cover md:h-80 lg:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black/30 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Diastasis Recti Highlight */}
      <section className="bg-card py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 items-center md:grid-cols-2 lg:gap-12">
            <div className="relative rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/images/_SpecializedTherapies-images/DiastasisRectiCorrectionTherapy.jpeg"
                alt={t("diastasis.title")}
                className="h-64 w-full object-cover md:h-80 lg:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>
            <div className="space-y-5">
              <Badge variant="secondary" className="text-xs">
                <Baby className="h-3 w-3 mr-1" />
                {lang === "hi" ? "प्रसवोत्तर देखभाल" : "Post-Pregnancy Care"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl leading-tight">
                {t("diastasis.title")}
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("diastasis.line1")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("diastasis.line2")}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{t("diastasis.line3")}</p>
              <Link to="/specialized-therapies#diastasisRecti">
                <Button className="gap-2 mt-2">
                  {t("diastasis.cta")}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Conditions Treated Preview */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.conditions")} subtitle={t("section.conditionsSubtitle")} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {conditionsData.map((condition) => (
              <Card key={condition.en} className="group overflow-hidden transition-shadow hover:shadow-md">
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={condition.img}
                    alt={lang === "hi" ? condition.hi : condition.en}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white">
                    {lang === "hi" ? condition.hi : condition.en}
                  </h3>
                </div>
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground line-clamp-1">{lang === "hi" ? condition.descHi : condition.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/conditions">
              <Button variant="outline" className="gap-2">
                {t("cta.viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-card py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.whyChooseUs")} subtitle={t("section.whyChooseUsSubtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { key: "experience", icon: Award },
              { key: "advanced", icon: Zap },
              { key: "homeVisit", icon: HomeIcon },
              { key: "affordable", icon: Heart },
              { key: "personalized", icon: Target },
              { key: "qualified", icon: Shield },
              { key: "allDays", icon: Calendar },
              { key: "evidence", icon: CheckCircle },
            ].map((item) => (
              <Card key={item.key} className="transition-shadow hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-3">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold">{t(`why.${item.key}`)}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{t(`why.${item.key}Desc`)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dry Needling Spotlight */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <Badge variant="secondary" className="mb-3">
                {lang === "hi" ? "विशेष उपचार" : "Featured Therapy"}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{t("section.dryNeedling")}</h2>
              <p className="mt-3 text-muted-foreground">{t("dryNeedling.goal")}</p>
              <div className="mt-6 space-y-3">
                {["benefit1", "benefit2", "benefit3"].map((key) => (
                  <div key={key} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-sm">{t(`dryNeedling.${key}`)}</span>
                  </div>
                ))}
              </div>
              <Button
                className="mt-6 gap-2"
                onClick={() => openWhatsApp(buildServiceEnquiryMessage(t("service.dryNeedling"), lang))}
              >
                {t("cta.enquireNow")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div>
              <img
                src="/dry-needling-detail.webp"
                alt="Dry Needling Therapy"
                className="rounded-2xl w-full h-64 md:h-80 object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="bg-card py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.process")} subtitle={t("section.processSubtitle")} />
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-border" />
            <div className="grid gap-6 md:grid-cols-5">
              {["step1", "step2", "step3", "step4", "step5"].map((step, i) => (
                <div key={step} className="relative flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg mb-3">
                    {i + 1}
                  </div>
                  <h3 className="text-sm font-semibold">{t(`process.${step}`)}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{t(`process.${step}Desc`)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TherapyInActionSection showViewAll />

      <VideoTestimonialsSection showViewAll />

      {/* Testimonials */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.testimonials")} subtitle={t("section.testimonialsSubtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item, i) => (
              <Card key={i}>
                <CardContent className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: item.rating }).map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic">
                    "{lang === "hi" ? item.textHi : item.text}"
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">
                        {(lang === "hi" ? item.nameHi : item.name).charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{lang === "hi" ? item.nameHi : item.name}</p>
                      <p className="text-xs text-muted-foreground">{lang === "hi" ? item.conditionHi : item.condition}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/testimonials">
              <Button variant="outline" className="gap-2">
                {t("cta.viewAll")}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Clinic */}
      <section className="bg-card py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            title={lang === "hi" ? "हमारा क्लिनिक" : "Our Clinic"}
            subtitle={lang === "hi" ? "आधुनिक सुविधाओं से लैस" : "Equipped with modern facilities"}
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { src: "/images/clinic-images/clinic-image1.jpeg", alt: "Narayana Physio Care clinic interior in Sector 109 Gurugram" },
              { src: "/images/clinic-images/our-clinic2.jpeg", alt: "Physiotherapy treatment room with modern equipment in Gurugram" },
              { src: "/images/clinic-images/our-clinic3.jpeg", alt: "Advanced physiotherapy equipment at Narayana Physio Care" },
              { src: "/images/clinic-images/our-clinic4.jpeg", alt: "Patient treatment area at physiotherapy clinic Gurugram" },
              { src: "/images/clinic-images/our-clinic-5.jpeg", alt: "Rehabilitation facility at Narayana Physio Care Sector 109" },
              { src: "/images/clinic-images/our-clinic-6.jpeg", alt: "Clean and modern physiotherapy clinic in Gurgaon" },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                className="rounded-xl h-40 md:h-52 w-full object-cover"
                loading="lazy"
              />
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link to="/about">
              <Button variant="outline" className="gap-2">
                {lang === "hi" ? "और जानें" : "Learn More About Us"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clinic Location */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.locations")} subtitle={t("section.locationsSubtitle")} />
          <Card className="mx-auto max-w-2xl overflow-hidden">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{t("location.atsKocoon")}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t("location.atsKocoonAddr")}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{t("timing.days")} | {t("timing.morning")} | {t("timing.evening")}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href="https://maps.app.goo.gl/7BZsuhMvPhuTnF7G6"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm" className="gap-1.5">
                        <Navigation className="h-3.5 w-3.5" />
                        {t("cta.getDirections")}
                      </Button>
                    </a>
                    <a href="tel:9871001508">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <Phone className="h-3.5 w-3.5" />
                        {t("cta.callNow")}
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Doctor Preview */}
      <section className="bg-card py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.about")} subtitle={t("section.aboutSubtitle")} />
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div className="relative">
              <img
                src="/images/dr-anju2.jpeg"
                alt={t("doctor.name")}
                className="rounded-2xl w-full h-72 md:h-96 object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-xl font-bold">{t("doctor.name")}</h3>
              <p className="mt-1 text-primary font-medium">{t("doctor.qualifications")}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t("doctor.registration")}</p>
              <div className="mt-4 space-y-3">
                {[
                  t("doctor.experienceDetail"),
                  lang === "hi" ? "ऑर्थोपेडिक फिजियोथेरेपी में विशेषज्ञता" : "Specialization in Orthopedic Physiotherapy",
                  lang === "hi" ? "उन्नत मैनुअल थेरेपी तकनीकों में प्रशिक्षित" : "Trained in advanced manual therapy techniques",
                  lang === "hi" ? "साक्ष्य-आधारित उपचार दृष्टिकोण" : "Evidence-based treatment approach",
                ].map((item) => (
                  <div key={item} className="flex gap-2">
                    <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/about">
                  <Button variant="outline" className="gap-2">
                    {t("cta.learnMore")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.faq")} subtitle={t("section.faqSubtitle")} />
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-sm">
                    {lang === "hi" ? faq.qHi : faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {lang === "hi" ? faq.aHi : faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Health Tips Preview */}
      <section className="bg-card py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title={t("section.tips")} subtitle={t("section.tipsSubtitle")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: lang === "hi" ? "सही पोस्चर के 5 नियम" : "5 Rules for Correct Posture", img: "/tip-posture.webp" },
              { title: lang === "hi" ? "कमर दर्द से बचने के घरेलू उपाय" : "Home Remedies to Prevent Back Pain", img: "/tip-back-pain.webp" },
              { title: lang === "hi" ? "घुटने मजबूत करने के व्यायाम" : "Exercises to Strengthen Knees", img: "/tip-knee-exercise.webp" },
            ].map((tip, i) => (
              <Card key={i} className="group overflow-hidden">
                <div className="h-40 overflow-hidden">
                  <img
                    src={tip.img}
                    alt={tip.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="text-sm font-semibold">{tip.title}</h3>
                  <Link to="/tips" className="mt-2 inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline">
                    {t("cta.learnMore")}
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="bg-primary py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
            {t("cta.startRecovery")}
          </h2>
          <p className="mt-3 text-primary-foreground/80 max-w-md mx-auto">
            {lang === "hi"
              ? "अभी अपॉइंटमेंट बुक करें और दर्द-मुक्त जीवन की ओर पहला कदम उठाएं"
              : "Book your appointment today and take the first step towards a pain-free life"}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/contact">
              <Button variant="secondary" size="lg" className="gap-2">
                <Calendar className="h-4 w-4" />
                {t("cta.bookAppointment")}
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() =>
                openWhatsApp(
                  lang === "hi"
                    ? "नमस्ते, मुझे अपॉइंटमेंट बुक करना है।"
                    : "Hello, I would like to book an appointment."
                )
              }
            >
              {t("cta.whatsappUs")}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> 9871001508</span>
            <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> 7011389138</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {t("timing.days")}</span>
          </div>
        </div>
      </section>

      {/* Service Areas - Local SEO */}
      <section className="py-12 md:py-16 bg-card">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader
            title={lang === "hi" ? "हमारे सेवा क्षेत्र" : "Areas We Serve in Gurugram"}
            subtitle={lang === "hi" ? "पूरे गुरुग्राम में क्लिनिक और होम विजिट फिजियोथेरेपी उपलब्ध" : "Clinic & home visit physiotherapy available across all Gurugram areas"}
          />
          <p className="text-center text-sm text-muted-foreground max-w-3xl mx-auto mb-8">
            {lang === "hi"
              ? "नारायणा फिजियो केयर गुरुग्राम के सभी क्षेत्रों में विशेषज्ञ फिजियोथेरेपी सेवा प्रदान करता है। हमारा क्लिनिक सेक्टर 109 में स्थित है और होम विजिट पूरे शहर में उपलब्ध है।"
              : "Narayana Physio Care provides expert physiotherapy services across all areas of Gurugram. Our clinic is located in Sector 109 with home visit physiotherapy available city-wide for patients who need treatment at their doorstep."}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "Sector 109", "Palam Vihar", "Dwarka Expressway", "Sector 108",
              "Sector 110", "Sector 111", "Sector 112", "Sector 113",
              "Sohna Road", "Golf Course Road", "Golf Course Extension",
              "South City", "Sushant Lok", "DLF Phase 1-5", "Manesar",
              "Sector 56-57", "Sector 45-46", "MG Road", "Udyog Vihar",
              "Huda City Centre", "Nirvana Country", "Vatika", "New Gurugram",
              "Sector 82-85", "Sector 65-70", "Badshahpur",
            ].map((area) => (
              <Badge key={area} variant="outline" className="text-xs px-3 py-1.5">
                <MapPin className="h-3 w-3 mr-1" />
                {area}
              </Badge>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
