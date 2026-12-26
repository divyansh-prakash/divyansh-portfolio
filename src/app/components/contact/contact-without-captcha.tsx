"use client";

import emailjs from "@emailjs/browser";
import React, { useState } from "react";
import { TbMailForward } from "react-icons/tb";
import { toast } from "react-toastify";
import { isValidEmail } from "@/../utils/check-email";
import { personalData } from "@/../utils/Data/PersonalData";
import { User, Mail, MessageSquare } from "lucide-react";

const ContactWithoutCaptcha = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState({
    email: false,
    required: false,
  });
  const [isLoading, setIsLoading] = useState(false);

  const checkRequired = () => {
    if (input.email && input.message && input.name) {
      setError({ ...error, required: false });
    }
  };

  const handleSendMail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!input.email || !input.message || !input.name) {
      setError({ ...error, required: true });
      return;
    } else if (error.email) {
      return;
    } else {
      setError({ ...error, required: false });
    }

    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
    const options = {
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
    };

    const templateParams = {
      from_name: input.name,
      email: input.email,
      message: `${input.message} \nEmail: ${input.email}`,
    };

    try {
      setIsLoading(true);
      const res = await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        options,
      );

      if (res.status === 200) {
        toast.success("Message sent successfully!");
        setIsLoading(false);
        setInput({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch (error: unknown) {
      setIsLoading(false);
      // EmailJS rejects with { status, text } or a string, not an Error.
      console.error("Contact form failed to send:", error);
      toast.error(
        `Your message could not be sent. Please email me at ${personalData.email} instead.`,
      );
    }
  };

  return (
    <div className="panel relative group p-6 lg:p-8 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-3xl ">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Send a Message
          </h3>
          <p className="text-slate-400 text-sm">
            I'll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Name Field */}
          <div className="flex flex-col gap-2 group/input">
            <label
              htmlFor="contact-name"
              className="text-sm font-semibold text-slate-400 flex items-center gap-2 group-focus-within/input:text-red-500 transition-colors"
            >
              <User className="w-4 h-4" />
              Your Name
            </label>
            <input
              id="contact-name"
              className="bg-white/5 w-full border border-white/10 rounded-2xl focus:border-red-500/50 focus:bg-white/10 ring-0 outline-0 transition-all duration-300 px-4 py-3 text-white placeholder:text-slate-600"
              type="text"
              placeholder="John Doe"
              maxLength={100}
              required={true}
              onChange={(e) => setInput({ ...input, name: e.target.value })}
              onBlur={checkRequired}
              value={input.name}
            />
          </div>

          {/* Email Field */}
          <div className="flex flex-col gap-2 group/input">
            <label
              htmlFor="contact-email"
              className="text-sm font-semibold text-slate-400 flex items-center gap-2 group-focus-within/input:text-red-500 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Your Email
            </label>
            <input
              id="contact-email"
              className={`bg-white/5 w-full border rounded-2xl focus:bg-white/10 ring-0 outline-0 transition-all duration-300 px-4 py-3 text-white placeholder:text-slate-600 ${error.email ? "border-red-500/50" : "border-white/10 focus:border-red-500/50"}`}
              type="email"
              placeholder="john@example.com"
              maxLength={100}
              required={true}
              value={input.email}
              onChange={(e) => setInput({ ...input, email: e.target.value })}
              onBlur={() => {
                checkRequired();
                setError({ ...error, email: !isValidEmail(input.email) });
              }}
            />
            {error.email && (
              <p className="text-xs text-red-500 ml-1">
                Please provide a valid email address.
              </p>
            )}
          </div>

          {/* Message Field */}
          <div className="sm:col-span-2 flex flex-col gap-2 group/input">
            <label
              htmlFor="contact-message"
              className="text-sm font-semibold text-slate-400 flex items-center gap-2 group-focus-within/input:text-red-500 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Your Message
            </label>
            <textarea
              id="contact-message"
              className="bg-white/5 w-full border border-white/10 rounded-2xl focus:border-red-500/50 focus:bg-white/10 ring-0 outline-0 transition-all duration-300 px-4 py-3 text-white placeholder:text-slate-600 resize-none"
              placeholder="Tell me about your project..."
              maxLength={500}
              name="message"
              required={true}
              onChange={(e) => setInput({ ...input, message: e.target.value })}
              onBlur={checkRequired}
              rows={4}
              value={input.message}
            />
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2">
            {error.required && (
              <p className="text-sm text-red-500 text-center font-medium">
                Oops! Looks like some fields are still empty.
              </p>
            )}

            <button
              className="action action-main relative group/btn overflow-hidden rounded-2xl bg-gradient-to-r from-red-600 to-red-900 p-[1px] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              onClick={handleSendMail}
              disabled={isLoading}
            >
              <div className="relative flex items-center justify-center gap-2 bg-ground group-hover/btn:bg-transparent transition-all rounded-[15px] px-8 py-3.5 text-white font-bold uppercase tracking-widest text-sm">
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    Send Message
                    <TbMailForward className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactWithoutCaptcha;
