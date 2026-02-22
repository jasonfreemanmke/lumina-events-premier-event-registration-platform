import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import { motion } from 'framer-motion';
import { Loader2, Download, Share2, Home, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TicketCard } from '@/components/ui/ticket-card';
import { api } from '@/lib/api-client';
import type { Registration } from '@shared/types';
import { ThemeToggle } from '@/components/ThemeToggle';
export function TicketPage() {
  const { id } = useParams<{ id: string }>();
  const [registration, setRegistration] = useState<Registration | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { width, height } = useWindowSize();
  useEffect(() => {
    if (!id) return;
    const fetchTicket = async () => {
      try {
        const data = await api<Registration>(`/api/registrations/${id}`);
        setRegistration(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load ticket');
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id]);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }
  if (error || !registration) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4 text-center">
        <AlertCircle className="w-12 h-12 text-destructive mb-4" />
        <h1 className="text-2xl font-bold mb-2">Ticket Not Found</h1>
        <p className="text-muted-foreground mb-6">{error || "We couldn't find the ticket you're looking for."}</p>
        <Link to="/">
          <Button>Return Home</Button>
        </Link>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      <ThemeToggle />
      <Confetti
        width={width}
        height={height}
        recycle={false}
        numberOfPieces={200}
        gravity={0.1}
      />
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-20 pointer-events-none" />
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wider mb-4">
            Registration Confirmed
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            You're Going to <span className="text-gradient">Lumina</span>!
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your ticket has been confirmed. Please save this ticket or take a screenshot for check-in.
          </p>
        </motion.div>
        <div className="w-full max-w-md mx-auto mb-8 sm:mb-12">
          <TicketCard 
            id={registration.id}
            name={registration.name}
            type={registration.ticketType}
          />
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Button variant="outline" onClick={() => window.print()}>
            <Download className="w-4 h-4 mr-2" />
            Save Ticket
          </Button>
          <Link to="/">
            <Button variant="ghost">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </motion.div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground relative z-10">
        <p>Built with ❤️ by Aurelia | Your AI Co-founder</p>
      </footer>
    </div>
  );
}