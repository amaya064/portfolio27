type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="fade-up mx-auto max-w-[1700px] px-4 md:px-8 pt-20 pb-12 text-center md:pt-28">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-900 md:text-5xl dark:text-white">
        {title}
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
    </header>
  );
}
