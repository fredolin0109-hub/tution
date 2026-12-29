import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  FlaskConical,
  Languages,
  Layers,
  MessageSquare,
} from 'lucide-react';
import { COURSES } from '../data/siteData';
import { scrollToSection } from '../hooks/useActiveSection';

const COURSE_ICONS = {
  calculator: Calculator,
  bookOpen: BookOpen,
  languages: Languages,
  flask: FlaskConical,
  layers: Layers,
};

export default function Courses({ onSelectCourse }) {
  const handleEnquire = (subjectValue) => {
    if (onSelectCourse) {
      onSelectCourse(subjectValue);
    }
    scrollToSection('contact');
  };

  return (
    <section
      id="courses"
      className="relative border-t border-white/5 bg-[#071B3A] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FACC15] sm:text-sm">
            Academic Programs
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Explore Our Courses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Structured, concept-driven coaching tailored to school syllabi so
            students master fundamentals and excel confidently in every subject.
          </p>
        </motion.div>

        {/* Course cards grid (5 subjects + balanced guidance CTA card) */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, index) => {
            const Icon = COURSE_ICONS[course.icon] || BookOpen;
            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                  ease: 'easeOut',
                }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-3xl border border-white/10 bg-[#132E55] p-7 shadow-card transition-colors duration-300 hover:border-[#FACC15]/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071B3A] text-[#FACC15] ring-1 ring-[#FACC15]/25 transition-colors duration-300 group-hover:bg-[#FACC15] group-hover:text-[#071B3A]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#102B55] px-3 py-1 text-xs font-semibold text-[#CBD5E1]">
                    School Coaching
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.95rem]">
                  {course.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#CBD5E1]">
                  {course.highlights.map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#FACC15]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => handleEnquire(course.subjectValue)}
                    className="inline-flex w-full items-center justify-between rounded-xl border border-[#FACC15]/35 bg-[#102B55] px-4 py-3 text-sm font-bold text-[#FACC15] transition-all duration-200 hover:bg-[#FACC15] hover:text-[#071B3A]"
                  >
                    <span>Enquire About {course.title}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}

          {/* 6th balanced guidance card */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
            className="flex flex-col justify-between rounded-3xl border border-[#FACC15]/40 bg-[#102B55] p-7 shadow-card"
          >
            <div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FACC15] text-[#071B3A] shadow-yellowGlow">
                <MessageSquare className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-white">
                Need Subject Guidance?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-[0.95rem]">
                Not sure which combination of subjects or batch schedule fits
                your child best? Share your child&apos;s class and goals, and we
                will guide you personally.
              </p>
            </div>

            <div className="pt-7">
              <button
                type="button"
                onClick={() => handleEnquire('All Subjects / Full Support')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3.5 text-sm font-bold text-[#071B3A] shadow-yellowGlow transition-colors duration-200 hover:bg-[#EAB308]"
              >
                <span>Talk to Us for Admissions</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
