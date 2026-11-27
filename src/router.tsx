import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { localizePath, splitLocale, type I18nState } from "./lib/i18n";

export const getRouter = () => {
  const queryClient = new QueryClient();
  // One router per request on the server and one per tab in the browser, so this is never shared.
  const i18n: I18nState = { locale: "en" };

  const router = createRouter({
    routeTree,
    context: { queryClient, i18n },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: {
      // "/lt/services" → route "/services" in Lithuanian. Admin and API paths keep the current language.
      input: ({ url }) => {
        const { locale, path } = splitLocale(url.pathname);
        if (locale) i18n.locale = locale;
        url.pathname = path;
        return url;
      },
      output: ({ url }) => {
        url.pathname = localizePath(url.pathname, i18n.locale);
        return url;
      },
    },
  });

  return router;
};
