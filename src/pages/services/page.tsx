// src/pages/services/page.tsx

import SEO from '../../components/SEO';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import CommSupportImage from '@/assets/Comm-support-Service.jpeg';
import SOSFeedingTherapyImage from '@/assets/SOS Feeding Therapy.png';
import BehavioralTherapyImage from '@/assets/Behavioral Therapy.png';
import PositiveBehaviourSupportImage from '@/assets/Positive Behaviour Support Practitioner.jpg';
import Breadcrumbs from '../../components/feature/Breadcrumbs';

export default function Services() {
  const services = [
    {
      id: 'early-intervention',
      audience: 'Children aged 1-8 years',
      icon: 'ri-heart-pulse-fill',
      color: '#FF4F87',
      gradient: 'from-[#FF4F87] to-[#FF8A3D]',
      title: 'Early Intervention',
      description:
        'Comprehensive early intervention therapy Sydney for children aged 1-8 years. Our evidence-based approach focuses on the critical golden window of development, providing tailored support for autistic children and those with developmental delays in Inner West Sydney and beyond.',
      image:
        'https://readdy.ai/api/search-image?query=Professional%20female%20therapist%20working%20with%20young%20toddler%20child%20with%20autism%20in%20bright%20modern%20therapy%20room%2C%20engaging%20play-based%20early%20intervention%20activity%20with%20colorful%20educational%20toys%2C%20warm%20natural%20window%20lighting%2C%20child%20smiling%20and%20focused%2C%20professional%20yet%20friendly%20atmosphere%2C%20clean%20simple%20background%2C%20high%20quality%20photography%20showing%20authentic%20moment%20of%20learning%20and%20development&width=600&height=400&seq=service-early-intervention-premium&orientation=landscape',
      benefits: [
        'Maximize developmental outcomes',
        'Build foundation skills early',
        'Evidence-based ESDM approach',
        'Family-centered support'
      ]
    },
    {
      id: 'esdm-therapy',
      audience: 'Toddlers and preschool children (1-4 years)',
      icon: 'ri-star-smile-fill',
      color: '#FFC837',
      gradient: 'from-[#FFC837] to-[#FFDD55]',
      title: 'ESDM Therapy',
      description:
        'Certified ESDM therapy Sydney (Early Start Denver Model). This play-based, relationship-focused intervention is internationally recognized for its effectiveness in supporting toddlers and preschool children with autism, focusing on social communication and joint attention.',
      image:
        'https://readdy.ai/api/search-image?query=Joyful%20young%20child%20with%20autism%20playing%20with%20colorful%20building%20blocks%20during%20ESDM%20therapy%20session%2C%20professional%20therapist%20hands%20visible%20guiding%20play%20activity%2C%20bright%20modern%20therapy%20room%20with%20soft%20natural%20lighting%2C%20warm%20welcoming%20atmosphere%2C%20child%20engaged%20and%20happy%2C%20pastel%20colored%20walls%20with%20simple%20clean%20background%2C%20high%20quality%20professional%20photography&width=600&height=400&seq=service-esdm-therapy-premium&orientation=landscape',
      benefits: [
        'Naturalistic play-based learning',
        'Combines developmental & behavioral strategies',
        'Promotes social communication',
        'Individualized treatment plans'
      ]
    },
    {
      id: 'communication-support',
      audience: 'Children aged 1-8 years',
      icon: 'ri-chat-smile-3-fill',
      color: '#33C8FF',
      gradient: 'from-[#33C8FF] to-[#0480E8]',
      title: 'Communication Support',
      description:
        'Specialized speech delay support Sydney and social communication therapy. We help children build essential verbal and non-verbal communication skills through naturalistic play, targeting joint attention, turn-taking, and vocabulary development.',
      image: CommSupportImage,
      benefits: [
        'Develop verbal & non-verbal communication',
        'Build vocabulary naturally',
        'Enhance social interaction skills',
        'Support alternative communication methods'
      ]
    },
    {
      id: 'behaviour-support',
      audience: 'Children aged 1-8 years',
      icon: 'ri-emotion-happy-fill',
      color: '#4AD36D',
      gradient: 'from-[#4AD36D] to-[#33C8FF]',
      title: 'Behaviour Support',
      description:
        'Positive behaviour support through play. Our child-led strategies help children with autism and developmental delays manage emotional regulation difficulties and transition challenges, fostering independence and confidence in daily routines.',
      image:
        'https://readdy.ai/api/search-image?query=Professional%20therapist%20helping%20young%20child%20with%20autism%20learn%20emotional%20regulation%20and%20positive%20behavior%2C%20using%20colorful%20emotion%20cards%20and%20visual%20supports%2C%20bright%20modern%20therapy%20room%20with%20natural%20lighting%2C%20child%20calm%20and%20engaged%2C%20warm%20supportive%20atmosphere%2C%20clean%20simple%20background%2C%20high%20quality%20professional%20photography&width=600&height=400&seq=service-behaviour-premium&orientation=landscape',
      benefits: [
        'Positive reinforcement strategies',
        'Reduce challenging behaviors',
        'Build self-regulation skills',
        'Create supportive routines'
      ]
    },
    {
      id: 'play-based-learning',
      audience: 'Children aged 1-8 years',
      icon: 'ri-gamepad-fill',
      color: '#FF8A3D',
      gradient: 'from-[#FF8A3D] to-[#FFC837]',
      title: 'Play-Based Learning',
      description:
        'Naturalistic play-based learning for children in Sydney. We use fun, engaging routines to promote developmental growth, building play skills, social engagement, and cognitive abilities in a safe, supportive environment.',
      image:
        'https://readdy.ai/api/search-image?query=Young%20child%20with%20autism%20engaged%20in%20fun%20play-based%20learning%20activity%20with%20colorful%20toys%20and%20educational%20games%2C%20professional%20therapist%20facilitating%20play%2C%20bright%20modern%20therapy%20room%20with%20natural%20lighting%2C%20child%20laughing%20and%20enjoying%20activity%2C%20warm%20welcoming%20atmosphere%2C%20clean%20simple%20background%2C%20high%20quality%20professional%20photography&width=600&height=400&seq=service-play-based-premium&orientation=landscape',
      benefits: [
        'Learning disguised as fun',
        'Child-led exploration',
        'Natural skill development',
        'Engaging sensory activities'
      ]
    },
    {
      id: 'motor-skills-development',
      audience: 'Children aged 1-8 years',
      icon: 'ri-run-fill',
      color: '#0480E8',
      gradient: 'from-[#0480E8] to-[#33C8FF]',
      title: 'Motor Skills Development',
      description:
        'Targeted motor skills development for children with developmental delays in Sydney. We support fine and gross motor challenges through playful physical activities, helping children build coordination and confidence.',
      image:
        'https://readdy.ai/api/search-image?query=Young%20child%20with%20autism%20practicing%20motor%20skills%20development%20with%20colorful%20movement%20activities%20and%20coordination%20exercises%2C%20professional%20therapist%20guiding%20physical%20activity%2C%20bright%20modern%20therapy%20room%20with%20natural%20lighting%2C%20child%20active%20and%20smiling%2C%20warm%20supportive%20atmosphere%2C%20clean%20simple%20background%2C%20high%20quality%20professional%20photography&width=600&height=400&seq=service-motor-skills-premium&orientation=landscape',
      benefits: [
        'Improve coordination & balance',
        'Develop fine motor control',
        'Build strength & endurance',
        'Enhance body awareness'
      ]
    },
    {
      id: 'parent-coaching',
      audience: 'Parents and families of young children',
      icon: 'ri-parent-fill',
      color: '#FF4F87',
      gradient: 'from-[#FF4F87] to-[#FFC837]',
      title: 'Parent Coaching',
      description:
        "Empowering parent coaching autism Sydney. We provide families with practical strategies and evidence-based techniques to support their child's learning and development at home, helping parents feel confident in their everyday routines.",
      image:
        'https://readdy.ai/api/search-image?query=Professional%20therapist%20coaching%20parents%20of%20child%20with%20autism%20in%20bright%20modern%20therapy%20room%2C%20showing%20techniques%20and%20strategies%2C%20parents%20taking%20notes%20and%20engaged%2C%20warm%20supportive%20atmosphere%20with%20colorful%20educational%20materials%20on%20table%2C%20natural%20window%20lighting%2C%20clean%20simple%20background%2C%20high%20quality%20professional%20photography%20showing%20collaborative%20learning%20moment&width=600&height=400&seq=service-parent-coaching-premium&orientation=landscape',
      benefits: [
        'Learn effective intervention strategies',
        'Build confidence in supporting your child',
        'Implement therapy techniques at home',
        'Strengthen parent-child connection'
      ]
    },
    {
      id: 'sos-feeding-therapy',
      audience: 'Children experiencing feeding difficulties and families',
      icon: 'ri-restaurant-fill',
      color: '#4AD36D',
      gradient: 'from-[#4AD36D] to-[#4AD36D]',
      title: 'SOS Feeding Therapy',
      description:
        'Specialized feeding therapy Sydney and SOS Feeding support. We provide child-led, relationship-based support for picky eating, fussy eating, food refusal, and sensory food aversions, helping families reduce mealtime stress and expand food variety.',
      image:
        SOSFeedingTherapyImage,
      benefits: [
        'Builds a child’s comfort with new foods gradually and without pressure',
        'Supports sensory regulation and oral-motor skill development',
        'Creates calmer, more positive mealtimes and reduces family stress',
        'Uses playful, structured strategies to safely expand food variety'
      ]
    },
    {
      id: 'behavioral-therapy',
      audience: 'Children aged 1-8 years',
      icon: 'ri-puzzle-fill',
      color: '#8B5CF6',
      gradient: 'from-[#8B5CF6] to-[#A78BFA]',
      title: 'Behavioral Therapy',
      description:
        'Evidence-based, child-centred therapy that helps children develop positive behaviours, emotional regulation, attention, and social skills through engaging, play-based strategies.',
      image: BehavioralTherapyImage,
      benefits: [
        'Build positive behaviours and emotional regulation.',
        'Improve attention, focus, and self-control.',
        'Strengthen social and communication skills.',
        'Support independence with practical daily strategies.'
      ]
    },
    {
      id: 'positive-behaviour-support-practitioner',
      audience: 'Individuals of any age across all disabilities',
      icon: 'ri-hand-heart-fill',
      color: '#0480E8',
      gradient: 'from-[#0480E8] to-[#4AD36D]',
      badge: 'For Any Age & All Disabilities',
      isAllAges: true,
      title: 'Positive Behaviour Support Practitioner',
      description:
        'Person-centred Positive Behaviour Support for individuals of any age and across all disabilities. Our Behaviour Support Practitioner partners with participants, families, carers, and support teams to understand underlying needs, build tailored Behaviour Support Plans, and foster safety, dignity, and lasting independence.',
      image: PositiveBehaviourSupportImage,
      benefits: [
        'Available for children, adolescents, and adults across all disabilities',
        'Functional Behaviour Assessments (FBA) to understand triggers and root needs',
        'Individualized, evidence-based Positive Behaviour Support Plans (PBSP)',
        'Practical coaching and collaboration for families, carers, and support staff'
      ]
    }
  ];

  const whyMatters = [
    {
      icon: 'ri-time-fill',
      color: '#FF4F87',
      title: 'Early is Better',
      description:
        'Research shows early intervention leads to significantly better outcomes for children with autism.'
    },
    {
      icon: 'ri-heart-fill',
      color: '#FFC837',
      title: 'Individualized Care',
      description:
        "Every child is unique. We create personalized therapy plans tailored to your child's specific needs."
    },
    {
      icon: 'ri-team-fill',
      color: '#33C8FF',
      title: 'Family Partnership',
      description:
        'We empower parents with strategies and support to continue progress at home.'
    }
  ];

  // Build multi-service JSON-LD graph
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://uniquestars.com.au/#organization',
        name: 'Unique Stars',
        url: 'https://uniquestars.com.au',
        logo: 'https://uniquestars.com.au/favicon.ico',
        telephone: '+61 493 496 261',
        email: 'admin@uniquestars.com.au',
        sameAs: [
          'https://www.instagram.com/uniquestars_earlyintervention?utm_source=qr&igsh=OTIwZXNuMG53YjZn',
          'https://www.linkedin.com/in/sanaz-montazer-8b3352346?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
          'https://youtube.com/@uniquestars-n2j?si=eFwnU2vZrzAJzVmd'
        ],
        description:
          'Unique Stars provides early intervention and ESDM therapy for young children with autism in Sydney.'
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://uniquestars.com.au/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": "https://uniquestars.com.au/services"
          }
        ]
      },
      // one Service node per service
      ...services.map((s) => ({
        '@type': 'Service',
        '@id': `https://uniquestars.com.au/services#${s.id}`,
        url: `https://uniquestars.com.au/services#${s.id}`,
        name: s.title,
        description: s.description,
        serviceType: s.title,
        audience: {
          '@type': 'PeopleAudience',
          audienceType: s.audience
        },
        provider: { '@id': 'https://uniquestars.com.au/#organization' },
        areaServed: { '@type': 'Place', name: 'Sydney, Australia' }
      }))
    ]
  };

  // helper to produce a safe mailto href (no raw newlines)
  function mailtoFor(serviceTitle?: string, isAllAges = false) {
    const subject = serviceTitle
      ? `Request for Free Consultation – Unique Stars (${serviceTitle})`
      : `Request for Free Consultation – Unique Stars`;
    const body = isAllAges
      ? `Hi Sanaz,

I would like to enquire about ${serviceTitle} services.

Here are my details:

Name / Carer Name:  
Participant Name:  
Age:  
Location:  
Preferred Contact Method (Phone/Email):  
Brief Overview / Support Needs:

Please let me know a suitable time for a consultation or if you need any additional information.

Thank you,
[Your Name]`
      : `Hi Sanaz,

I would like to book a free consultation for my child.

Here are my details:

Parent Name:  
Child’s Name:  
Child’s Age:  
Location:  
Preferred Contact Method (Phone/Email):  
Brief Concerns / What I’m Looking For:

Please let me know a suitable time for the consultation or if you need any additional information.

Thank you,
[Parent Name]`;
    return `mailto:admin@uniquestars.com.au?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* ----- SEO: page-specific meta ----- */}
      <SEO
        title="Autism, Positive Behaviour Support & Feeding Therapy Sydney | Unique Stars"
        description="Specialized autism therapy, ESDM-informed support, SOS feeding therapy, parent coaching, and Positive Behaviour Support Practitioner services for all ages and disabilities in Sydney."
        keywords="feeding therapy Sydney, paediatric feeding therapy Sydney, SOS Feeding Sydney, SOS Approach to Feeding Sydney, picky eating support Sydney, fussy eating support Sydney, feeding difficulties children Sydney, autism and feeding difficulties Sydney, sensory feeding therapy autism, food refusal support children Sydney, mealtime support children Sydney, speech delay support Sydney, social communication therapy Sydney, Positive Behaviour Support Practitioner Sydney, Positive Behaviour Support all ages disabilities, NDIS Behaviour Support Plan Sydney"
        canonical="https://uniquestars.com.au/services"
        openGraph={{
          title: 'Autism, Positive Behaviour Support & Feeding Therapy Sydney | Unique Stars',
          description:
            'Specialized autism therapy, ESDM-informed support, SOS feeding therapy, parent coaching, and Positive Behaviour Support Practitioner services for all ages and disabilities in Sydney.',
          url: 'https://uniquestars.com.au/services',
          image: '/web-app-manifest-512x512.png'
        }}
        jsonLd={jsonLd}
        faviconHref="/favicon.ico"
      />

      <Navbar />

      <main>
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #EAF7FF 0%, #FFF7DA 50%, #FFE8F0 100%)',
          minHeight: '60vh'
        }}
      >
        <Breadcrumbs />
        {/* Floating Stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-[15%] left-[8%] w-16 h-16 flex items-center justify-center animate-float-slow opacity-30"
            style={{ filter: 'drop-shadow(0 0 15px rgba(255, 200, 55, 0.8))' }}
          >
            <i className="ri-star-fill text-5xl text-[#FFC837]"></i>
          </div>
          <div
            className="absolute top-[25%] right-[12%] w-14 h-14 flex items-center justify-center animate-float-medium opacity-25"
            style={{ animationDelay: '1s' }}
          >
            <i
              className="ri-star-fill text-4xl text-[#FF4F87]"
              style={{ filter: 'drop-shadow(0 0 12px rgba(255, 79, 135, 0.7))' }}
            ></i>
          </div>
          <div
            className="absolute bottom-[30%] left-[15%] w-12 h-12 flex items-center justify-center animate-float-slow opacity-20"
            style={{ animationDelay: '2s' }}
          >
            <i
              className="ri-star-fill text-3xl text-[#4AD36D]"
              style={{ filter: 'drop-shadow(0 0 10px rgba(74, 211, 109, 0.7))' }}
            ></i>
          </div>
          <div
            className="absolute top-[40%] right-[6%] w-16 h-16 flex items-center justify-center animate-float-medium opacity-30"
            style={{ animationDelay: '1.5s' }}
          >
            <i
              className="ri-star-fill text-5xl text-[#33C8FF]"
              style={{ filter: 'drop-shadow(0 0 15px rgba(51, 200, 255, 0.8))' }}
            ></i>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-6 py-24 relative z-10 text-center">
          <div
            className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-full mb-8 border-4 border-[#33C8FF]"
            style={{
              boxShadow:
                '0 8px 30px rgba(51, 200, 255, 0.4), inset 0 2px 10px rgba(51, 200, 255, 0.2)'
            }}
          >
            <div
              className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#33C8FF] to-[#0480E8] rounded-full"
              style={{ boxShadow: '0 4px 15px rgba(51, 200, 255, 0.5)' }}
            >
              <i className="ri-service-fill text-2xl text-white"></i>
            </div>
            <span className="text-[#0A2A66] font-bold text-base">Our Services</span>
          </div>

          <h1
            className="services-hero-heading text-5xl lg:text-7xl font-extrabold text-[#0A2A66] mb-6 leading-tight"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Comprehensive{' '}
            <span
              className="bg-gradient-to-r from-[#33C8FF] via-[#0480E8] to-[#0A2A66] bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 4px 8px rgba(51, 200, 255, 0.3))' }}
            >
              Therapy Services
            </span>
          </h1>
          <p className="text-xl text-[#0A2A66] max-w-3xl mx-auto leading-relaxed">
            Evidence-based early intervention programs, feeding therapy, and Positive Behaviour Support Practitioner services designed to support children and individuals of all ages and disabilities across Sydney Inner West and beyond.
          </p>
        </div>
      </section>


      {/* Premium Services Grid */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="absolute w-16 h-16 flex items-center justify-center animate-float-slow" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 3}s` }}>
              <i className="ri-star-fill text-6xl text-[#FFC837]"></i>
            </div>
          ))}
        </div>

        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="group scroll-mt-28">
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Image Side */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-[40px] overflow-hidden border-8 border-[#0A2A66] group-hover:scale-105 transition-all duration-300" style={{ boxShadow: `0 25px 60px ${service.color}40, inset 0 -5px 20px rgba(255,255,255,0.2)` }}>
                      <img src={service.image} alt={service.title} className="w-full h-[400px] object-cover object-center" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2A66]/30 via-transparent to-transparent"></div>
                    </div>

                    {/* Floating Star Sticker */}
                    <div className="absolute -top-6 -right-6 w-12 h-12 flex items-center justify-center animate-bounce-slow">
                      <i className="ri-star-fill text-5xl" style={{ color: service.color, filter: `drop-shadow(0 0 15px ${service.color})` }}></i>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="w-20 h-20 flex items-center justify-center rounded-3xl mb-6" style={{ background: `linear-gradient(135deg, ${service.color}20 0%, white 100%)`, border: `6px solid ${service.color}`, boxShadow: `0 10px 30px ${service.color}40, inset 0 2px 10px ${service.color}20` }}>
                      <i className={`${service.icon} text-5xl`} style={{ color: service.color }}></i>
                    </div>

                    <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0A2A66] mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      {service.title}
                    </h2>

                    {'badge' in service && service.badge && (
                      <div
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm mb-6 border-2"
                        style={{
                          color: service.color,
                          borderColor: service.color,
                          backgroundColor: `${service.color}14`
                        }}
                      >
                        <i className="ri-group-fill text-lg"></i>
                        <span>{service.badge}</span>
                      </div>
                    )}

                    <p className="text-[#0A2A66] text-lg leading-relaxed mb-8">{service.description}</p>

                    <div className="space-y-4 mb-8">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0" style={{ backgroundColor: service.color, boxShadow: `0 4px 15px ${service.color}60` }}>
                            <i className="ri-checkbox-circle-fill text-xl text-white"></i>
                          </div>
                          <span className="text-[#0A2A66] text-lg">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={mailtoFor(service.title, 'isAllAges' in service && Boolean(service.isAllAges))}
                      className={`bg-gradient-to-r ${service.gradient} text-white px-10 py-5 rounded-full font-extrabold text-lg hover:scale-105 transition-all inline-flex items-center gap-3 whitespace-nowrap cursor-pointer border-4 border-[#0A2A66]`}
                      style={{ boxShadow: `0 10px 35px ${service.color}60, inset 0 2px 10px rgba(255,255,255,0.3)` }}
                    >
                      <i className="ri-mail-fill text-2xl"></i>
                      Book this Service
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive Services List for SEO/AEO */}
      <section className="py-24 bg-[#F6F8FA] relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0A2A66] mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Our Specialized <span className="text-[#33C8FF]">Support Includes</span>
            </h2>
            <p className="text-[#0A2A66] text-xl max-w-3xl mx-auto">
              We provide a wide range of evidence-based therapies tailored to each child's unique developmental journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Early intervention therapy',
              'ESDM-informed autism support',
              'Autism therapy for toddlers and preschool children',
              'Developmental therapy for children',
              'Parent coaching',
              'Social communication support',
              'Joint attention building',
              'Turn-taking and sharing',
              'Play skills development',
              'Emotional regulation support',
              'Transition support',
              'Behaviour support through play',
              'School readiness support',
              'Speech and communication delay support',
              'Feeding therapy',
              'SOS Feeding support',
              'Picky eating support',
              'Fussy eating support',
              'Sensory feeding support',
              'Food refusal support',
              'Mealtime support for families',
              'Positive Behaviour Support Practitioner services',
              'Support for all ages and disabilities',
              'Functional Behaviour Assessments (FBA)',
              'Tailored Positive Behaviour Support Plans'
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-white p-6 rounded-3xl border-2 border-[#EAF7FF] hover:border-[#33C8FF] transition-all group">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#EAF7FF] group-hover:bg-[#33C8FF] transition-colors">
                  <i className="ri-star-smile-fill text-[#33C8FF] group-hover:text-white text-xl"></i>
                </div>
                <span className="text-[#0A2A66] font-bold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section className="py-24 bg-gradient-to-br from-[#EAF7FF] via-white to-[#FFF7DA] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute w-16 h-16 flex items-center justify-center" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}>
              <i className="ri-star-fill text-6xl text-[#FFC837]"></i>
            </div>
          ))}
        </div>

        <div className="max-w-[1280px] mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-extrabold text-[#0A2A66] mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Why <span className="bg-gradient-to-r from-[#FF4F87] to-[#FF8A3D] bg-clip-text text-transparent">This Matters</span>
            </h2>
            <p className="text-[#0A2A66] text-xl max-w-2xl mx-auto">The importance of early intervention therapy</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {whyMatters.map((item, index) => (
              <div key={index} className="group relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <i className="ri-star-fill text-3xl" style={{ color: item.color, filter: `drop-shadow(0 0 10px ${item.color})` }}></i>
                </div>

                <div className="bg-white rounded-[40px] p-10 hover:scale-105 transition-all duration-300 border-6 h-full cursor-pointer" style={{ borderColor: item.color, boxShadow: `0 20px 50px ${item.color}30, inset 0 -5px 20px ${item.color}10` }}>
                  <div className="w-20 h-20 flex items-center justify-center rounded-3xl mb-6 mx-auto" style={{ background: `linear-gradient(135deg, ${item.color}20 0%, white 100%)`, border: `4px solid ${item.color}`, boxShadow: `0 10px 30px ${item.color}40, inset 0 2px 10px ${item.color}20` }}>
                    <i className={`${item.icon} text-5xl`} style={{ color: item.color }}></i>
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0A2A66] mb-4 text-center" style={{ fontFamily: 'Nunito, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-[#0A2A66] leading-relaxed text-center text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#0A2A66] via-[#0480E8] to-[#0A2A66] relative overflow-hidden premium-cta-section">
        {/* Glowing Stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-twinkle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)'
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-[1280px] mx-auto px-6 text-center relative z-10">
          <h2
            className="premium-cta-heading text-5xl lg:text-7xl font-extrabold text-white mb-8"
            style={{
              fontFamily: 'Nunito, sans-serif',
              textShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
            }}
          >
            Ready to Get {' '}
            <span
              className="bg-gradient-to-r from-[#FFC837] to-[#FFDD55] bg-clip-text text-transparent"
              style={{ filter: 'drop-shadow(0 0 20px rgba(255, 200, 55, 0.6))' }}
            >
              Started?
            </span>
          </h2>
          <p
            className="text-white text-2xl mb-12 max-w-2xl mx-auto"
            style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.3)' }}
          >
            Book a free consultation to discuss which services are right for you, your child, or your family in Sydney
          </p>
          <a
            href={mailtoFor()}
            className="cta-button bg-gradient-to-r from-[#FFC837] to-[#FFDD55] text-[#0A2A66] px-14 py-7 rounded-full font-extrabold text-2xl hover:scale-110 transition-all inline-flex items-center gap-4 whitespace-nowrap cursor-pointer border-6 border-white mx-auto"
            style={{
              boxShadow:
                '0 15px 50px rgba(255, 200, 55, 0.6), inset 0 2px 15px rgba(255, 255, 255, 0.5)'
            }}
            aria-label="Book Free Consultation"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="ri-mail-fill text-4xl"></i>
            <span>Book Free Consultation</span>
          </a>
          <p className="mt-6 text-white/95 text-lg">
            Or call us directly on{' '}
            <a
              href="tel:+61493496261"
              className="font-extrabold text-[#FFC837] hover:underline whitespace-nowrap"
            >
              +61 493 496 261
            </a>
          </p>
        </div>
      </section>
      </main>


      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');

        @keyframes float-slow { 0%, 100% { transform: translateY(0px);} 50% { transform: translateY(-30px);} }
        @keyframes float-medium { 0%, 100% { transform: translateY(0px);} 50% { transform: translateY(-20px);} }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0px) scale(1);} 50% { transform: translateY(-15px) scale(1.1);} }
        @keyframes twinkle { 0%, 100% { opacity: 0.3; transform: scale(1);} 50% { opacity: 1; transform: scale(1.5);} }

        .animate-float-slow { animation: float-slow 4s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 3s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }

        /* Mobile-only CTA adjustments (<= 768px) */
        @media (max-width: 768px) {
          /* 3) CTA Button adjustments on mobile */
          .cta-button {
            width: calc(100% - 2rem) !important;
            max-width: 520px !important;
            padding: 0.85rem 1rem !important;
            font-size: 1.1rem !important;
            gap: 0.75rem !important;
            justify-content: center !important;

            /* REMOVE BORDER ON MOBILE */
            border: none !important;
            border-width: 0 !important;

            /* maintain the rounded look and shadow */
            border-radius: 9999px !important;
            box-sizing: border-box !important;
          }

          /* slightly smaller icon on mobile */
          .cta-button i {
            font-size: 1.7rem !important;
          }
        }

        /* === Premium CTA: 320px – 375px — slightly larger but still compact === */
        @media (min-width: 320px) and (max-width: 375px) {
          .premium-cta-section .premium-cta-heading {
            font-size: 2.6rem !important;
            line-height: 1.2 !important;
            word-break: break-word !important;
          }
          .premium-cta-section .premium-cta-heading span {
            font-size: 1em !important;
          }

          .premium-cta-section .cta-button {
            font-size: 1.05rem !important;
            padding: 0.85rem 1.2rem !important;
          }
          .premium-cta-section .cta-button i {
            font-size: 1.6rem !important;
          }
        }

        /* === Services Hero: <320px — smaller heading === */
        @media (max-width: 319px) {
          .services-hero-heading {
            font-size: 2.1rem !important;
            line-height: 1.2 !important;
            word-break: break-word !important;
          }
          .services-hero-heading span {
            font-size: 1em !important;
          }
        }

        /* === Services Hero: 320px – 420px — slightly larger but still compact === */
        @media (min-width: 320px) and (max-width: 420px) {
          .services-hero-heading {
            font-size: 2.1rem !important;
            line-height: 1.2 !important;
            word-break: break-word !important;
          }
          .services-hero-heading span {
            font-size: 1em !important;
          }
        }
      `}</style>

    </div>
  );
}
