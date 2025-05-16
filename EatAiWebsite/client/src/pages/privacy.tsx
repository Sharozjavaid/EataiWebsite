import { FC } from 'react';
import { Link } from 'wouter';
import Header from '@/components/header';
import Footer from '@/components/footer';

const PrivacyPolicy: FC = () => {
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
            
            <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
            
            <div className="prose prose-lg">
              <p className="text-gray-600">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              
              <p>
                This Privacy Policy describes how Social Fit LLC ("we," "us," or "our") collects, uses, and shares information about you when you use our EatAI application and related services. We respect your privacy and are committed to protecting your personal information.
              </p>
              
              <h2>1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, including:
              </p>
              <ul>
                <li><strong>Account Information:</strong> When you create an account, we collect your name, email address, and password.</li>
                <li><strong>Profile Information:</strong> Information you add to your profile such as weight, height, age, fitness goals, and dietary preferences.</li>
                <li><strong>Food Log Data:</strong> Information about the foods you consume, including photos, descriptions, and nutritional data.</li>
                <li><strong>Communications:</strong> When you contact us, we may collect your name, email address, message content, and any other information you provide.</li>
              </ul>
              
              <h2>2. How We Use Your Information</h2>
              <p>
                We use the information we collect to:
              </p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Create and maintain your account</li>
                <li>Process your food logs and provide nutritional analysis</li>
                <li>Generate personalized recommendations</li>
                <li>Communicate with you about our services</li>
                <li>Respond to your comments and questions</li>
                <li>Send you technical notices, updates, and security alerts</li>
                <li>Analyze usage patterns and improve our service</li>
              </ul>
              
              <h2>3. Sharing Your Information</h2>
              <p>
                We may share your information in the following circumstances:
              </p>
              <ul>
                <li><strong>With Service Providers:</strong> We may share your information with third-party vendors who provide services on our behalf.</li>
                <li><strong>For Legal Reasons:</strong> We may share information if we believe it's necessary to comply with applicable laws or legal processes.</li>
                <li><strong>With Your Consent:</strong> We may share information with your consent or at your direction.</li>
              </ul>
              
              <h2>4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
              </p>
              
              <h2>5. Your Choices</h2>
              <p>
                You can access, update, or delete your account information at any time through your account settings. You may also contact us directly to request access to, correction of, or deletion of personal information we have about you.
              </p>
              
              <h2>6. Children's Privacy</h2>
              <p>
                Our services are not intended for children under 13 years of age, and we do not knowingly collect personal information from children under 13.
              </p>
              
              <h2>7. Changes to this Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.
              </p>
              
              <h2>8. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at <a href="mailto:sharoz75@gmail.com" className="text-primary hover:underline">sharoz75@gmail.com</a>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;