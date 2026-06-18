import { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  PenTool,
  FileText,
  Award,
  Clock,
  Users,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Star,
  BookMarked,
  AlignLeft,
  Menu,
  X,
  Calendar,
  MapPin,
  Phone,
  Heart,
  ArrowRight,
  Quote,
} from 'lucide-react';

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Subjects', href: '#subjects' },
    { label: 'Class Times', href: '#class-times' },
    { label: 'Meet Your Tutor', href: '#tutor' },
    { label: 'Why Choose Us', href: '#why-choose' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-sm border-b border-neutral-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16 lg:h-20">
        <a href="#" className="flex items-center gap-2.5 group">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-500 ${
              scrolled
                ? 'bg-secondary-500 text-white'
                : 'bg-primary-400/20 text-primary-300'
            }`}
          >
            <GraduationCap size={20} />
          </div>
          <span
            className={`font-display font-semibold text-lg tracking-tight transition-colors duration-500 ${
              scrolled ? 'text-neutral-900' : 'text-white'
            }`}
          >
            Cassi Tuition
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors duration-300 hover:text-primary-500 ${
                scrolled ? 'text-neutral-600' : 'text-neutral-300'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary-500 text-white text-sm font-semibold rounded-full hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25"
          >
            Enrol Now
            <ChevronRight size={14} />
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? 'text-neutral-700' : 'text-white'
          }`}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-neutral-100 shadow-xl">
          <div className="section-container py-4 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-neutral-700 hover:text-primary-600 hover:bg-primary-50 rounded-lg text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 mx-4 text-center px-5 py-3 bg-primary-500 text-white text-sm font-semibold rounded-full hover:bg-primary-600 transition-colors"
            >
              Enrol Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero-gradient noise-bg relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/3 left-1/6 w-72 h-72 bg-primary-500/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="section-container relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          <div className="opacity-0 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-400/10 border border-primary-400/20 mb-8">
              <Star size={14} className="text-primary-400" />
              <span className="text-primary-300 text-xs font-medium tracking-wide uppercase">
                Ofsted Outstanding Teacher
              </span>
            </div>
          </div>

          <h1 className="opacity-0 animate-fade-up-delay-1 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] text-white mb-6">
            Cassi Tuition{' '}
            <span className="text-gradient-gold">Academy</span>
          </h1>

          <p className="opacity-0 animate-fade-up-delay-2 text-lg sm:text-xl text-neutral-400 leading-relaxed mb-4 font-light">
            Building Confidence &bull; Inspiring Success
          </p>

          <p className="opacity-0 animate-fade-up-delay-2 text-base text-neutral-500 leading-relaxed mb-10 max-w-xl">
            Expert English tuition for academic excellence and exam success. Personalised learning with a proven track record of outstanding results.
          </p>

          <div className="opacity-0 animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4">
            <a
              href="#subjects"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-400 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 group"
            >
              Explore Subjects
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#class-times"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 text-white font-semibold rounded-full border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              Class Times
            </a>
          </div>

          <div className="opacity-0 animate-fade-up-delay-3 mt-14 flex items-center gap-6 text-neutral-500 text-sm">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-success-400" />
              <span>DBS Checked</span>
            </div>
            <div className="w-px h-4 bg-neutral-700" />
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-secondary-400" />
              <span>25+ Years Experience</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-50 to-transparent" />
    </section>
  );
}

const subjects = [
  {
    icon: BookOpen,
    title: '11+ English',
    description: 'Comprehensive preparation for grammar school entrance exams, covering comprehension, vocabulary, and verbal reasoning.',
    color: 'primary',
  },
  {
    icon: PenTool,
    title: 'Creative Writing',
    description: 'Develop expressive, imaginative writing skills with structured techniques for narrative, descriptive, and persuasive tasks.',
    color: 'secondary',
  },
  {
    icon: FileText,
    title: 'GCSE English',
    subtitle: 'Language & Literature',
    description: 'Targeted support for both Language and Literature papers — analysis, comparison, and exam technique mastery.',
    color: 'success',
  },
  {
    icon: BookMarked,
    title: 'A Level English',
    description: 'Advanced literary analysis and critical essay writing for A Level English Literature and Language courses.',
    color: 'accent',
  },
];

