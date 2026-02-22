import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Shield, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
export function DemoPage() {
  return (
    <AppLayout>
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-4 relative overflow-hidden">
        <ThemeToggle />
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-20 pointer-events-none" />
        <div className="relative z-10 w-full max-w-md">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-primary floating">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <Card className="border-border/50 shadow-xl backdrop-blur-sm bg-card/80">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-display">Admin Access</CardTitle>
              <CardDescription>
                Please sign in to access the event dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="admin@lumina.events" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full btn-gradient">
                <Lock className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </CardFooter>
          </Card>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Restricted area. Authorized personnel only.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}