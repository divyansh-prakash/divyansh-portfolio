import { personalData } from "@/../utils/Data/PersonalData";
import Themed from "@/themes/Themed";
import { BiLogoLinkedin } from "react-icons/bi";
import { IoMdCall } from "react-icons/io";
import { MdAlternateEmail, MdLocationOn } from "react-icons/md";
import ContactWithoutCaptcha from "./contact-without-captcha";

const contacts = [
  {
    href: `mailto:${personalData.email}`,
    icon: MdAlternateEmail,
    label: "Email",
    value: personalData.email,
  },
  {
    href: `tel:${personalData.phone.replace(/\s/g, "")}`,
    icon: IoMdCall,
    label: "Phone",
    value: personalData.phone,
  },
  {
    href: personalData.linkedIn,
    icon: BiLogoLinkedin,
    label: "LinkedIn",
    value: "divyansh-prakash-sharma",
  },
  { icon: MdLocationOn, label: "Location", value: personalData.address },
];

const cardClasses =
  "panel flex flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4";

const ContactSection = () => (
  <section id="contact" className="relative py-10 lg:py-14">
    <div className="mb-8 px-4 text-center">
      <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
        <Themed
          base={
            <>
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent">
                Connect
              </span>
            </>
          }
          comic="Call for backup"
          cinema="Join the next mission"
        />
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-lg text-slate-400">
        Have a role or a project in mind? I&apos;d like to hear about it.
      </p>
    </div>

    <div className="mx-auto grid max-w-6xl gap-6 px-4 lg:grid-cols-[1.6fr_1fr]">
      <ContactWithoutCaptcha />
      <div className="flex flex-col gap-4">
        {contacts.map(({ href, icon: Icon, label, value }) => {
          const content = (
            <>
              <Icon className="h-6 w-6 shrink-0 text-red-500" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm text-slate-400">{label}</span>
                <span className="block break-words font-medium text-white">
                  {value}
                </span>
              </span>
            </>
          );
          return href ? (
            <a
              key={label}
              href={href}
              className={`${cardClasses} transition-colors hover:border-red-500/50`}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noreferrer",
              })}
            >
              {content}
            </a>
          ) : (
            <div key={label} className={cardClasses}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ContactSection;
