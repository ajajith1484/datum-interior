import projects from './projects.json';

export { projects };

export const disciplines = [
  { name: 'Architecture', image: 'architecture', alt: 'Deep window reveal cut into a thick limewash wall', short: 'New houses, extensions and small buildings, from the first site visit to the last inspection.', shortList: 'Feasibility, concept, permits, site supervision', text: 'New houses, extensions and small public buildings. We handle the site study, planning permission and every visit to site until the last inspection.', list: 'Feasibility study, concept design, planning application, technical drawings, site supervision' },
  { name: 'Interiors', image: 'interiors', alt: 'Living room corner with a linen sofa, an oak side table and a ceramic vase', short: 'Complete interiors for homes, hotels and restaurants, down to the light fittings and fabric.', shortList: 'Space planning, joinery, lighting, styling', text: 'Complete interiors for homes, hotels, restaurants and workplaces, down to the light fittings, fabrics and door handles.', list: 'Space planning, joinery design, lighting plan, finishes and furniture schedule, styling' },
  { name: 'Renovation', image: 'renovation', alt: 'Old stone wall with a new slim steel framed window set into it', short: 'Careful work on existing buildings, keeping what has character and fixing what does not.', shortList: 'Surveys, heritage advice, structure, restoration', text: 'Careful work on existing and listed buildings. We keep what has character, repair what we can and add only what the building needs.', list: 'Measured survey, heritage advice, structural coordination, restoration details' },
  { name: 'Objects', image: 'objects', alt: 'Travertine side table and a brass table lamp on a plaster plinth', short: 'Furniture and fittings designed for our own projects and made with local workshops.', shortList: 'Tables, lighting, hardware, small editions', text: 'Furniture, lighting and fittings designed for our own projects and made in small runs with workshops we know.', list: 'Furniture design, prototypes, small editions, hardware' },
];

export const stages = [
  { image: 'stage-1', caption: 'Sketch on tracing paper', alt: 'Hand sketch of a courtyard house plan on tracing paper beside pencils and a site photo', name: 'First visit', time: '1 to 2 weeks', text: 'We walk the site or the rooms with you, listen, measure and photograph. You leave with a short brief written in your own words.' },
  { image: 'stage-2', caption: 'Card model on the cutting mat', alt: 'Card model of a courtyard house on a cutting mat', name: 'Concept', time: '3 to 6 weeks', text: 'Sketches, simple card models and a first idea of cost, so we agree on direction before anything becomes expensive.' },
  { image: 'stage-3', caption: 'Construction drawing set', alt: 'Set of construction drawings on a table', name: 'Design and permits', time: '2 to 4 months', text: 'Detailed drawings, materials and planning applications, coordinated with engineers from the very start.' },
  { image: 'stage-4', caption: 'Formwork and first walls', alt: 'Formwork and the first walls on site', name: 'Construction', time: '6 to 14 months', text: 'We are on site every week with the builder, checking details, samples and the budget, so nothing is decided by accident.' },
  { image: 'stage-5', caption: 'The finished house', alt: 'The finished courtyard house', name: 'Handover', time: '2 to 4 weeks', text: 'Snagging, styling and a final walk through together. We come back after a year to see how the place is being lived in.' },
];

export const materials = [
  ['Travertine', 'Tivoli, IT', 'Roman travertine, honed and filled', 'mat-travertine', 'Honed travertine'],
  ['Pale oak', 'Jutland, DK', 'European oak, white oiled', 'mat-pale-oak', 'Pale oak'],
  ['Limewash', 'Alentejo, PT', 'Lime plaster in three coats', 'mat-limewash', 'Limewash plaster'],
  ['Brushed brass', 'Birmingham, UK', 'Solid brass, left unlacquered', 'mat-brushed-brass', 'Brushed brass'],
  ['Terrazzo', 'Venice, IT', 'Cast terrazzo, 12 mm chip', 'mat-terrazzo', 'Terrazzo'],
  ['Linen', 'Kortrijk, BE', 'Heavy washed linen', 'mat-linen', 'Natural linen'],
  ['Board formed concrete', 'Porto, PT', 'In situ, pine board marked', 'mat-concrete', 'Board formed concrete'],
  ['Walnut', 'Ohio, US', 'Black walnut, hard wax oil', 'mat-walnut', 'Oiled walnut'],
];

