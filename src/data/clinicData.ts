import type {
  BeforeAfterCase,
  BlogArticle,
  DentistProfile,
  TestimonialItem,
  TreatmentItem,
} from '../types/clinic';

export const CLINIC_INFO = {
  name: 'DentaCure Dental Clinic',
  shortName: 'DentaCure',
  tagline: 'Evidence-Based Implant, Aligner & Restorative Dentistry',
  addressLine1: '642, 100 Feet Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
  phoneDisplay: '+91 80 4123 7890',
  phoneHref: 'tel:+918041237890',
  whatsappDisplay: '+91 98450 78901',
  whatsappNumber: '919845078901',
  email: 'care@dentacureclinic.in',
  hoursWeekday: 'Mon – Sat: 9:30 AM – 8:00 PM',
  hoursSunday: 'Sunday: 10:00 AM – 2:00 PM (By Appointment)',
  emergencyNote:
    'Same-day priority slots reserved daily between 12:00 PM and 5:00 PM for acute dental pain, trauma, or swelling.',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Indiranagar+100+Feet+Road+Bengaluru',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=12.9784,77.6408',
  images: {
    clinicInterior: '/src/assets/images/clinic_team_interior_1797686598538.jpg',
    drVikram: '/src/assets/images/dentist_lead_portrait_1797686600654.jpg',
    drPriya: '/src/assets/images/dentist_ortho_portrait_1797686601455.jpg',
    techCbct: '/src/assets/images/tech_cbct_scanner_1797686601106.jpg',
    smileBefore: '/src/assets/images/smile_before_dental_1797686602399.jpg',
    smileAfter: '/src/assets/images/smile_after_dental_1797686603070.jpg',
  },
};

