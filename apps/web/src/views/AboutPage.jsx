
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Target, Users, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const AboutPage = () => {
  const team = [
    { name: 'Zain Ahmed', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1681909623271-b5d90dd4c163', bio: 'With over 15 years in the packaging industry, Zain leads the vision for innovative and sustainable design.' },
    { name: 'Sarah Malik', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1640163561346-7778a2edf353', bio: 'Sarah brings brands to life with her exceptional eye for color, typography, and structural packaging design.' },
    { name: 'Omar Farooq', role: 'Head of Production', image: 'https://images.unsplash.com/photo-1681909623271-b5d90dd4c163', bio: 'Ensuring every print run meets our rigorous quality standards, Omar oversees our state-of-the-art facility.' },
    { name: 'Aisha Khan', role: 'Client Success Manager', image: 'https://images.unsplash.com/photo-1640163561346-7778a2edf353', bio: 'Dedicated to providing a seamless experience, Aisha ensures every client project is delivered on time and on budget.' }
  ];

  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '5,000+', label: 'Projects Completed' },
    { value: '1,200+', label: 'Happy Clients' },
    { value: '10M+', label: 'Boxes Printed' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Zain Packages</title>
        <meta name="description" content="Learn about Zain Packages, our mission, our expert team, and our commitment to quality in custom tissue box design and printing." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="py-24 bg-gradient-to-br from-[#0D9488]/10 via-background to-[#7C3AED]/10 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto text-center"
              >
                <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
                  Crafting <span className="text-gradient-vibrant">Impressions</span>
                </h1>
                <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                  We are more than just a printing company. We are your partners in brand elevation, dedicated to creating packaging that tells your unique story.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Company Story */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                    <p>
                      Founded with a vision to revolutionize the packaging industry, Zain Packages started as a small design studio with a big dream: to make premium, custom packaging accessible to businesses of all sizes.
                    </p>
                    <p>
                      Over the years, we've grown into a full-service design and printing powerhouse. We recognized early on that a tissue box isn't just a utility item—it's a miniature billboard, a touchpoint that interacts with your customers daily.
                    </p>
                    <p>
                      Today, we combine cutting-edge offset printing technology with vibrant, innovative graphic design to deliver products that don't just hold tissues, but hold attention.
                    </p>
                  </div>
                  
                  <div className="mt-8 grid grid-cols-2 gap-6">
                    <div className="bg-muted/50 p-6 rounded-2xl border border-border">
                      <Target className="w-8 h-8 text-[#FF6B35] mb-3" />
                      <h3 className="font-bold text-foreground mb-2">Our Mission</h3>
                      <p className="text-sm text-muted-foreground">To elevate brands through exceptional, sustainable, and vibrant packaging solutions.</p>
                    </div>
                    <div className="bg-muted/50 p-6 rounded-2xl border border-border">
                      <Award className="w-8 h-8 text-[#7C3AED] mb-3" />
                      <h3 className="font-bold text-foreground mb-2">Our Vision</h3>
                      <p className="text-sm text-muted-foreground">To be the globally recognized leader in custom tissue box manufacturing and design.</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-teal-purple rounded-3xl transform rotate-3 opacity-20 blur-lg"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1624698971296-b8b01fd1aab9" 
                    alt="Zain Packages Facility" 
                    className="relative rounded-3xl shadow-2xl object-cover aspect-square"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="py-16 bg-gradient-teal-purple text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <p className="text-4xl md:text-5xl font-black mb-2">{stat.value}</p>
                    <p className="text-white/80 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Our Team */}
          <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Experts</h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">The passionate minds behind your packaging success.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map((member, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card rounded-3xl overflow-hidden border border-border shadow-lg group"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                      <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Quality Assurance & Certifications */}
          <section className="py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#0D9488]/10 rounded-full blur-[80px] pointer-events-none"></div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                  <div>
                    <div className="flex items-center mb-6">
                      <ShieldCheck className="w-10 h-10 text-[#0D9488] mr-4" />
                      <h2 className="text-3xl font-bold">Quality Assurance</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      Quality isn't just a buzzword for us; it's embedded in our production line. Every batch undergoes a rigorous 5-point inspection process:
                    </p>
                    <ul className="space-y-3">
                      {['Color accuracy and consistency checks', 'Structural integrity and fold testing', 'Material thickness verification', 'Adhesive strength testing', 'Final visual inspection before shipping'].map((item, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-[#0D9488] mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-foreground/80 font-medium">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <div className="flex items-center mb-6">
                      <Award className="w-10 h-10 text-[#F59E0B] mr-4" />
                      <h2 className="text-3xl font-bold">Certifications</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      We are proud to operate a facility that meets international standards for quality and environmental responsibility.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-muted p-4 rounded-xl text-center border border-border">
                        <p className="font-bold text-foreground">ISO 9001:2015</p>
                        <p className="text-xs text-muted-foreground mt-1">Quality Management</p>
                      </div>
                      <div className="bg-muted p-4 rounded-xl text-center border border-border">
                        <p className="font-bold text-foreground">FSC Certified</p>
                        <p className="text-xs text-muted-foreground mt-1">Sustainable Forestry</p>
                      </div>
                      <div className="bg-muted p-4 rounded-xl text-center border border-border">
                        <p className="font-bold text-foreground">ISO 14001</p>
                        <p className="text-xs text-muted-foreground mt-1">Environmental Mgmt</p>
                      </div>
                      <div className="bg-muted p-4 rounded-xl text-center border border-border">
                        <p className="font-bold text-foreground">Eco-Print</p>
                        <p className="text-xs text-muted-foreground mt-1">Soy-based Inks</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
