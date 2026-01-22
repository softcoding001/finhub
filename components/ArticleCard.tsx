
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden custom-shadow transition-transform hover:-translate-y-1 duration-300">
      <div className="h-48 overflow-hidden relative">
        <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {article.category}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
           <span className="text-xs font-medium text-gray-400">⏱️ {article.readTime} read</span>
        </div>
        <h4 className="text-lg font-bold text-gray-800 leading-snug mb-3 line-clamp-2">
          {article.title}
        </h4>
        <p className="text-sm text-gray-500 line-clamp-3 mb-4">
          {article.description}
        </p>
        <button className="text-blue-600 font-bold text-sm flex items-center gap-2 group">
          READ GUIDE <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};
