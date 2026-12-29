"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdCheckCircle, MdError } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import { useContactStore } from "@stores/contactStore";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import type { FormState } from "@stores/contactStore";

export default function ContactForm() {
  const { loading, status, sendEmail } = useContactStore();
  const { t } = useTranslation();

  const contactSchema = z.object({
    fullName: z
      .string()
      .min(
        2,
        t("contact.validation.full_name", "Please enter your full name")
      ),
    email: z
      .string()
      .email(
        t("contact.validation.email", "Please enter a valid email address")
      ),
    mobile: z
      .string()
      .regex(
        /^\d{10}$/,
        t("contact.validation.mobile", "Phone number must contain 10 digits")
      ),
    message: z
      .string()
      .min(
        10,
        t("contact.validation.message", "Message must be at least 10 characters")
      ),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormState>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ||
      process.env.VITE_EMAILJS_PUBLIC_KEY ||
      "";
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const onSubmit = async (data: FormState) => {
    if (loading) return;
    await sendEmail(data);
    reset();
  };

  const FieldError = ({ message }: { message?: string }) => (
    <div className="min-h-[20px] mt-1">
      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-1.5 text-destructive text-sm"
          >
            <MdError className="shrink-0" size={15} />
            <span>{message}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  const fieldClass = (hasError?: boolean) => `
    w-full bg-background/55 border rounded-xl px-4.5 py-4 text-base sm:text-lg
    text-foreground placeholder:text-muted-foreground
    transition-all duration-200 outline-none
    ${
      hasError
        ? "border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/30"
        : "border-border focus:border-primary focus:ring-2 focus:ring-primary/40 focus:ring-offset-2 focus:ring-offset-background"
    }
  `;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="mb-6 pb-4 border-b border-border flex items-center justify-between">
        <h3 className="text-2xl sm:text-3xl font-sans font-semibold text-foreground tracking-tight">
          {t("contact.transmission_log", "Send a Message")}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-fullName"
            className="block text-base font-medium text-foreground/95 mb-2"
          >
            {t("contact.labels.form.full_name", "Full Name / Organization")}
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.fullName}
            placeholder={t("contact.placeholders.name", "John Doe")}
            {...register("fullName")}
            className={fieldClass(!!errors.fullName)}
          />
          <FieldError message={errors.fullName?.message} />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-base font-medium text-foreground/95 mb-2"
          >
            {t("contact.labels.form.email", "Email")}
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            placeholder="name@example.com"
            {...register("email")}
            className={fieldClass(!!errors.email)}
          />
          <FieldError message={errors.email?.message} />
        </div>

        {/* Mobile */}
        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-base font-medium text-foreground/95 mb-2"
          >
            {t("contact.labels.form.mobile", "Phone Number (10 digits)")}
          </label>
          <input
            id="contact-mobile"
            type="tel"
            autoComplete="tel"
            aria-invalid={!!errors.mobile}
            placeholder="0901234567"
            {...register("mobile")}
            className={fieldClass(!!errors.mobile)}
          />
          <FieldError message={errors.mobile?.message} />
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-base font-medium text-foreground/95 mb-2"
          >
            {t("contact.labels.form.message_label", "Message")}
          </label>
          <textarea
            id="contact-message"
            rows={5}
            aria-invalid={!!errors.message}
            placeholder={t(
              "contact.labels.form.message",
              "Share a few details about the role, project scope, or timeline..."
            )}
            {...register("message")}
            className={`${fieldClass(!!errors.message)} resize-y min-h-40`}
          />
          <FieldError message={errors.message?.message} />
        </div>
      </div>

      {/* Status + Submit Button */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-5 pt-2">
        <div className="min-h-[24px]">
          {status === "success" && (
            <p className="flex items-center gap-2 text-primary text-base font-medium">
              <MdCheckCircle className="size-5 shrink-0" />
              <span>{t("contact.alerts.success")}</span>
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-destructive text-base font-medium">
              <MdError className="size-5 shrink-0" />
              <span>{t("contact.alerts.error")}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base tracking-wide transition-all duration-300 hover:opacity-95 hover:shadow-[0_0_24px_rgba(168,217,70,0.45)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none cursor-pointer w-full sm:w-auto"
        >
          <FiSend className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
          <span>
            {loading
              ? t("contact.labels.form.sending")
              : t("contact.labels.form.send")}
          </span>
        </button>
      </div>
    </form>
  );
}
