import MyPropertyList from "@/components/user/my-property-list";
import React from "react";

const MyProperties = () => {
  return (
    <section className="font-poppins flex-grow space-y-4">
      <h1 className="font-semibold text-2xl">My Properties</h1>
      <MyPropertyList />
    </section>
  );
};

export default MyProperties;
