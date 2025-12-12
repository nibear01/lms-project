import React, { ReactNode } from "react";
import Header from "@/components/Header";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="root-container">
      <div className="max-w-7xl mx-auto">
        <Header />
        <div className="mt-20 pb-20">{children}</div>
      </div>
    </main>
  );
};

export default layout;
