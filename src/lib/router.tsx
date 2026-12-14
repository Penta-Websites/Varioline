import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

const RAW_BASE = import.meta.env.BASE_URL || "/";
const BASE_PREFIX = RAW_BASE.endsWith("/") ? RAW_BASE.slice(0, -1) : RAW_BASE;

function stripBase(pathname: string): string {
  if (BASE_PREFIX && pathname.startsWith(BASE_PREFIX)) {
    const rest = pathname.slice(BASE_PREFIX.length);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname || "/";
}

function withBase(to: string): string {
  if (!BASE_PREFIX) return to;
  if (to.startsWith("/")) return `${BASE_PREFIX}${to}`;
  return `${BASE_PREFIX}/${to}`;
}

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: "/",
  search: "",
  navigate: () => {},
});

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: stripBase(window.location.pathname || "/"),
    search: window.location.search || "",
  }));

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: stripBase(window.location.pathname || "/"),
        search: window.location.search || "",
      });
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const targetPath = to.startsWith("http") ? to : withBase(to);
    const url = new URL(targetPath, window.location.origin);
    window.history.pushState({}, "", url.pathname + url.search + url.hash);
    setLocationState({
      pathname: stripBase(url.pathname),
      search: url.search,
    });
    if (url.hash) {
      const target = document.getElementById(url.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  return (
    <a
      href={withBase(to)}
      onClick={(e) => {
        if (onClick) onClick(e);
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
