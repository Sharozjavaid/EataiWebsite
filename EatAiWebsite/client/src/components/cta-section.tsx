import { FC, useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Card, CardContent } from './ui/card';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Alert, AlertDescription } from './ui/alert';

const CtaSection: FC = () => {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agreedToUpdates, setAgreedToUpdates] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset states
    setErrorMessage('');
    setSuccessMessage('');
    
    // Validate form
    if (!name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }
    
    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    
    if (!agreedToUpdates) {
      setErrorMessage('Please agree to receive updates about Eat AI.');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await apiRequest('POST', '/api/waitlist', {
        name,
        email
      });
      
      const data = await response.json();
      
      setSuccessMessage(data.message || "You've been added to our waitlist!");
      setName('');
      setEmail('');
      setAgreedToUpdates(false);
      
      toast({
        title: "Success!",
        description: "You've been added to our waitlist. Check your email for confirmation.",
        variant: "default",
      });
    } catch (error) {
      console.error('Error submitting waitlist form:', error);
      
      // Check if this is a "already on waitlist" error (409 status)
      if (error instanceof Error && error.message.includes("409") && error.message.includes("already on our waitlist")) {
        setSuccessMessage("You're already on our waitlist!");
        setName('');
        setEmail('');
        setAgreedToUpdates(false);
        
        toast({
          title: "Already Registered",
          description: "This email is already on our waitlist. We'll notify you when we launch!",
          variant: "default",
        });
      } else if (error instanceof Error) {
        setErrorMessage(error.message || "Something went wrong. Please try again.");
        
        toast({
          title: "Error",
          description: "There was a problem joining the waitlist. Please try again.",
          variant: "destructive",
        });
      } else {
        setErrorMessage("Something went wrong. Please try again.");
        
        toast({
          title: "Error",
          description: "There was a problem joining the waitlist. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 md:py-28 relative gradient-bg">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-pattern bg-repeat opacity-20"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12">
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Join the Waitlist</h2>
                  <p className="text-neutral-600 mb-8">
                    Be among the first to experience the future of nutrition tracking. Get early access and special perks.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-neutral-700">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-neutral-700">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:ring-2 focus:ring-primary/50 focus:border-primary"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="updates" 
                        checked={agreedToUpdates}
                        onCheckedChange={(checked) => setAgreedToUpdates(checked as boolean)}
                        required
                      />
                      <Label
                        htmlFor="updates"
                        className="text-sm text-neutral-600 font-normal"
                      >
                        I agree to receive updates about Eat AI
                      </Label>
                    </div>
                    
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary-dark text-white font-medium py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        "Join the Waitlist"
                      )}
                    </Button>
                    
                    {successMessage && (
                      <div className="bg-green-50 text-green-600 text-center py-2 px-4 rounded-lg">
                        <svg className="inline-block h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                        </svg>
                        {successMessage}
                      </div>
                    )}
                    
                    {errorMessage && (
                      <div className="bg-red-50 text-red-600 text-center py-2 px-4 rounded-lg">
                        <svg className="inline-block h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        {errorMessage}
                      </div>
                    )}
                  </form>
                </div>
                
                <div className="hidden md:block relative overflow-hidden">
                  <div className="absolute inset-0 bg-neutral-800">
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex flex-col items-center justify-center p-10 text-white">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        className="h-24 w-24 mb-6 text-white/80" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={1.5} 
                          d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" 
                        />
                      </svg>
                      <h3 className="text-2xl font-bold mb-2">Early Access</h3>
                      <p className="text-center text-white/80">
                        Join now to be among the first to experience our AI nutritionist app
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