export const TRUST_METRICS = [
  {
    value: 4.9,
    decimals: 1,
    suffix: ' / 5',
    label: 'Google Patient Rating',
    detail: 'Verified Clinic Profile',
  },
  {
    value: 1420,
    decimals: 0,
    suffix: '+',
    label: 'Patient Reviews',
    detail: 'Across Google & Practo',
  },
  {
    value: 14,
    decimals: 0,
    suffix: '+ Yrs',
    label: 'Clinical Experience',
    detail: 'Serving Bengaluru Since 2012',
  },
  {
    value: 6,
    decimals: 0,
    suffix: '',
    label: 'MDS Dental Specialists',
    detail: 'In-House Multi-Specialty Team',
  },
  {
    value: 12,
    decimals: 0,
    suffix: '',
    label: 'Comprehensive Treatments',
    detail: 'Preventive to Full-Arch',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: 'dental-implants',
    title: 'Dental Implants',
    category: 'Implantology & Prosthodontics',
    shortDescription:
      'Biocompatible titanium and zirconia tooth root replacements planned via 3D CBCT scans for stable chewing function.',
    duration: '2–4 Visits (Guided Protocol)',
    anesthesia: 'Local Anesthesia',
    iconType: 'implant',
    intro:
      'Dental implants replace missing tooth roots with medical-grade titanium fixtures that integrate naturally with the jawbone, supporting lifelike porcelain crowns or bridges without disturbing adjacent healthy teeth.',
    problemsAddressed: [
      'Single or multiple missing teeth causing chewing difficulty',
      'Shifting of neighbouring teeth into empty spaces',
      'Progressive jawbone resorption following tooth loss',
      'Loose or uncomfortable removable partial dentures',
    ],
    procedureSteps: [
      '3D CBCT bone volume evaluation and digital intraoral scan to map nerve pathways and bone density.',
      'Gentle surgical placement of the biocompatible implant fixture under local anesthesia using a 3D-printed surgical guide.',
      'Healing and osseointegration phase (typically 8–12 weeks) with a comfortable provisional restoration where suitable.',
      'Placement of a custom-milled zirconia or porcelain crown matched precisely to your natural tooth shade.',
    ],
    benefits: [
      'Preserves surrounding jawbone structure and facial contour',
      'Independent support without grinding down adjacent healthy teeth',
      'Restores natural biting efficiency and clear speech',
      'Long-term durability with routine brushing, flossing, and six-monthly checks',
    ],
    suitability:
      'Suitable for adults with fully developed jawbones, healthy gum tissues, and adequate bone density (or candidates for localized bone grafting). Uncontrolled diabetes or heavy smoking requires medical evaluation before planning.',
    faqs: [
      {
        question: 'Is implant placement painful?',
        answer:
          'The procedure is performed under effective local anesthesia, so you feel pressure rather than sharp pain. Mild post-procedure soreness typically settles within 2–3 days with prescribed medication.',
      },
      {
        question: 'How long does the complete process take?',
        answer:
          'From placement to final crown delivery, healing generally spans 8 to 16 weeks depending on bone quality and whether bone augmentation is needed.',
      },
    ],
  },
  {
    slug: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    category: 'Endodontics',
    shortDescription:
      'Microscopic rotary endodontics designed to disinfect infected tooth pulp calmly and preserve your natural tooth.',
    duration: '1–2 Visits (45–60 Mins)',
    anesthesia: 'Buffered Local Anesthesia',
    iconType: 'rootcanal',
    intro:
      'Root canal therapy removes inflamed or infected pulp tissue from inside the tooth, thoroughly disinfects the root canals, and seals them to stop reinfection—saving teeth that might otherwise require extraction.',
    problemsAddressed: [
      'Deep dental decay reaching the inner nerve chamber',
      'Persistent throbbing toothache or sensitivity to hot and cold',
      'Dental abscess or localized gum swelling near a tooth root',
      'Cracked or traumatized tooth with exposed pulp tissue',
    ],
    procedureSteps: [
      'Digital RVG X-ray diagnosis and profound local numbing for a comfortable, calm session.',
      'Isolation using a sterile rubber dam to keep the tooth dry and free from saliva.',
      'Precision cleaning and shaping of the root canals with flexible nickel-titanium rotary instruments.',
      'Biocompatible gutta-percha obturation and protective crown recommendation to reinforce the tooth.',
    ],
    benefits: [
      'Retains your natural tooth and natural bite sensation',
      'Relieves infection-related pain and prevents spread to surrounding bone',
      'Often completed in a single focused visit for uncomplicated cases',
    ],
    suitability:
      'Appropriate for restorable teeth with pulpitis or periapical infection where sufficient tooth structure and periodontal support remain.',
    faqs: [
      {
        question: 'Do I always need a crown after a root canal?',
        answer:
          'Back teeth (molars and premolars) experience heavy chewing forces and almost always benefit from a protective crown to prevent fracture.',
      },
      {
        question: 'Can it be completed in one sitting?',
        answer:
          'Many routine root canal cases are completed in a single 60-minute visit, while teeth with active swelling may require two appointments with intracanal medication.',
      },
    ],
  },
  {
    slug: 'teeth-whitening',
    title: 'Teeth Whitening',
    category: 'Cosmetic Dentistry',
    shortDescription:
      'Dentist-supervised enamel brightening protocols formulated to lift deep stains while protecting tooth sensitivity.',
    duration: '1 Visit (45–60 Mins)',
    anesthesia: 'Desensitizing Gel Protocol',
    iconType: 'whitening',
    intro:
      'In-clinic teeth whitening uses pH-balanced, dentist-monitored bleaching gels and protective gingival barriers to safely reduce intrinsic and extrinsic staining caused by tea, coffee, spices, and natural aging.',
    problemsAddressed: [
      'Surface and deep staining from coffee, tea, and Indian culinary spices',
      'Age-related yellowing of dental enamel',
      'Uneven tooth shade prior to social milestones or restorative work',
    ],
    procedureSteps: [
      'Pre-treatment enamel assessment, shade mapping, and professional ultrasonic scaling to clear surface tartar.',
      'Application of a protective liquid barrier over the gums and lips.',
      'Controlled application of clinical whitening gel across two to three 15-minute cycles.',
      'Post-treatment remineralizing and desensitizing fluoride/nano-hydroxyapatite varnish.',
    ],
    benefits: [
      'Noticeable shade brightening under clinical supervision',
      'Gingival protection minimizes soft-tissue irritation',
      'Desensitizing protocol supports post-visit comfort',
    ],
    suitability:
      'Ideal for adults with healthy gums and natural teeth free of untreated cavities. Note that existing fillings, crowns, or veneers do not lighten with whitening gel.',
    faqs: [
      {
        question: 'How long do whitening results last?',
        answer:
          'With mindful coffee/tea habits and good brushing, brighter shades commonly remain noticeable for 12 to 24 months, though individual stain accumulation varies.',
      },
      {
        question: 'Does whitening weaken tooth enamel?',
        answer:
          'Clinically supervised whitening formulations open enamel pores temporarily without stripping mineral structure, especially when paired with post-care remineralizing agents.',
      },
    ],
  },
  {
    slug: 'braces-and-orthodontics',
    title: 'Braces and Orthodontics',
    category: 'Orthodontics',
    shortDescription:
      'Self-ligating ceramic and metal orthodontic systems for predictable tooth alignment and balanced jaw bite correction.',
    duration: '12–24 Months',
    anesthesia: 'Non-Surgical Bonding',
    iconType: 'braces',
    intro:
      'Modern orthodontic braces gently guide teeth and jaw relationships into harmonious alignment, improving both facial aesthetics and long-term cleanability of crowded or overlapping teeth.',
    problemsAddressed: [
      'Crowded, overlapping, or rotated teeth',
      'Noticeable gaps (diastema) between front teeth',
      'Overbite, underbite, crossbite, or open bite discrepancies',
      'Jaw strain linked to uneven tooth contact',
    ],
    procedureSteps: [
      'Digital intraoral scan, orthodontic photographs, and cephalometric X-ray analysis.',
      'Custom orthodontic blueprint prepared by our MDS Orthodontist.',
      'Placement of low-profile metal or tooth-colored ceramic brackets with gentle memory wires.',
      'Periodic 4–6 week adjustment visits followed by custom retainers to preserve alignment.',
    ],
    benefits: [
      'Handles complex bite and root movement corrections reliably',
      'Tooth-colored ceramic options offer discreet everyday wear',
      'Easier brushing and lower gum inflammation once teeth align',
    ],
    suitability:
      'Effective for teenagers and adults alike, provided teeth and supporting gums are healthy prior to bonding.',
    faqs: [
      {
        question: 'Are braces suitable for adults in their 30s or 40s?',
        answer:
          'Yes. Healthy teeth can move safely at any age. Adults frequently choose ceramic braces or clear aligners for discreet workplace comfort.',
      },
    ],
  },
  {
    slug: 'invisalign-clear-aligners',
    title: 'Invisalign / Clear Aligners',
    category: 'Orthodontics',
    shortDescription:
      'Removable, virtually invisible 3D-printed aligner trays tailored from digital scans—no brackets, wires, or food restrictions.',
    duration: '6–18 Months',
    anesthesia: 'Scan-Based Custom Trays',
    iconType: 'aligners',
    intro:
      'Clear aligners move teeth in carefully calibrated micro-steps using transparent medical-grade polymer trays designed from a 3D digital impression of your mouth.',
    problemsAddressed: [
      'Mild to moderate crowding or spacing',
      'Relapse shifting after earlier childhood braces',
      'Overbite, deep bite, or narrow arch alignment',
    ],
    procedureSteps: [
      'Radiation-free 3D intraoral optical scan replacing messy putty moulds.',
      'Interactive digital simulation previewing projected tooth movement stages.',
      'Series of sequentially numbered aligners worn 20–22 hours daily, removed for meals and brushing.',
      'Bi-monthly progress checks and final retention protocol.',
    ],
    benefits: [
      'Nearly invisible in conversations, meetings, and photographs',
      'Removable for normal eating, brushing, and flossing',
      'Smooth edges minimize cheek and lip irritation',
    ],
    suitability:
      'Best suited for committed teens and adults willing to wear trays consistently for 20–22 hours per day.',
    faqs: [
      {
        question: 'Can I eat normally with clear aligners?',
        answer:
          'Yes. Simply remove the aligner trays before meals and hot beverages, brush or rinse afterward, and place them back.',
      },
    ],
  },
  {
    slug: 'smile-designing',
    title: 'Smile Designing',
    category: 'Aesthetic Dentistry',
    shortDescription:
      'Digital Smile Design combining facial proportion analysis, ultra-thin porcelain veneers, and conservative enamel contouring.',
    duration: '2–3 Visits',
    anesthesia: 'Minimal-Prep / Local as Needed',
    iconType: 'smiledesign',
    intro:
      'Digital Smile Designing harmonizes tooth proportions, gingival symmetry, and natural enamel translucency with your facial features—allowing you to preview a mock-up before any irreversible step.',
    problemsAddressed: [
      'Chipped, worn, or unevenly sized front teeth',
      'Stubborn intrinsic discoloration unresponsive to bleaching',
      'Small gaps or minor asymmetry in the smile line',
    ],
    procedureSteps: [
      'Studio smile photography, video speech analysis, and 3D digital scan.',
      'Trial smile mock-up allowing you to test-drive shape and length in your mouth.',
      'Conservative enamel preparation and placement of custom handcrafted ceramic veneers or composite bonding.',
    ],
    benefits: [
      'Natural-looking enamel translucency rather than opaque artificial white',
      'Mock-up preview supports collaborative decision-making',
      'Stain-resistant medical ceramics preserve surface luster',
    ],
    suitability:
      'Suitable for adults with healthy gums and stable bites; severe teeth grinding (bruxism) may require a protective nightguard.',
    faqs: [
      {
        question: 'Do veneers always require heavy tooth shaving?',
        answer:
          'Not always. Depending on tooth alignment, ultra-thin or minimal-preparation veneers preserve most of your natural enamel.',
      },
    ],
  },
  {
    slug: 'dental-crowns-and-bridges',
    title: 'Dental Crowns and Bridges',
    category: 'Restorative Dentistry',
    shortDescription:
      'Precision CAD/CAM monolithic zirconia and E.max ceramic restorations engineered for strength and seamless shade match.',
    duration: '2 Visits (5–7 Days)',
    anesthesia: 'Local Anesthesia',
    iconType: 'crown',
    intro:
      'Custom dental crowns reinforce weakened or root-canal-treated teeth, while fixed dental bridges span gaps left by one or more missing teeth with natural comfort.',
    problemsAddressed: [
      'Fractured, heavily filled, or root-canal-treated teeth',
      'Replacing old dark metal-margin crowns',
      'Bridging single missing teeth where implants are not chosen',
    ],
    procedureSteps: [
      'Conservative tooth shaping and digital intraoral scanning for micron-accurate margins.',
      'Shade selection under natural daylight calibration and placement of a comfortable temporary crown.',
      'Bonding of the custom-milled zirconia or lithium disilicate (E.max) restoration.',
    ],
    benefits: [
      'Metal-free aesthetics prevent dark gumline shadows',
      'CAD/CAM digital fit supports easy flossing and gum health',
      'High flexural strength for confident daily chewing',
    ],
    suitability:
      'Recommended for teeth with adequate remaining root structure and healthy periodontal support.',
    faqs: [
      {
        question: 'Zirconia vs. E.max ceramic—which is better?',
        answer:
          'E.max offers lifelike front-tooth translucency, while layered or monolithic zirconia provides superior strength for back molars.',
      },
    ],
  },
  {
    slug: 'tooth-extraction',
    title: 'Tooth Extraction',
    category: 'Oral Surgery',
    shortDescription:
      'Atraumatic simple and impacted wisdom tooth extractions with gentle tissue handling and clear recovery guidance.',
    duration: '1 Visit (20–45 Mins)',
    anesthesia: 'Local Anesthesia',
    iconType: 'extraction',
    intro:
      'While saving natural teeth is always our priority, severely decayed, fractured, or painful impacted wisdom teeth are removed using atraumatic techniques that preserve surrounding bone.',
    problemsAddressed: [
      'Impacted or partially erupted wisdom teeth causing recurring gum pain',
      'Non-restorable fractured roots or advanced tooth decay',
      'Orthodontic space creation when clinically indicated',
    ],
    procedureSteps: [
      'Digital X-ray or CBCT review to trace root curvature and nearby nerves.',
      'Thorough local numbing and gentle micro-elevation to minimize tissue trauma.',
      'Socket preservation dressing or dissolvable sutures when needed, plus written recovery care.',
    ],
    benefits: [
      'Minimal surgical trauma reduces swelling and speeds healing',
      'Preserves bone walls for future dental implant placement if needed',
    ],
    suitability:
      'Performed after reviewing medical history, blood pressure, diabetes control, and blood-thinning medications.',
    faqs: [
      {
        question: 'When can I eat after a wisdom tooth extraction?',
        answer:
          'Soft, cool foods can be taken once numbness wears off (about 3–4 hours). Avoid hot, spicy food and straws for the first 48 hours.',
      },
    ],
  },
  {
    slug: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    category: 'Children’s Care',
    shortDescription:
      'Calm, child-friendly preventive visits, fluoride protection, pit-and-fissure sealants, and gentle milk-tooth care.',
    duration: '30–45 Mins',
    anesthesia: 'Tell-Show-Do & Gentle Care',
    iconType: 'pediatric',
    intro:
      'Our pediatric specialist builds positive early dental habits through unhurried "Tell-Show-Do" visits, protecting both primary milk teeth and newly erupting permanent molars.',
    problemsAddressed: [
      'Early childhood cavities and milk-tooth pain',
      'Deep grooves on permanent molars prone to decay',
      'Thumb-sucking habits or early crowding assessment',
    ],
    procedureSteps: [
      'Child-paced acclimatization to the dental chair and gentle examination.',
      'Preventive fluoride varnish or pain-free pit-and-fissure sealants.',
      'Tooth-colored fillings or pediatric pulp care when cavities are present.',
    ],
    benefits: [
      'Reduces dental anxiety early in life',
      'Maintains milk teeth as natural space holders for permanent teeth',
    ],
    suitability:
      'Recommended from age 1 or within six months of the first baby tooth erupting, then every 6 months.',
    faqs: [
      {
        question: 'Why treat cavities in milk teeth if they will fall out?',
        answer:
          'Milk teeth guide permanent teeth into the right position and support proper chewing and speech; untreated infection can harm developing adult teeth underneath.',
      },
    ],
  },
  {
    slug: 'scaling-and-polishing',
    title: 'Scaling and Polishing',
    category: 'Preventive Care',
    shortDescription:
      'Ultrasonic calculus removal and airflow polishing to prevent gum bleeding, bad breath, and hidden periodontal loss.',
    duration: '30–40 Mins',
    anesthesia: 'Topical Gel if Sensitive',
    iconType: 'scaling',
    intro:
      'Routine professional scaling removes hardened tartar (calculus) and bacterial biofilm along and beneath the gumline that daily brushing cannot reach, keeping gums firm and breath fresh.',
    problemsAddressed: [
      'Bleeding gums while brushing or flossing',
      'Yellow or brown tartar buildup behind lower front teeth',
      'Persistent bad breath (halitosis) and surface coffee/tea stains',
    ],
    procedureSteps: [
      'Periodontal pocket check and gentle ultrasonic micro-vibrations to dislodge tartar without scraping enamel.',
      'Fine prophylaxis polishing paste to smooth tooth surfaces and lift stains.',
      'Tailored brushing and interdental flossing guidance.',
    ],
    benefits: [
      'Stops early gingivitis before bone support is affected',
      'Leaves enamel smooth, clean, and naturally bright',
    ],
    suitability:
      'Beneficial for nearly all adolescents and adults every 6 months.',
    faqs: [
      {
        question: 'Does dental scaling loosen teeth or scratch enamel?',
        answer:
          'No. Ultrasonic tips vibrate with water to break up hardened tartar without cutting enamel. If teeth feel slightly different afterward, it is simply because thick tartar blocking the spaces has been cleared.',
      },
    ],
  },
  {
    slug: 'gum-treatment',
    title: 'Gum Treatment',
    category: 'Periodontics',
    shortDescription:
      'Deep root planing, laser-assisted periodontal therapy, and soft-tissue care to stabilize gum recession and bleeding.',
    duration: '1–2 Visits',
    anesthesia: 'Local Anesthesia',
    iconType: 'gum',
    intro:
      'Healthy pink gums anchor every tooth and implant. Periodontal care treats deep bacterial pockets, chronic gum inflammation, and uneven gum contours conservatively.',
    problemsAddressed: [
      'Chronic gum bleeding, swelling, or pus discharge',
      'Receding gums exposing sensitive tooth roots',
      'Early tooth mobility caused by periodontal bone loss',
    ],
    procedureSteps: [
      'Full-mouth periodontal charting and digital bone level assessment.',
      'Deep scaling and root planing (curettage) or laser bacterial decontamination.',
      'Supportive periodontal maintenance every 3–4 months.',
    ],
    benefits: [
      'Controls gum infection and stabilizes natural teeth',
      'Reduces systemic oral inflammation burden',
    ],
    suitability:
      'Recommended for patients experiencing persistent gum bleeding, deep pockets, or diabetes-related gum sensitivity.',
    faqs: [
      {
        question: 'Can receding gums grow back on their own?',
        answer:
          'Gum tissue does not regenerate spontaneously once lost, but treating the underlying cause halts progression and targeted soft-tissue procedures can cover exposed roots where indicated.',
      },
    ],
  },
  {
    slug: 'dentures',
    title: 'Dentures',
    category: 'Prosthodontics',
    shortDescription:
      'Lightweight flexible partial dentures, BPS precision complete dentures, and implant-stabilized overdentures.',
    duration: '3–4 Visits',
    anesthesia: 'Non-Invasive Impressions',
    iconType: 'denture',
    intro:
      'Modern dentures are custom-engineered for balanced jaw support, natural lip fullness, and stable chewing—ranging from lightweight cast/flexible partials to implant-retained snap-on dentures.',
    problemsAddressed: [
      'Complete or multiple tooth loss affecting nutrition and speech',
      'Loose, clicking older dentures causing sore spots',
      'Sunken facial appearance from loss of vertical bite height',
    ],
    procedureSteps: [
      'Precision border-moulded impressions and jaw relation recording.',
      'Wax trial fitting to verify tooth shade, smile line, and speech clarity before final processing.',
      'Delivery of high-impact acrylic, cast-metal, or implant-retained denture with follow-up bite checks.',
    ],
    benefits: [
      'Restores comfortable chewing and clear pronunciation',
      'Implant-supported overdenture options prevent slipping',
    ],
    suitability:
      'Tailored for senior patients or adults missing multiple teeth seeking either removable or implant-anchored stability.',
    faqs: [
      {
        question: 'How can I stop my lower denture from moving while eating?',
        answer:
          'Placing just two dental implants in the lower jaw allows a denture to snap securely into place, dramatically improving comfort and chewing stability.',
      },
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Experienced MDS Specialists',
    description:
      'Every complex implant, root canal, aligner, and child care plan is led by a dedicated Master of Dental Surgery specialist.',
  },
  {
    number: '02',
    title: '3D Diagnostic Precision',
    description:
      'Low-dose digital X-rays, CBCT 3D bone mapping, and wireless optical intraoral scanners eliminate guesswork before treatment begins.',
  },
  {
    number: '03',
    title: 'Class-B Sterilization Protocol',
    description:
      'Seven-step instrument disinfection with sealed autoclave pouches opened chairside in front of every patient.',
  },
  {
    number: '04',
    title: 'Transparent Treatment Plans',
    description:
      'You receive visual scan walkthroughs, alternative clinical options, and clear itemized fee estimates prior to any procedure.',
  },
  {
    number: '05',
    title: 'Calm, Comfort-First Visits',
    description:
      'Topical numbing gels, buffered local anesthesia, unhurried appointments, and quiet sunlit operatories ease dental anxiety.',
  },
  {
    number: '06',
    title: 'Convenient Scheduling',
    description:
      'Extended evening hours until 8:00 PM on weekdays and Saturdays, plus dedicated Sunday morning slots by appointment.',
  },
];

export const DENTISTS: DentistProfile[] = [
  {
    slug: 'dr-vikram-sharma',
    name: 'Dr. Vikram Sharma',
    qualification: 'BDS, MDS (Prosthodontics & Crown & Bridge)',
    specialization: 'Lead Implantologist & Prosthodontist',
    experienceYears: 14,
    registrationLabel: 'KSDC Reg. No. 24819-A',
    initials: 'VS',
    image: CLINIC_INFO.images.drVikram,
    shortBio:
      'Specializes in 3D-guided dental implants, full-mouth rehabilitation, and metal-free zirconia prosthetics with 14+ years of clinical practice.',
    fullBio:
      'Dr. Vikram Sharma earned his BDS and MDS in Prosthodontics and Oral Implantology from Manipal College of Dental Sciences. Over 14 years in clinical practice, he has focused on conservative full-mouth rehabilitation, computer-guided implant placement, and biomimetic ceramic restorations tailored to Indian dietary habits.',
    clinicalFocus: [
      '3D CBCT-Guided Dental Implants',
      'Full-Mouth Rehabilitation & Bite Reconstruction',
      'Implant-Retained Overdentures',
      'CAD/CAM Zirconia & E.max Restorations',
    ],
    languages: ['English', 'Hindi', 'Kannada'],
    consultationDays: 'Mon – Sat · 10:00 AM – 7:30 PM',
  },
  {
    slug: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma',
    qualification: 'BDS, MDS (Orthodontics & Dentofacial Orthopedics)',
    specialization: 'Senior Orthodontist & Clear Aligner Specialist',
    experienceYears: 11,
    registrationLabel: 'KSDC Reg. No. 31042-A',
    initials: 'PS',
    image: CLINIC_INFO.images.drPriya,
    shortBio:
      'Certified clear aligner provider and self-ligating orthodontist focused on airway-friendly teen and adult smile alignment.',
    fullBio:
      'Dr. Priya Sharma completed her MDS in Orthodontics from Government Dental College, Bengaluru. She combines digital 3D orthodontic simulations with gentle biomechanics to correct crowding, spacing, and bite discrepancies for working professionals, students, and growing children.',
    clinicalFocus: [
      'Invisalign & Clear Aligner Therapy',
      'Self-Ligating Ceramic & Metal Braces',
      'Digital Smile Designing Coordination',
      'Early Interceptive Jaw Guidance',
    ],
    languages: ['English', 'Hindi', 'Kannada', 'Tamil'],
    consultationDays: 'Mon – Sat · 10:30 AM – 7:00 PM',
  },
  {
    slug: 'dr-arjun-nair',
    name: 'Dr. Arjun Nair',
    qualification: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    specialization: 'Microscopic Endodontist & Restorative Specialist',
    experienceYears: 10,
    registrationLabel: 'KSDC Reg. No. 33915-A',
    initials: 'AN',
    shortBio:
      'Focuses on single-visit rotary root canal therapy, retreatment of complex canals, and tooth-conserving biomimetic fillings.',
    fullBio:
      'Dr. Arjun Nair specializes in preserving compromised natural teeth using magnification, rubber-dam isolation, and gentle local anesthesia protocols. Patients appreciate his calm step-by-step explanations during root canal and restorative care.',
    clinicalFocus: [
      'Magnification-Assisted Root Canal Care',
      'Endodontic Retreatment & Post-Core Buildups',
      'Composite Tooth Bonding & Enamel Preservation',
      'Dental Trauma Management',
    ],
    languages: ['English', 'Malayalam', 'Hindi', 'Kannada'],
    consultationDays: 'Tue – Sun · 9:30 AM – 6:30 PM',
  },
  {
    slug: 'dr-meera-iyer',
    name: 'Dr. Meera Iyer',
    qualification: 'BDS, MDS (Pedodontics & Preventive Dentistry)',
    specialization: 'Pediatric & Preventive Dentist',
    experienceYears: 9,
    registrationLabel: 'KSDC Reg. No. 36284-A',
    initials: 'MI',
    shortBio:
      'Dedicated to anxiety-free children’s dental visits, preventive sealants, fluoride therapy, and gentle adolescent oral care.',
    fullBio:
      'Dr. Meera Iyer brings patience and warmth to pediatric dentistry, helping children feel safe and curious in the clinic rather than fearful. She also partners with parents on cavity prevention, nutrition guidance, and space maintenance.',
    clinicalFocus: [
      'Tell-Show-Do Anxiety-Free Child Visits',
      'Pit & Fissure Sealants and Fluoride Varnish',
      'Pediatric Pulp Therapy & Stainless/Zirconia Crowns',
      'Habit Counseling & Preventive Orthodontics',
    ],
    languages: ['English', 'Tamil', 'Kannada', 'Hindi'],
    consultationDays: 'Mon, Wed, Fri, Sat · 10:00 AM – 6:00 PM',
  },
];

export const TECHNOLOGIES = [
  {
    id: 'cbct',
    title: '3D CBCT Dental Imaging',
    subtitle: 'Low-Dose Volumetric Radiology',
    description:
      'Captures high-resolution 3D views of jawbone density, sinus anatomy, and nerve canals in seconds—essential for safe dental implant and wisdom tooth planning.',
    featured: true,
    image: CLINIC_INFO.images.techCbct,
  },
  {
    id: 'scanner',
    title: 'Wireless Intraoral 3D Scanners',
    subtitle: 'Putty-Free Digital Impressions',
    description:
      'Replaces gag-inducing alginate trays with rapid optical scanning, producing micron-accurate 3D models for aligners, crowns, and veneers.',
    featured: false,
  },
  {
    id: 'rvg',
    title: 'Digital RVG X-Rays',
    subtitle: 'Up to 80% Lower Radiation',
    description:
      'Chairside digital sensors display crystal-clear tooth and root radiographs immediately on screen so we can diagnose cavities and canals accurately.',
    featured: false,
  },
  {
    id: 'dsd',
    title: 'Digital Smile Designing (DSD)',
    subtitle: 'Visual Mock-Up Planning',
    description:
      'Overlays calibrated tooth proportions onto your smile photographs so you can preview expected aesthetics collaboratively before treatment starts.',
    featured: false,
  },
  {
    id: 'chairs',
    title: 'Ergonomic A-dec Style Dental Chairs',
    subtitle: 'Patient Posture & Shadowless LED',
    description:
      'Contoured memory-foam upholstery and glare-free surgical LED optics keep longer restorative sessions physically comfortable.',
    featured: false,
  },
  {
    id: 'autoclave',
    title: 'Class-B Vacuum Autoclave Sterilization',
    subtitle: 'Hospital-Grade Infection Control',
    description:
      'Every handpiece and surgical instrument undergoes ultrasonic enzymatic cleaning, individual pouch sealing, and biological spore-monitored steam sterilization.',
    featured: false,
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'case-smile-makeover',
    title: 'Alignment & Enamel Brightening',
    category: 'Smile Makeover',
    duration: '7 Months · Clear Aligners + Whitening',
    summary:
      'Mild upper arch crowding corrected with sequential clear aligners followed by conservative in-clinic whitening. Documented with written patient consent.',
    clinician: 'Dr. Priya Sharma, MDS',
    beforeLabel: 'Before: Mild Crowding & Staining',
    afterLabel: 'After: Aligned Arch & Natural Luster',
    beforeImage: CLINIC_INFO.images.smileBefore,
    afterImage: CLINIC_INFO.images.smileAfter,
    visualType: 'photo',
  },
  {
    id: 'case-whitening',
    title: 'Tea & Coffee Stain Removal + Shade Lift',
    category: 'Teeth Whitening',
    duration: 'Single 50-Minute Clinical Session',
    summary:
      'Ultrasonic scaling followed by pH-balanced desensitizing whitening protocol. Individual shade outcomes depend on baseline enamel tone.',
    clinician: 'Dr. Arjun Nair, MDS',
    beforeLabel: 'Before: Shade A3.5 Staining',
    afterLabel: 'After: Balanced Shade B1',
    visualType: 'whitening-shade',
  },
  {
    id: 'case-implant',
    title: 'Single Molar Guided Implant Restoration',
    category: 'Dental Implants',
    duration: '12 Weeks · Guided Implant + Zirconia Crown',
    summary:
      'Missing lower first molar restored with a titanium fixture and custom monolithic zirconia crown, restoring balanced bilateral chewing.',
    clinician: 'Dr. Vikram Sharma, MDS',
    beforeLabel: 'Before: Edentulous Molar Space',
    afterLabel: 'After: Implant Crown in Function',
    visualType: 'implant-arch',
  },
  {
    id: 'case-ortho',
    title: 'Adult Midline Diastema & Bite Alignment',
    category: 'Orthodontics',
    duration: '11 Months · Ceramic Self-Ligating Braces',
    summary:
      'Closed anterior spacing and leveled deep overbite using low-profile ceramic brackets and fixed lingual retention.',
    clinician: 'Dr. Priya Sharma, MDS',
    beforeLabel: 'Before: Anterior Spacing & Deep Bite',
    afterLabel: 'After: Closed Contacts & Balanced Bite',
    visualType: 'ortho-bite',
  },
  {
    id: 'case-restorative',
    title: 'Fractured Premolar CAD/CAM Ceramic Crown',
    category: 'Restorative Dentistry',
    duration: '2 Visits · Digital Scan & E.max Crown',
    summary:
      'Replaced failing amalgam restoration and vertical enamel crack with an adhesive lithium disilicate full-coverage crown.',
    clinician: 'Dr. Vikram Sharma, MDS',
    beforeLabel: 'Before: Cracked Premolar',
    afterLabel: 'After: Seamless E.max Crown',
    visualType: 'crown-restoration',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    patientName: 'Ananya Deshmukh',
    cityArea: 'Indiranagar, Bengaluru',
    treatment: 'Clear Aligners & Scaling',
    visitDate: 'November 2026',
    quote:
      'I put off fixing my front tooth spacing for years because I did not want metal brackets at work. Dr. Priya walked me through the 3D scan simulation on day one, explained the timeline honestly, and every check-up ran right on schedule.',
    outcome: 'Completed 9-month aligner plan with retainers',
    hasVideoStory: true,
    videoDuration: '1:42',
    videoSummary:
      'Ananya shares how wireless 3D scanning helped her preview her aligner progress without messy dental moulds.',
  },
  {
    id: 't2',
    patientName: 'Rajeshwar Kulkarni',
    cityArea: 'Koramangala, Bengaluru',
    treatment: 'Guided Dental Implant',
    visitDate: 'October 2026',
    quote:
      'After losing a lower molar, chewing on one side was giving me jaw soreness. Dr. Vikram showed me my CBCT scan slice by slice and gave a clear written estimate. The implant session felt far calmer than I expected.',
    outcome: 'Single molar implant restored after 12-week healing',
    hasVideoStory: false,
  },
  {
    id: 't3',
    patientName: 'Sneha & Aarav Menon',
    cityArea: 'Domlur, Bengaluru',
    treatment: 'Pediatric Preventive Care',
    visitDate: 'October 2026',
    quote:
      'Our seven-year-old was nervous after an earlier bad clinic visit elsewhere. Dr. Meera let him inspect the little mirror and air-water syringe first. He left smiling with preventive molar sealants done in under thirty minutes.',
    outcome: 'Preventive sealants & 6-month hygiene plan',
    hasVideoStory: true,
    videoDuration: '1:18',
    videoSummary:
      'Parents Sneha and Aarav describe the Tell-Show-Do pediatric appointment approach.',
  },
  {
    id: 't4',
    patientName: 'Karthik Subramanian',
    cityArea: 'Ulsoor, Bengaluru',
    treatment: 'Root Canal & Zirconia Crown',
    visitDate: 'September 2026',
    quote:
      'I walked in with severe molar pain on a weekday evening. Dr. Arjun numbed the tooth patiently so I felt no sharp pain at all, finished the root canal cleanly, and my new crown feels completely natural when chewing.',
    outcome: 'Single-sitting endodontics + CAD/CAM crown',
    hasVideoStory: false,
  },
];

export const CLINIC_FAQS = [
  {
    question: 'How often should I visit a dentist?',
    answer:
      'For most adults and children with stable oral health, a routine check-up and professional scaling every 6 months helps catch small cavities and early gum inflammation before they require complex treatment. Patients managing gum disease, diabetes, or dental implants may benefit from visits every 3 to 4 months.',
  },
  {
    question: 'Is root canal treatment painful?',
    answer:
      'Modern root canal therapy is performed under effective local anesthesia, making the procedure feel similar to receiving a routine dental filling. You may experience mild tenderness around the tooth for 1 to 2 days afterward, which is easily managed with standard pain relief.',
  },
  {
    question: 'How long do dental implants take?',
    answer:
      'The surgical placement of a single implant typically takes 45 to 60 minutes. Following placement, the implant integrates with your jawbone over 8 to 12 weeks (longer if bone grafting is performed) before the permanent ceramic crown is fitted.',
  },
  {
    question: 'What is the cost of teeth whitening?',
    answer:
      'In-clinic dentist-supervised whitening varies depending on the protocol chosen (standard desensitizing whitening vs. multi-cycle stain lift) and whether pre-whitening scaling is needed. During your consultation, we provide a transparent written estimate before starting.',
  },
  {
    question: 'Are braces suitable for adults?',
    answer:
      'Yes. As long as your teeth and supporting gums are healthy, orthodontic movement works reliably at 25, 40, or 55. Adults commonly opt for low-profile ceramic braces or removable clear aligners for discreet comfort.',
  },
  {
    question: 'How can I maintain healthy teeth between visits?',
    answer:
      'Brush twice daily for two minutes with a soft-bristled brush and fluoridated toothpaste, clean between teeth once daily using floss or interdental brushes, rinse with plain water after tea, coffee, or sweet snacks, and avoid using teeth to open packaging.',
  },
  {
    question: 'Do I need an appointment before visiting?',
    answer:
      'Scheduling an appointment ensures dedicated specialist time and minimal waiting. However, we reserve daily urgent slots for severe toothaches, broken teeth, or swelling—simply call our reception desk or message us on WhatsApp before heading in.',
  },
  {
    question: 'What payment options are available?',
    answer:
      'We accept UPI (Google Pay, PhonePe, Paytm), debit and credit cards, net banking, and cash, and provide itemized clinical invoices for corporate health or reimbursement claims where applicable. Phased payment milestones are available for orthodontic and implant care.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'dental-implants-complete-patient-guide',
    title: 'Dental Implants in India: Step-by-Step Guide, Healing Timeline & Care',
    category: 'Dental Implants',
    author: 'Dr. Vikram Sharma',
    authorRole: 'MDS – Prosthodontics & Implantology',
    publishedDate: 'November 18, 2026',
    readTime: '5 min read',
    excerpt:
      'Understand how 3D CBCT scans guide implant placement, what osseointegration means, and how to care for your implant crown for decades.',
    sections: [
      {
        heading: 'Why Replacing Missing Roots Matters',
        body: 'When a tooth is lost, the surrounding jawbone gradually shrinks because it no longer receives natural chewing stimulation. Neighbouring teeth also begin tilting into the gap, altering your bite. A titanium dental implant replaces the root itself, helping preserve bone volume and chewing balance.',
      },
      {
        heading: 'The Role of 3D CBCT Planning',
        body: 'Before any implant is placed, a low-dose Cone Beam CT scan measures exact bone width, height, and proximity to nerves or sinuses. Digital planning minimizes surgical surprises and keeps appointments calm and predictable.',
      },
      {
        heading: 'Long-Term Maintenance',
        body: 'Although titanium and zirconia cannot decay, the gums around an implant still need daily flossing, interdental brushing, and professional check-ups every six months to stay healthy.',
      },
    ],
    keyTakeaways: [
      '3D CBCT imaging evaluates bone volume before surgery',
      'Osseointegration typically takes 8–12 weeks before final crown fitting',
      'Daily interdental cleaning protects the gums surrounding implants',
    ],
    relatedSlugs: ['gum-bleeding-signs-and-oral-hygiene', 'root-canal-vs-extraction-guide'],
  },
  {
    slug: 'gum-bleeding-signs-and-oral-hygiene',
    title: 'Why Do Gums Bleed When Brushing? Early Signs & Safe Hygiene Habits',
    category: 'Oral Hygiene',
    author: 'Dr. Arjun Nair',
    authorRole: 'MDS – Conservative Dentistry & Endodontics',
    publishedDate: 'November 04, 2026',
    readTime: '4 min read',
    excerpt:
      'Bleeding gums are rarely caused by brushing too hard alone—they are usually the earliest warning sign of plaque inflammation along the gumline.',
    sections: [
      {
        heading: 'Understanding Gingivitis vs. Periodontitis',
        body: 'Soft bacterial plaque along the gum margin irritates gum tissue within days, causing redness and bleeding on brushing. Left uncleaned, plaque mineralizes into hard tartar (calculus), which cannot be brushed away at home and gradually affects supporting bone.',
      },
      {
        heading: 'Gentle Technique Beats Heavy Scrubbing',
        body: 'Use a soft-bristled brush angled at 45 degrees toward the gumline with short circular strokes, paired with daily flossing or interdental brushes.',
      },
    ],
    keyTakeaways: [
      'Healthy gums do not bleed during normal gentle brushing',
      'Ultrasonic scaling removes hardened tartar without harming enamel',
      'Consistent interdental cleaning prevents tartar relapse',
    ],
    relatedSlugs: ['daily-dental-care-tips-indian-diet', 'dental-implants-complete-patient-guide'],
  },
  {
    slug: 'teeth-whitening-facts-and-sensitivity',
    title: 'Professional Teeth Whitening vs. Home Remedies: What Enamel Needs',
    category: 'Teeth Whitening',
    author: 'Dr. Priya Sharma',
    authorRole: 'MDS – Orthodontics & Aesthetic Dentistry',
    publishedDate: 'October 22, 2026',
    readTime: '4 min read',
    excerpt:
      'Why abrasive charcoal powders and lemon scrubs wear down enamel, and how dentist-supervised whitening lifts stains safely.',
    sections: [
      {
        heading: 'Why Abrasive DIY Hacks Backfire',
        body: 'Baking soda, charcoal, and acidic lemon mixtures scrub away microscopic outer enamel, making teeth look temporarily cleaner while exposing yellower underlying dentin and triggering sharp cold sensitivity.',
      },
      {
        heading: 'How Supervised Clinical Whitening Works',
        body: 'Clinical protocols shield your gums carefully and use buffered, pH-balanced whitening gels followed by remineralizing hydroxyapatite or fluoride care to support comfort.',
      },
    ],
    keyTakeaways: [
      'Avoid abrasive charcoal or acidic kitchen scrubs on enamel',
      'Always clear surface tartar and cavities before whitening',
      'Existing crowns and fillings do not change shade during whitening',
    ],
    relatedSlugs: ['daily-dental-care-tips-indian-diet', 'gum-bleeding-signs-and-oral-hygiene'],
  },
  {
    slug: 'first-dental-visit-childrens-care',
    title: 'Your Child’s First Dental Visit: Building Fear-Free Habits Early',
    category: "Children's Dental Care",
    author: 'Dr. Meera Iyer',
    authorRole: 'MDS – Pedodontics & Preventive Dentistry',
    publishedDate: 'October 09, 2026',
    readTime: '4 min read',
    excerpt:
      'Practical tips for Bengaluru parents on timing the first check-up, preventing nursing cavities, and protecting permanent molars with sealants.',
    sections: [
      {
        heading: 'Start Before Pain Appears',
        body: 'Introducing children to the clinic when everything feels fine creates positive curiosity rather than fear. Our Tell-Show-Do method lets children touch and understand instruments at their own pace.',
      },
      {
        heading: 'Pit & Fissure Sealants for Age 6 Molars',
        body: 'Around age six, the first permanent molars erupt behind the baby teeth with deep chewing grooves. Painless resin sealants coat these grooves to block food and bacteria.',
      },
    ],
    keyTakeaways: [
      'Schedule a child’s first check-up around age 1 or first tooth eruption',
      'Never use the dentist as a threat for eating sweets',
      'Preventive sealants protect newly erupted age-6 permanent molars',
    ],
    relatedSlugs: ['daily-dental-care-tips-indian-diet', 'root-canal-vs-extraction-guide'],
  },
  {
    slug: 'daily-dental-care-tips-indian-diet',
    title: 'Protecting Enamel Around Tea, Filter Coffee & Spicy Meals',
    category: 'Dental Care Tips',
    author: 'Dr. Vikram Sharma',
    authorRole: 'MDS – Prosthodontics & Implantology',
    publishedDate: 'September 27, 2026',
    readTime: '3 min read',
    excerpt:
      'Simple timing tweaks—like rinsing with plain water and waiting 30 minutes before brushing—keep enamel strong around everyday Indian beverages.',
    sections: [
      {
        heading: 'The 30-Minute Rule After Acidic Drinks',
        body: 'Filter coffee, masala chai, citrus juices, and aerated drinks temporarily soften the outer mineral layer of enamel. Brushing immediately can cause microscopic wear; rinsing with plain water first lets saliva neutralize acids naturally.',
      },
      {
        heading: 'Night-Time Brushing Is Non-Negotiable',
        body: 'Saliva flow drops significantly while you sleep, leaving food debris undisturbed for eight hours. A thorough two-minute brush before bed is your highest-value daily habit.',
      },
    ],
    keyTakeaways: [
      'Rinse with plain water right after tea, coffee, or snacks',
      'Wait 30 minutes after acidic meals before brushing',
      'Night-time brushing protects enamel during low-saliva sleep hours',
    ],
    relatedSlugs: ['teeth-whitening-facts-and-sensitivity', 'gum-bleeding-signs-and-oral-hygiene'],
  },
  {
    slug: 'root-canal-vs-extraction-guide',
    title: 'Toothache Decisions: Saving a Tooth with Root Canal vs. Extraction',
    category: 'Common Dental Problems',
    author: 'Dr. Arjun Nair',
    authorRole: 'MDS – Conservative Dentistry & Endodontics',
    publishedDate: 'September 14, 2026',
    readTime: '5 min read',
    excerpt:
      'How dentists evaluate whether a decayed or cracked tooth can be comfortably saved with endodontics or needs replacement.',
    sections: [
      {
        heading: 'Why Saving Your Natural Tooth Comes First',
        body: 'No prosthetic replacement matches the natural shock-absorbing ligament of your own tooth root. Whenever sufficient healthy tooth wall and bone support remain, root canal treatment plus a protective crown is the most conservative long-term path.',
      },
      {
        heading: 'When Extraction Is Advisable',
        body: 'If a vertical root fracture extends deep below the gum or bone loss is too advanced, atraumatic extraction followed by planned implant replacement prevents chronic infection.',
      },
    ],
    keyTakeaways: [
      'Early toothache evaluation increases the chance of saving your natural tooth',
      'Digital X-rays reveal root fractures and bone support clearly',
      'Protective crowns prevent brittle post-root-canal molar fractures',
    ],
    relatedSlugs: ['dental-implants-complete-patient-guide', 'gum-bleeding-signs-and-oral-hygiene'],
  },
];
