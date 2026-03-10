import React from 'react';

export default function UserNotRegisteredError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A]">
      <div className="text-center">
        <h1 className="text-4xl font-black text-white mb-4">User Not Registered</h1>
        <p className="text-white/60">Please register to continue</p>
      </div>
    </div>
  );
}
