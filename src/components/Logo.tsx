import React from 'react';

export const Logo = ({ className, light = false }: { className?: string; light?: boolean }) => {
  const isStart = className?.includes('items-start');
  
  return (
    <div className={`flex flex-col group cursor-pointer ${className || 'items-center'}`}>
      <div className="flex items-center gap-3">
        {!isStart && <div className={`w-px h-8 ${light ? 'bg-white/40' : 'bg-ink/20'} group-hover:h-10 transition-all duration-500`} />}
        <div className={`flex flex-col ${isStart ? 'items-start' : 'items-center'}`}>
          <span className={`font-serif text-2xl md:text-3xl tracking-[0.3em] leading-none transition-colors duration-500 ${light ? 'text-white group-hover:text-gold' : 'text-ink group-hover:text-gold'}`}>
            VILA FLUX
          </span>
          <div className="flex items-center gap-2 mt-1 w-full">
            {!isStart && <div className={`h-px flex-1 ${light ? 'bg-gold/40' : 'bg-gold/30'}`} />}
            <span className="text-gold text-[7px] md:text-[8px] tracking-[0.6em] font-bold uppercase whitespace-nowrap">
              Mamaia Nord
            </span>
            <div className={`h-px flex-1 ${light ? 'bg-gold/40' : 'bg-gold/30'}`} />
          </div>
        </div>
        <div className={`w-px h-8 ${light ? 'bg-white/40' : 'bg-ink/20'} group-hover:h-10 transition-all duration-500`} />
      </div>
    </div>
  );
};
