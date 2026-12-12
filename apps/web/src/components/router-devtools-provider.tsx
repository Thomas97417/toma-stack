import {
  createContext,
  Fragment,
  lazy,
  type PropsWithChildren,
  Suspense,
  useState,
} from "react";

const Devtools = import.meta.env.DEV
  ? lazy(() =>
      import("@tanstack/react-router-devtools").then((module) => ({
        default: module.TanStackRouterDevtools,
      })),
    )
  : null;

export const RouterDevtoolsContext = createContext<{
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
} | null>(null);

function DevtoolsProvider({ children }: PropsWithChildren) {
  const [enabled, setEnabled] = useState(false);

  return (
    <RouterDevtoolsContext value={{ enabled, setEnabled }}>
      {children}
      {Devtools && enabled && (
        <Suspense fallback={null}>
          <Devtools position="bottom-left" initialIsOpen />
        </Suspense>
      )}
    </RouterDevtoolsContext>
  );
}

export const RouterDevtoolsProvider = Devtools ? DevtoolsProvider : Fragment;
