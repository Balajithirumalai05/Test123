import { createContext, useContext, useState } from "react";

const PortalContext = createContext(null);

export const PORTALS = {
  ARAKATTALAI: "arakattalai",
  ILAKKIYA: "ilakkiya",
  PADHIPAGAM: "padhipagam",
  MAADHA_ITHAL: "maadha_ithal",
  KALAI_KALACHARAM: "kalai_kalacharam",
  MAKKAL_IYAKKAM: "makkal_iyakkam",
};

export function PortalProvider({ children }) {
  const [selectedPortal, setSelectedPortal] = useState(null);

  return (
    <PortalContext.Provider value={{ selectedPortal, setSelectedPortal }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  return useContext(PortalContext);
}
