import React, { useState } from "react";

function PostCard({ id, userId, title, body }) {
  const [isClicked, setIsClicked] = useState(false);

  return (
    <div className="flex flex-col justify-between p-6 bg-white rounded-lg shadow-md transition-all duration-300 border border-transparent hover:scale-105 hover:border-gray-800 hover:bg-red-50 cursor-pointer group">
      <div>
        <h2 className="text-base font-bold text-blue-900 text-center capitalize mb-3">
          {title}
        </h2>
        <p className="text-gray-500 text-xs text-center">
          {body}
        </p>
      </div>
      
      <button
        onClick={() => setIsClicked(!isClicked)}
        className={`mt-4 w-full py-2 rounded-md text-white text-sm font-semibold transition-all duration-300 group-hover:brightness-110 ${
          isClicked ? "bg-special-red2" : "bg-gray-02"
        }`}
      >
        {isClicked ? "Tombol sudah diklik" : "Silakan Klik"}
      </button>
    </div>
  );
}

export default PostCard;
