"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Palette, Scissors, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="medium"
        background="circleGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Hair Hub"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Welcome to Hair Hub Winnipeg"
      description="Premium hair styling and care services in the heart of Winnipeg. Experience professional artistry designed just for you."
      tag="Winnipeg's Premier Salon"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-woman-getting-haircut_23-2148817196.jpg",
          imageAlt: "Modern salon interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-sitting-bicycle-using-mobile-phone-front-red-door_23-2148176698.jpg",
          imageAlt: "Styling tools",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-choosing-color-hair-dye_329181-1928.jpg",
          imageAlt: "Woman choosing of color to hair dye",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/stylist-works-woman-hair-salon_1398-1042.jpg",
          imageAlt: "stylist works on woman hair in salon",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-black-people-taking-care-afro-hair_23-2149575435.jpg",
          imageAlt: "Young black people taking care of afro hair",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Top rated salon in Winnipeg"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Your Style, Our Passion"
      description="At Hair Hub, we believe your hair is your best accessory. Our dedicated team of professionals brings years of experience and a passion for excellence to every client."
      metrics={[
        {
          value: "10+",
          title: "Years Experience",
        },
        {
          value: "5k+",
          title: "Happy Clients",
        },
        {
          value: "100%",
          title: "Satisfaction",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/brunette-girl-with-curlers-posing_23-2148108872.jpg"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
      imageAlt="Friendly professional hairdresser"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Scissors,
          title: "Precision Cuts",
          description: "Customized haircuts for every hair type and style preference.",
        },
        {
          icon: Palette,
          title: "Color Specialist",
          description: "Expert coloring techniques for vibrant, healthy, and long-lasting results.",
        },
        {
          icon: Sparkles,
          title: "Styling & Treatments",
          description: "From blowouts to deep conditioning, we keep your hair looking its best.",
        },
      ]}
      title="Our Services"
      description="Tailored services for your unique look."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "98%",
          description: "Return client rate",
        },
        {
          id: "m2",
          value: "150+",
          description: "Monthly appointments",
        },
        {
          id: "m3",
          value: "5",
          description: "Star average rating",
        },
      ]}
      title="Salon Stats"
      description="Setting standards in hair care."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-getting-treatment-hairdresser-shop_23-2149229812.jpg",
        },
        {
          id: "2",
          name: "Michael K.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-salon_23-2149220579.jpg",
        },
        {
          id: "3",
          name: "Elena R.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-stylish-bearded-male-with-tattoo-arm-dressed-flannel-shirt-holding-juice-while-getting-haircut_613910-5727.jpg",
        },
        {
          id: "4",
          name: "David M.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-afro-american-woman-clenches-fists-celebrates-something_273609-45634.jpg",
        },
        {
          id: "5",
          name: "Jenny L.",
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-dark-skinned-female-model-embraces-herself-enjoys-wearing-soft-pajama-tilts-head-smiles-pleasantly-wears-hair-rollers-making-perfect-hairstyle-isolated-green_273609-40025.jpg",
        },
      ]}
      cardTitle="What our clients say"
      cardTag="Client Feedback"
      cardAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Haircare Pro",
        "Style Trends",
        "Winnipeg Local",
        "Salon Today",
        "Beauty Monthly",
      ]}
      title="Proudly Supported By"
      description="Recognized by industry leaders for excellence in hair care."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do I need an appointment?",
          content: "Yes, we recommend booking an appointment to secure your preferred time.",
        },
        {
          id: "f2",
          title: "What payment methods do you accept?",
          content: "We accept cash, credit, and debit cards.",
        },
        {
          id: "f3",
          title: "How often should I get a trim?",
          content: "Depending on your hair length and style, every 6-8 weeks is usually ideal.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to common questions about our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Get In Touch"
      description="Ready for a new look? Reach out and we'll help you book your next session."
      tag="Booking"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Hair Hub"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
