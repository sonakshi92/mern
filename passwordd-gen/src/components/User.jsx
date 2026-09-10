import React from 'react';
import { useParams } from 'react-router-dom';

const User = () => {
  const { username } = useParams();

  return (
    <div className="w-screen h-screen flex justify-center bg-slate-100">
      <h2 className="text-2xl font-bold text-slate-900 ">User: {username}</h2>
    </div>
  );
};

export default User;
