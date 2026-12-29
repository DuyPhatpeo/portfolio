import { redirect } from "next/navigation";
import { isValidLocale, DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }> | { lang: string };
}) {
  const resolvedParams = await params;
  const lang: Locale = isValidLocale(resolvedParams.lang)
    ? (resolvedParams.lang as Locale)
    : DEFAULT_LOCALE;

  redirect(`/${lang}#projects`);
}
