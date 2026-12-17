import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Contact Us" };

export default async function ContactPage() {
  const { profile } = await getContent();
  const details = [
    { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: PhoneIcon, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPinIcon, label: "Location", value: profile.location, href: undefined },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact Us"
        description="Have a project, an opportunity or a question? Send a message and I'll get back to you soon."
      />

      <section className="mx-auto grid max-w-[1700px] gap-8 px-4 md:px-8 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {details.map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-900/5 text-neutral-900 dark:bg-white/10 dark:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{item.label}</p>
                  <p className="mt-1 font-medium text-neutral-900 dark:text-white">{item.value}</p>
                </div>
              </>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900">
                {content}
              </a>
            ) : (
              <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                {content}
              </div>
            );
          })}
        </div>

        <ContactForm email={profile.email} />
      </section>
    </>
  );
}