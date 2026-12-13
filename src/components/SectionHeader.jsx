import { motion } from "framer-motion";

export default function SectionHeader({
  title,
  titleAction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 sm:mb-10"
    >
      <div className="flex items-center gap-3">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold tracking-tight text-slate-900">
          {title}
        </h2>
        {titleAction}
      </div>
      <div className="header-line mt-4 h-[2px] w-full rounded-full bg-gradient-to-r from-violet-400/80 via-sky-300/70 via-60% to-violet-300/10 shadow-[0_1px_0_rgba(255,255,255,0.8),0_2px_8px_rgba(99,102,241,0.25)]" />
    </motion.div>
  );
}
