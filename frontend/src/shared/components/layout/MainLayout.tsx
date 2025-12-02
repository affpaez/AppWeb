import { Outlet } from 'react-router-dom';
import {Header} from './Header/Header';
import { useState } from 'react';

export const MainLayout = () => {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  return (
    <div className="flex flex-col h-screen bg-bg-main overflow-hidden text-text-main">
      {/* Header */}
      {isHeaderVisible && (
        <header className="fixed top-0 left-0 right-0 z-50 bg-bg-dark text-text-light shadow-md">
          <Header />
        </header>
      )}

      {/* Toggle Header Button */}
      <button
        onClick={() => setIsHeaderVisible(!isHeaderVisible)}
        className={`
          fixed z-40 transition-all duration-300
          ${isHeaderVisible ? 'top-16' : 'top-4'}
          right-4 p-2 rounded-full bg-primary text-white shadow-lg
          hover:bg-blue-600
        `}
      >
        {isHeaderVisible ? '▲' : '▼'}
      </button>

      {/* Contenido principal */}
      <main
        className={`
          flex-1 overflow-auto transition-all duration-300
          ${isHeaderVisible ? 'pt-20' : 'pt-4'}
          px-4 sm:px-6 lg:px-8 pb-4
        `}
      >
        <Outlet />
      </main>
    </div>
  );
};
