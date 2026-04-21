import React from "react";
import UserCard from "./UserCard";

function Exercise() {

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
          User Cards
        </h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <UserCard 
          name="Sultan"
          email="sultan@gmail.com"
          city="Semarang" 
          address="Jl. Kebangsaan No. 123"
          />
          <UserCard
           name="Sahrul" 
           email="sahrul@gmail.com"
           city="Semarang" 
           address="Jl. A. Yani No. 456"
           />
          <UserCard 
          name="Abdullah" 
          email="abdullah@gmail.com" 
          city="Jakarta"
          address="Jl. Nakula No. 789"
          />
        </div>
      </div>
    </>
  );
}

export default Exercise;