function Subjects() {
  const { ref, isVisible } = useInView();

  const colorMap: Record<string, { bg: string; icon: string; border: string; text: string }> = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'bg-primary-100 text-primary-600',
      border: 'border-primary-200',
      text: 'text-primary-600',
    },
    secondary: {
      bg: 'bg-secondary-50',
      icon: 'bg-secondary-100 text-secondary-600',
      border: 'border-secondary-200',
      text: 'text-secondary-600',
    },
    success: {
      bg: 'bg-success-50',
      icon: 'bg-success-100 text-success-600',
      border: 'border-success-200',
      text: 'text-success-600',
    },
    accent: {
      bg: 'bg-accent-50',
      icon: 'bg-accent-100 text-accent-600',
      border: 'border-accent-200',
      text: 'text-accent-600',
    },
  };

  return (
    <section id="subjects" className="py-24 lg:py-32 bg-neutral-50">
      <div ref={ref} className="section-container">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-100 text-secondary-700 text-xs font-medium mb-4">
            <AlignLeft size={12} />
            Our Subjects
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Expert English Tuition
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From 11+ preparation to A Level mastery, we provide focused, expert-led tuition tailored to every stage of your academic journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((subject, i) => {
            const Icon = subject.icon;
            const colors = colorMap[subject.color];
            return (
              <div
                key={subject.title}
                className={`group relative rounded-2xl bg-white border border-neutral-100 p-8 hover:shadow-xl hover:shadow-neutral-200/40 hover:-translate-y-1 transition-all duration-500 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isVisible ? `${i * 100}ms` : '0ms' }}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${colors.icon} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-neutral-900 mb-1">
                  {subject.title}
                </h3>
                {subject.subtitle && (
                  <p className={`text-xs font-medium ${colors.text} mb-3`}>
                    {subject.subtitle}
                  </p>
                )}
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {subject.description}
                </p>
                <div
                  className={`absolute bottom-0 left-6 right-6 h-0.5 rounded-full ${colors.bg.replace('50', '400')} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ClassTimes() {
  const { ref, isVisible } = useInView();

  const classes = [
    {
      day: 'Saturday',
      label: 'Morning',
      time: '9:30 am – 12:30 pm',
      icon: ' morning',
    },
    {
      day: 'Wednesday',
      label: 'Evening',
      time: '5:00 pm – 7:30 pm',
      icon: 'evening',
    },
  ];

  return (
    <section id="class-times" className="py-24 lg:py-32 bg-white">
      <div ref={ref} className="section-container">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium mb-4">
            <Calendar size={12} />
            Class Times
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            When We Learn
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Small classes. Big impact. Join a focused group where every student gets the attention they deserve.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {classes.map((cls, i) => (
            <div
              key={cls.day}
              className={`group relative rounded-2xl border border-neutral-100 bg-gradient-to-br from-white to-neutral-50 p-8 hover:shadow-xl hover:shadow-neutral-200/40 hover:-translate-y-1 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : '0ms' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Calendar size={22} />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-neutral-900">
                    {cls.day} {cls.label}
                  </p>
                </div>
              </div>
              <p className="text-2xl sm:text-3xl font-display font-bold text-neutral-900 mb-1">
                {cls.time}
              </p>
              <p className="text-neutral-500 text-sm">Max 8 students per class</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-10 text-center transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white text-sm font-semibold rounded-full hover:bg-primary-600 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25 group"
          >
            Book a Place
            <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

function MeetYourTutor() {
  const { ref, isVisible } = useInView();

  const credentials = [
    { icon: Award, text: 'Ofsted Outstanding Teacher' },
    { icon: Clock, text: '25+ Years Teaching Experience' },
    { icon: GraduationCap, text: 'Lecturer at Kingston College' },
    { icon: FileText, text: 'GCSE English Specialist' },
    { icon: BookOpen, text: '11+ Preparation Expert' },
  ];

  return (
    <section id="tutor" className="py-24 lg:py-32 bg-neutral-50">
      <div ref={ref} className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-secondary-100 to-secondary-200 overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 rounded-full bg-secondary-300/50 flex items-center justify-center mx-auto mb-4">
                      <GraduationCap size={40} className="text-secondary-700" />
                    </div>
                    <p className="font-display text-2xl font-bold text-secondary-800">Fatima</p>
                    <p className="text-secondary-600 text-sm mt-1">Your Tutor</p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-200/40 rounded-full blur-2xl" />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary-300/30 rounded-full blur-2xl" />
              </div>
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-3xl border-2 border-secondary-200/40 -z-10" />
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-100 text-secondary-700 text-xs font-medium mb-4">
              <Heart size={12} />
              Meet Your Tutor
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4 leading-tight">
              Fatima
            </h2>
            <p className="text-neutral-500 text-lg leading-relaxed mb-8">
              Passionate about helping students reach their full potential, Fatima brings decades of expertise and a genuine love of teaching to every session.
            </p>

            <div className="space-y-3 mb-8">
              {credentials.map((cred, i) => {
                const Icon = cred.icon;
                return (
                  <div
                    key={cred.text}
                    className={`flex items-center gap-3 p-3 rounded-xl bg-white border border-neutral-100 hover:border-secondary-200 transition-all duration-500 ${
                      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                    }`}
                    style={{ transitionDelay: isVisible ? `${400 + i * 80}ms` : '0ms' }}
                  >
                    <div className="w-9 h-9 rounded-lg bg-secondary-100 text-secondary-600 flex items-center justify-center shrink-0">
                      <Icon size={16} />
                    </div>
                    <span className="text-neutral-700 text-sm font-medium">{cred.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-primary-50 border border-primary-100">
              <p className="text-primary-800 text-sm font-medium italic leading-relaxed">
                &ldquo;Passionate about helping students reach their full potential.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    icon: Award,
    title: 'Ofsted Outstanding Teacher',
    description: 'Proven excellence in teaching and student achievement',
  },
  {
    icon: Clock,
    title: '25+ Years Experience',
    description: 'Deep classroom and exam expertise',
  },
  {
    icon: Users,
    title: 'Small Group Learning',
    description: 'Max 8 students per class for focused attention',
  },
  {
    icon: MessageSquare,
    title: 'Personalised Feedback',
    description: 'Detailed marking and progress tracking',
  },
  {
    icon: ShieldCheck,
    title: 'Confidence & Exam Technique',
    description: 'Builds exam strategies and confidence',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Trusted',
    description: 'DBS checked and fully insured',
  },
];

function WhyChoose() {
  const { ref, isVisible } = useInView();

  return (
    <section id="why-choose" className="py-24 lg:py-32 bg-white">
      <div ref={ref} className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium mb-4">
              <Star size={12} />
              Why Choose Us
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-6 leading-tight">
              Why Choose Cassi Tuition Academy?
            </h2>
            <p className="text-neutral-500 text-lg leading-relaxed mb-8">
              With over 25 years of classroom expertise and an Ofsted Outstanding
              rating, we deliver results through proven methods, personal
              attention, and genuine care for every student.
            </p>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary-50 border border-secondary-100">
              <div className="w-12 h-12 rounded-full bg-secondary-100 flex items-center justify-center shrink-0">
                <GraduationCap size={22} className="text-secondary-600" />
              </div>
              <div>
                <p className="font-semibold text-neutral-900 text-sm">Proven Track Record</p>
                <p className="text-neutral-500 text-xs">Students consistently achieve their target grades and beyond</p>
              </div>
            </div>
          </div>

          <div
            className={`grid sm:grid-cols-2 gap-4 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`group p-6 rounded-xl border border-neutral-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all duration-500 ${
                    i === features.length - 1 && features.length % 2 !== 0
                      ? 'sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]'
                      : ''
                  }`}
                  style={{ transitionDelay: isVisible ? `${i * 80}ms` : '0ms' }}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-neutral-900 text-sm mb-1">
                    {feat.title}
                  </h3>
                  <p className="text-neutral-500 text-xs leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pathways() {
  const { ref, isVisible } = useInView();

  const steps = [
    {
      title: '11+ Preparation',
      description: 'Strong foundation for top schools',
      color: 'primary',
    },
    {
      title: 'GCSE English',
      description: 'Build skills',
      color: 'secondary',
    },
    {
      title: 'A Level English',
      description: 'Excel',
      color: 'success',
    },
    {
      title: 'University & Beyond',
      description: 'Achieve ambitions',
      color: 'accent',
    },
  ];

  const stepColors: Record<string, string> = {
    primary: 'from-primary-400 to-primary-500',
    secondary: 'from-secondary-400 to-secondary-500',
    success: 'from-success-400 to-success-500',
    accent: 'from-primary-400 to-accent-500',
  };

  return (
    <section className="py-24 lg:py-32 bg-neutral-50">
      <div ref={ref} className="section-container">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success-100 text-success-700 text-xs font-medium mb-4">
            <ArrowRight size={12} />
            Pathways to Success
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Your Academic Journey
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A clear progression from strong foundations to achieving your ambitions. Every step builds on the last.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-200 -translate-y-1/2 hidden sm:block" />
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-neutral-200 -translate-x-1/2 sm:hidden" />

          <div className="grid sm:grid-cols-4 gap-8 sm:gap-4 relative">
            {steps.map((step, i) => (
              <div
                key={step.title}
                className={`flex flex-col items-center text-center transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isVisible ? `${i * 150}ms` : '0ms' }}
              >
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${stepColors[step.color]} text-white flex items-center justify-center font-display font-bold text-lg shadow-lg mb-4 relative z-10`}>
                  {i + 1}
                </div>
                <h3 className="font-display text-base font-semibold text-neutral-900 mb-1">
                  {step.title}
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { ref, isVisible } = useInView();

  const testimonials = [
    {
      quote: 'My daughter went from struggling to confident in just a few months. Fatima really understands how to bring out the best in each child.',
      name: 'Parent of Year 5 Student',
    },
    {
      quote: 'The small class sizes make such a difference — my son actually gets the attention he needs. His GCSE results were outstanding.',
      name: 'Parent of GCSE Student',
    },
    {
      quote: 'Fatima\'s passion for English is infectious. My daughter now reads for pleasure and her writing has transformed.',
      name: 'Parent of Year 6 Student',
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div ref={ref} className="section-container">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-xs font-medium mb-4">
            <Quote size={12} />
            What Parents Say
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Trusted by Families
          </h2>
          <p className="text-neutral-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Hear from parents who have seen their children grow in confidence and achieve outstanding results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`group rounded-2xl border border-neutral-100 bg-white p-8 hover:shadow-xl hover:shadow-neutral-200/40 hover:-translate-y-1 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : '0ms' }}
            >
              <Quote size={24} className="text-primary-200 mb-4" />
              <p className="text-neutral-700 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                  <Users size={14} className="text-primary-600" />
                </div>
                <span className="text-neutral-600 text-xs font-medium">{t.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { ref, isVisible } = useInView();

  return (
    <section id="contact" className="py-24 lg:py-32 bg-neutral-50">
      <div ref={ref} className="section-container">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-neutral-500 text-lg max-w-xl mx-auto leading-relaxed">
            Helping students build confidence. Reach out to enrol or ask any questions.
          </p>
        </div>

        <div
          className={`relative rounded-3xl overflow-hidden transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="hero-gradient noise-bg" />
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-900/80 to-neutral-900/90" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500/10 rounded-full blur-[80px]" />

          <div className="relative z-10 px-8 sm:px-16 py-16 sm:py-20">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight">
                  Ready to Start Your Journey?
                </h3>
                <p className="text-neutral-400 text-base leading-relaxed">
                  Join Cassi Tuition Academy and build the confidence and skills needed to excel in English.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="w-11 h-11 rounded-lg bg-primary-500/20 text-primary-400 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-xs mb-0.5">Area</p>
                    <p className="text-white font-semibold text-sm">New Malden</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="w-11 h-11 rounded-lg bg-secondary-500/20 text-secondary-400 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-400 text-xs mb-0.5">Phone</p>
                    <a href="tel:07966006208" className="text-white font-semibold text-sm hover:text-primary-400 transition-colors">
                      07966 006208
                    </a>
                  </div>
                </div>

                <a
                  href="tel:07966006208"
                  className="inline-flex items-center justify-center gap-2 w-full px-8 py-4 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-400 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 group"
                >
                  Call to Enrol
                  <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex items-center justify-center gap-2 text-neutral-500 text-sm">
              <Heart size={14} className="text-primary-400" />
              <span>Helping students build confidence.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="section-container py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-secondary-500 text-white flex items-center justify-center">
              <GraduationCap size={16} />
            </div>
            <span className="font-display font-semibold text-white">
              Cassi Tuition Academy
            </span>
          </div>
          <p className="text-neutral-500 text-sm text-center">
            &copy; {new Date().getFullYear()} Cassi Tuition Academy. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-neutral-500 text-sm">
            <ShieldCheck size={14} className="text-success-500" />
            <span>DBS Checked &amp; Fully Insured</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="font-body">
      <Navbar />
      <Hero />
      <Subjects />
      <ClassTimes />
      <MeetYourTutor />
      <WhyChoose />
      <Pathways />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
