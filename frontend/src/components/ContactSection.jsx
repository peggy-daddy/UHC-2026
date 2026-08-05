import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { toast } from '../hooks/use-toast';
import { MapPin, Mail } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ContactSection = () => {
  const [sectionRef, isVisible] = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Thank you for reaching out!',
      description: 'We will strive to get back to you within 3 business days!',
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className={`py-16 sm:py-24 lg:py-32 bg-black fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-gray-800 pt-16 sm:pt-24"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-base sm:text-lg text-gray-400">
                Ready to transform your business with AI? Let's start a conversation.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                  <Mail className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">Email</h3>
                <a
                  href="mailto:admin@dt-house.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  admin@dt-house.com
                </a>
              </div>
            </div>

            {/* Locations */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <MapPin className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Abu Dhabi</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    First Floor, Incubator Building,<br />
                    Masdar City, Abu Dhabi, UAE
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
                    <MapPin className="text-white" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">Hong Kong</h3>
                  <p className="text-sm sm:text-base text-gray-400">
                    Rm 03-06, 10/F, YF Life Ctr,<br />
                    38 Gloucester Rd, Wan Chai, Hong Kong
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-2 border-gray-800 bg-gray-900">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-black border-gray-800 text-white placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    E-mail
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full bg-black border-gray-800 text-white placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project..."
                    rows={5}
                    className="w-full resize-none bg-black border-gray-800 text-white placeholder:text-gray-600"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-white hover:bg-gray-200 text-black py-6 text-base font-semibold"
                >
                  {isSubmitting ? 'Sending...' : 'Submit Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
