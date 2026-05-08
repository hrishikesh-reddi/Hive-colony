import React from 'react';
import { motion } from 'framer-motion';

export function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text mb-4">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-zinc-200 mb-6">Page not found</h2>
        <p className="text-zinc-500 max-w-md mx-auto mb-8">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <button 
          onClick={() => window.history.back()}
          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-6 py-2 rounded-full font-medium transition-colors"
        >
          Go Back
        </button>
      </motion.div>
    </div>
  );
}
