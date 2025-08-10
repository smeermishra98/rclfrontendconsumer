import React, { createContext, useContext, useState } from "react";

interface IPorps {
  children: React.ReactNode;
}

interface FamilyContextData {
  selectedMember: any;
  setSelectedMember: React.Dispatch<React.SetStateAction<any>>
}

const FamilyContext = createContext<FamilyContextData>({
  selectedMember: {},
  setSelectedMember: () => {}
});

export const useFamilyContext = () => {
  return useContext(FamilyContext);
};

const FamilyProvider: React.FC<IPorps> = ({ children }) => {
  const [selectedMember, setSelectedMember] = useState<any>();

  console.log("selectedMember", selectedMember)

  return (
    <FamilyContext.Provider value={{ selectedMember, setSelectedMember }}>
      {children}
    </FamilyContext.Provider>
  );
};

export default FamilyProvider;
