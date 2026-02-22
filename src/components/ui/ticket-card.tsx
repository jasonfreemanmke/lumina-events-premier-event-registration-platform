import React from 'react';
import QRCode from 'react-qr-code';
import { cn } from '@/lib/utils';
import { TicketType } from '@shared/types';
import { motion } from 'framer-motion';
interface TicketCardProps {
  id: string;
  name: string;
  type: TicketType;
  className?: string;
}
const typeColors: Record<TicketType, string> = {
  standard: 'from-blue-500 to-cyan-500',
  vip: 'from-purple-500 to-pink-500',
  student: 'from-emerald-500 to-teal-500',
};
export function TicketCard({ id, name, type, className }: TicketCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
      className={cn("relative w-full max-w-md mx-auto perspective-1000", className)}
    >
      <div className="relative bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
        {/* Header Section */}
        <div className={cn("h-32 bg-gradient-to-r p-6 relative overflow-hidden", typeColors[type])}>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <h3 className="text-white font-display font-bold text-2xl tracking-tight">LUMINA</h3>
              <p className="text-white/80 text-sm font-medium">Events 2025</p>
            </div>
            <div className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
              <span className="text-white text-xs font-bold uppercase tracking-wider">{type} PASS</span>
            </div>
          </div>
        </div>
        {/* Content Section */}
        <div className="p-8 relative">
          {/* Tear-off circles */}
          <div className="absolute -left-4 top-0 w-8 h-8 bg-background rounded-full" />
          <div className="absolute -right-4 top-0 w-8 h-8 bg-background rounded-full" />
          <div className="absolute left-4 right-4 top-0 border-t-2 border-dashed border-zinc-200 dark:border-zinc-700" />
          <div className="mt-4 space-y-6">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Attendee</p>
              <h2 className="text-2xl font-bold text-foreground truncate">{name}</h2>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Date</p>
                <p className="text-sm font-medium">Oct 15-17, 2025</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Time</p>
                <p className="text-sm font-medium">09:00 AM EST</p>
              </div>
            </div>
            <div className="flex justify-center py-4">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-zinc-100">
                <QRCode 
                  value={JSON.stringify({ id, name, type })} 
                  size={120}
                  level="M"
                  viewBox={`0 0 256 256`}
                />
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground font-mono">{id.split('-')[0].toUpperCase()}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}