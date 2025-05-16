import { FC } from 'react';
import { Link } from 'wouter';
import Header from '@/components/header';
import Footer from '@/components/footer';

const TermsOfService: FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-grow py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Link href="/">
              <a className="text-primary hover:text-primary-dark mb-8 inline-flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Back to Home
              </a>
            </Link>
            
            <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
            
            <div className="prose prose-lg">
              <p className="text-gray-600">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              
              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using the EatAI app and services provided by Social Fit LLC ("we," "us," or "our"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
              
              <h2>2. Description of Service</h2>
              <p>
                EatAI provides an AI-powered nutrition tracking and analysis platform that allows users to log food, track calories, and receive personalized nutrition recommendations.
              </p>
              
              <h2>3. User Accounts</h2>
              <p>
                To use certain features of our service, you may need to create an account. You are responsible for maintaining the confidentiality of your account information and password.
              </p>
              
              <h2>4. User Conduct</h2>
              <p>
                You agree not to use our services for any illegal or unauthorized purpose. You agree to comply with all laws, rules, and regulations applicable to your use of the service.
              </p>
              
              <h2>5. Content</h2>
              <p>
                Our services may allow you to submit content such as food logs, photos, and comments. You retain ownership of any intellectual property rights you hold in that content.
              </p>
              
              <h2>6. Privacy</h2>
              <p>
                Your privacy is important to us. Please review our <Link href="/privacy"><a className="text-primary hover:underline">Privacy Policy</a></Link> to understand how we collect, use, and disclose information about you.
              </p>
              
              <h2>7. Modification of Services</h2>
              <p>
                We reserve the right to modify or discontinue, temporarily or permanently, the service or any features or portions thereof without prior notice.
              </p>
              
              <h2>8. Disclaimers</h2>
              <p>
                THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
              </p>
              <p>
                EatAI is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
              </p>
              
              <h2>9. Limitation of Liability</h2>
              <p>
                IN NO EVENT SHALL SOCIAL FIT LLC BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES.
              </p>
              
              <h2>10. Governing Law</h2>
              <p>
                These Terms shall be governed by the laws of the United States without regard to its conflict of law provisions.
              </p>
              
              <h2>11. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will provide notice of significant changes by posting a prominent notice on our service or by sending you an email.
              </p>
              
              <h2>12. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at <a href="mailto:sharoz75@gmail.com" className="text-primary hover:underline">sharoz75@gmail.com</a>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;