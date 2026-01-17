import type { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";

const ClerkClientProvider = ({ children }: { children: ReactNode }) => {
  return <ClerkProvider>{children}</ClerkProvider>;
};

export default ClerkClientProvider;