export const awards = [
  ['2025', 'Dezeen Awards, shortlist', 'Hotel Mira', 'Hospitality interior'],
  ['2024', 'Wallpaper* Design Awards, best new workplace', 'Nord Workplace', 'Workplace'],
  ['2024', 'Featured in AD Spain, issue 189', 'Casa Alba Residence', 'Publication'],
  ['2023', 'Danish Design Award, honourable mention', 'Linen Apartment', 'Interior'],
  ['2022', 'ArchDaily Building of the Year, nominee', 'Ora Pavilion', 'Small building'],
];

export const principles = [
  ['Light before form', 'We study where the sun rises and sets on every site before we draw a single wall. Rooms are placed by the hours they are used.'],
  ['Few materials, used well', 'Most of our buildings use four or five materials. Fewer joints, fewer finishes and fewer things to repair in twenty years.'],
  ['Design for the next owner', 'A good house outlives its first family. We plan rooms that can change use without walls coming down.'],
];

export const team = [
  ['Inês Carvalho', 'Founder, architect', 'team-ines'],
  ['Mads Holm', 'Founder, interior architect', 'team-mads'],
  ['Rita Sousa', 'Associate, architect', 'team-rita'],
  ['Jonas Berg', 'Project architect', 'team-jonas'],
  ['Leonor Pires', 'Interior designer', 'team-leonor'],
  ['Tobias Lund', 'Workshop and furniture', 'team-tobias'],
];

export const scopes = [
  ['12 to 36 months', 'Full service', 'We design the building, the interiors and the furniture, and stay on site until handover.', 'Architecture, interiors, furniture, site visits'],
  ['4 to 12 months', 'Interiors only', 'For a home, hotel or restaurant where the shell already exists. Every room, finish and light fitting.', 'Space planning, joinery, lighting, styling'],
  ['2 to 4 weeks', 'Design consultation', 'A focused set of sessions to test a site, a budget or an idea before you commit to a full project.', 'Site visit, sketch options, cost guidance'],
];

export const faq = [
  ['How much does a project cost?', 'Our fees are usually 10 to 15 percent of the build cost for full service, and a fixed fee for interiors and consultations. We share a clear estimate after the first visit.'],
  ['Do you work outside Portugal and Denmark?', 'Yes. About a third of our projects are elsewhere in Europe. We work with a local architect of record when the law requires it.'],
  ['Can you work with our builder?', 'Of course. We are happy to work with a builder you trust, or we can suggest builders we have worked with before and run the tender.'],
  ['How long does planning permission take?', 'It depends on the city and the site. In Lisbon it is often 4 to 8 months, in Copenhagen 2 to 4. We plan the design programme around it.'],
  ['What do you need from us to start?', 'An address or a plot, a rough budget and an idea of how you want to live or work there. Photos and old drawings help, but are not required.'],
];

export const legal = {
  privacy: {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy | Datum Architecture and Interior Studio',
    metaDescription: 'Read how Datum collects, uses and protects the personal data you share through this website and project enquiries, and how to exercise your data rights.',
    items: [
      ['Who we are', 'Datum is an architecture and interior design studio with offices in Lisbon and Copenhagen. This policy explains how we handle personal data when you visit this website or contact us.'],
      ['What we collect', 'When you send an enquiry we receive your name, email address, phone number and the details you choose to share about your project. We also collect basic, anonymous statistics about how the website is used.'],
      ['How we use it', 'We use your details only to reply to your enquiry, prepare a proposal and run a project with you. We never sell your data or use it for advertising.'],
      ['How long we keep it', 'Enquiries that do not become projects are deleted after 24 months. Project records are kept for as long as the law requires for building and tax purposes.'],
      ['Your rights', 'You can ask to see, correct or delete the data we hold about you at any time by writing to hello@datum.studio. You can also complain to your local data protection authority.'],
      ['Note for template users', 'Replace this text with a policy that fits your studio, your country and the tools you use. This text is an example and not legal advice.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    metaTitle: 'Terms of Use | Datum Architecture and Interior Studio',
    metaDescription: 'Read the terms for using the Datum website, including how our drawings, photographs and texts may be used and how a project agreement with us begins.',
    items: [
      ['Using this website', 'This website shows the work and services of Datum. By using it you agree to these terms. If you do not agree, please do not use the website.'],
      ['Content and images', 'All drawings, photographs and texts on this website belong to Datum or to the photographers and clients credited. Please ask before reusing any of them.'],
      ['No offer', 'Information on this website is general. A project starts only with a written agreement that sets out scope, fees and timing.'],
      ['Links', 'We may link to other websites. We are not responsible for their content or how they handle your data.'],
      ['Changes', 'We may update these terms from time to time. The date at the top shows the latest version.'],
      ['Note for template users', 'Replace this text with terms written for your studio and reviewed for your country. This text is an example and not legal advice.'],
    ],
  },
};
