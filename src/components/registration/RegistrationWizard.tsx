import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Check, Loader2, CreditCard, User, Ticket, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { processMockPayment } from '@/lib/mock-payment';
import { api } from '@/lib/api-client';
import type { Registration, TicketType } from '@shared/types';
import { useNavigate } from 'react-router-dom';
// --- Validation Schemas ---
const personalInfoSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
});
const ticketSchema = z.object({
  type: z.enum(['standard', 'vip', 'student'] as const),
});
const paymentSchema = z.object({
  cardNumber: z.string().min(16, "Invalid card number").max(19),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, "Invalid expiry (MM/YY)"),
  cvc: z.string().min(3).max(4),
});
type PersonalInfo = z.infer<typeof personalInfoSchema>;
type TicketInfo = z.infer<typeof ticketSchema>;
type PaymentInfo = z.infer<typeof paymentSchema>;
interface RegistrationWizardProps {
  isOpen: boolean;
  onClose: () => void;
}
const steps = [
  { id: 'info', title: 'Personal Info', icon: User },
  { id: 'ticket', title: 'Select Ticket', icon: Ticket },
  { id: 'payment', title: 'Payment', icon: CreditCard },
];
export function RegistrationWizard({ isOpen, onClose }: RegistrationWizardProps) {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  // Form States
  const [personalInfo, setPersonalInfo] = useState<PersonalInfo | null>(null);
  const [ticketInfo, setTicketInfo] = useState<TicketInfo>({ type: 'standard' });
  // Forms
  const infoForm = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: { name: '', email: '' }
  });
  const paymentForm = useForm<PaymentInfo>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { cardNumber: '', expiry: '', cvc: '' }
  });
  // Handlers
  const onInfoSubmit = (data: PersonalInfo) => {
    setPersonalInfo(data);
    setStep(1);
  };
  const onTicketSelect = (type: TicketType) => {
    setTicketInfo({ type });
  };
  const onPaymentSubmit = async (_data: PaymentInfo) => {
    if (!personalInfo || !ticketInfo) return;
    setIsLoading(true);
    try {
      // 1. Process Payment
      await processMockPayment(99); // Mock amount
      // 2. Create Registration
      const registration = await api<Registration>('/api/register', {
        method: 'POST',
        body: JSON.stringify({
          name: personalInfo.name,
          email: personalInfo.email,
          ticketType: ticketInfo.type
        })
      });
      toast.success("Registration successful!");
      onClose();
      navigate(`/ticket/${registration.id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };
  const prices = {
    student: 49,
    standard: 149,
    vip: 299
  };
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !isLoading && !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden gap-0 bg-background border-border">
        {/* Header Progress */}
        <div className="bg-muted/30 p-6 border-b">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-xl font-display">Registration</DialogTitle>
            <DialogDescription>Join us at Lumina Events 2025</DialogDescription>
          </DialogHeader>
          <div className="flex justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10 -translate-y-1/2" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === step;
              const isCompleted = i < step;
              return (
                <div key={s.id} className="flex flex-col items-center gap-2 bg-background px-2">
                  <div 
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300
                      ${isActive ? 'bg-primary text-primary-foreground scale-110 ring-4 ring-primary/20' : ''}
                      ${isCompleted ? 'bg-green-500 text-white' : ''}
                      ${!isActive && !isCompleted ? 'bg-muted text-muted-foreground' : ''}
                    `}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`text-[10px] font-medium uppercase tracking-wider ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        {/* Content */}
        <div className="p-6 min-h-[320px]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.form
                key="step-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={infoForm.handleSubmit(onInfoSubmit)}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" {...infoForm.register('name')} placeholder="John Doe" />
                  {infoForm.formState.errors.name && (
                    <p className="text-xs text-destructive">{infoForm.formState.errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...infoForm.register('email')} placeholder="john@example.com" />
                  {infoForm.formState.errors.email && (
                    <p className="text-xs text-destructive">{infoForm.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="pt-4 flex justify-end">
                  <Button type="submit" className="w-full sm:w-auto">
                    Next Step <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.form>
            )}
            {step === 1 && (
              <motion.div
                key="step-ticket"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <RadioGroup 
                  value={ticketInfo.type} 
                  onValueChange={(v) => onTicketSelect(v as TicketType)}
                  className="grid gap-4"
                >
                  {['student', 'standard', 'vip'].map((type) => (
                    <div key={type}>
                      <RadioGroupItem value={type} id={type} className="peer sr-only" />
                      <Label
                        htmlFor={type}
                        className={`
                          flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all hover:bg-muted/50
                          peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5
                        `}
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-bold uppercase tracking-wide">{type}</span>
                          <span className="text-xs text-muted-foreground">Full access to {type === 'vip' ? 'all areas + backstage' : 'main conference'}</span>
                        </div>
                        <div className="text-xl font-bold">
                          ${prices[type as keyof typeof prices]}
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="flex justify-between pt-2">
                  <Button type="button" variant="ghost" onClick={() => setStep(0)}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button onClick={() => setStep(2)}>
                    Proceed to Payment <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
            {step === 2 && (
              <motion.form
                key="step-payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={paymentForm.handleSubmit(onPaymentSubmit)}
                className="space-y-4"
              >
                <div className="p-4 bg-muted/30 rounded-lg mb-4 border border-border/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Total Amount</span>
                    <span className="text-2xl font-bold">${prices[ticketInfo.type]}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Ticket: <span className="uppercase font-semibold">{ticketInfo.type} Pass</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Card Number</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                    <Input 
                      {...paymentForm.register('cardNumber')} 
                      className="pl-9 font-mono" 
                      placeholder="0000 0000 0000 0000" 
                      maxLength={19}
                    />
                  </div>
                  {paymentForm.formState.errors.cardNumber && (
                    <p className="text-xs text-destructive">{paymentForm.formState.errors.cardNumber.message}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Expiry</Label>
                    <Input 
                      {...paymentForm.register('expiry')} 
                      placeholder="MM/YY" 
                      className="font-mono"
                      maxLength={5}
                    />
                    {paymentForm.formState.errors.expiry && (
                      <p className="text-xs text-destructive">{paymentForm.formState.errors.expiry.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>CVC</Label>
                    <Input 
                      {...paymentForm.register('cvc')} 
                      placeholder="123" 
                      className="font-mono"
                      maxLength={4}
                      type="password"
                    />
                    {paymentForm.formState.errors.cvc && (
                      <p className="text-xs text-destructive">{paymentForm.formState.errors.cvc.message}</p>
                    )}
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <Button type="button" variant="ghost" onClick={() => setStep(1)} disabled={isLoading}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button type="submit" disabled={isLoading} className="btn-gradient min-w-[140px]">
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm & Pay'}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}