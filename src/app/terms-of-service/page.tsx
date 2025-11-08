import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms of Service | FrenchMarket',
    description: 'Terms of Service for FrenchMarket.',
};

export default function TermsOfServicePage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <div className="prose prose-lg max-w-4xl mx-auto text-foreground">
                <h1 className="font-headline">Terms of Service</h1>
                <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

                <p>Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the FrenchMarket website (the "Service") operated by FrenchMarket ("us", "we", or "our").</p>

                <p>Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.</p>

                <p>By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.</p>

                <h2>Purchases</h2>
                <p>If you wish to purchase any product or service made available through the Service ("Purchase"), you may be asked to supply certain information relevant to your Purchase including, without limitation, your credit card number, the expiration date of your credit card, your billing address, and your shipping information.</p>

                <h2>Accounts</h2>
                <p>When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

                <h2>Intellectual Property</h2>
                <p>The Service and its original content, features, and functionality are and will remain the exclusive property of FrenchMarket and its licensors. The Service is protected by copyright, trademark, and other laws of both Nigeria and foreign countries.</p>

                <h2>Links To Other Web Sites</h2>
                <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by FrenchMarket. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party web sites or services.</p>
                
                <h2>Governing Law</h2>
                <p>These Terms shall be governed and construed in accordance with the laws of Nigeria, without regard to its conflict of law provisions.</p>
                
                <h2>Changes</h2>
                <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.</p>
                
                <h2>Contact Us</h2>
                <p>If you have any questions about these Terms, please contact us:</p>
                <ul>
                    <li>By email: support@marche-fr.com</li>
                    <li>By visiting our contact page: <a href="/contact">Contact Us</a></li>
                </ul>
            </div>
        </div>
    );
}
