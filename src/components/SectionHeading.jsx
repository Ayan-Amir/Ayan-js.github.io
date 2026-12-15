function SectionHeading({ eyebrow, title, intro, align = 'left' }) {
  const centered = align === 'center';
  return (
    <div className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start'}`}>
      <span className="section-eyebrow eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
        {eyebrow}
      </span>
      <h2 className="section-title font-display mt-5 max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight text-white md:text-5xl lg:text-6xl light:text-slate-900">
        {title}
      </h2>
      {intro && (
        <p className={`section-intro mt-5 max-w-2xl text-base text-slate-400 md:text-lg light:text-slate-600 ${centered ? 'mx-auto' : ''}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
