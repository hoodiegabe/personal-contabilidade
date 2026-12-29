import { cacheLife } from "next/cache";

/** Data de hoje em Brasília (AAAA-MM-DD), renovada a cada hora. */
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
  }).format(new Date());
}
