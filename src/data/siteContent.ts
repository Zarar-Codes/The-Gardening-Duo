import type { ServiceOption } from '../components/EnquiryForm';

export type ProjectCategory = 'all' | 'design' | 'clearance' | 'upcycling';

export interface ProjectItem {
  id: string;
  imageName: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  detail: string;
  layoutSpan: 'featured' | 'wide' | 'tall' | 'standard';
  alt: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'curved-border-lawn',
    imageName: 'home_design',
    title: 'Curved Mulched Border & Edged Lawn',
    category: 'design',
    categoryLabel: 'Planting & Garden Care',
    caption: 'A freshly edged lawn framed by a curved dark-mulched border, flowering shrubs and container planting.',
    detail:
      'Defined border edging, fresh mulch dressing and layered shrubs alongside potted focal foliage create a tidy, welcoming garden layout.',
    layoutSpan: 'featured',
    alt: 'Completed garden featuring a curved dark-mulched planting border, flowering shrubs, potted foliage and a neatly edged green lawn',
  },
  {
    id: 'terrace-lawn-garden',
    imageName: 'svc_design_2',
    title: 'Sandstone Terrace & Open Lawn Space',
    category: 'design',
    categoryLabel: 'Garden Design & Layout',
    caption: 'A generous paved seating terrace paired with an open, well-maintained lawn and timber boundaries.',
    detail:
      'Clean paving lines lead effortlessly from a shaded seating terrace onto an accessible lawn framed by neatly tended planting.',
    layoutSpan: 'wide',
    alt: 'Finished garden with a paved terrace, shaded outdoor seating area, neat green lawn and timber boundary fencing',
  },
  {
    id: 'pergola-clearance',
    imageName: 'home_clearance',
    title: 'Overgrown Pergola Courtyard Clearance',
    category: 'clearance',
    categoryLabel: 'Garden Clearance',
    caption: 'Dense, tangled growth cleared back to reveal a paved courtyard beneath a timber pergola.',
    detail:
      'Before-and-after clearance showing how removing dense brambles and overgrown foliage opened up a usable paved garden walkway and pergola structure.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph showing an overgrown thicket cleared to reveal a paved garden area beneath a timber pergola',
  },
  {
    id: 'side-path-gravel',
    imageName: 'gal_3',
    title: 'Side Garden Clearance & Stepping-Stone Path',
    category: 'clearance',
    categoryLabel: 'Clearance & Improvement',
    caption: 'A weed-filled narrow side garden cleared and finished with stepping stones, gravel and a neat timber platform.',
    detail:
      'Unwanted weeds were removed to turn a neglected passage between timber fences into a practical, low-maintenance gravel walkway.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph of a weed-filled narrow fenced garden cleared and resurfaced with stepping stones and gravel',
  },
  {
    id: 'upcycled-toilet-planter',
    imageName: 'gal_7_toilet',
    title: 'Creative Reuse: Repurposed Ceramic Toilet Planter',
    category: 'upcycling',
    categoryLabel: 'Creative Reuse & Upcycling',
    caption: 'An imaginative reuse example turning an old household toilet into a sculptural planter filled with blue-green ornamental grass.',
    detail:
      'Rather than sending an old ceramic bathroom fixture straight to landfill, this playful upcycling piece gives it a second life as a distinctive garden planter.',
    layoutSpan: 'standard',
    alt: 'Old white household ceramic toilet creatively repurposed as a garden planter filled with dense blue-green ornamental grass',
  },
  {
    id: 'cottage-planting-terrace',
    imageName: 'svc_design_3',
    title: 'Colourful Container & Summerhouse Garden',
    category: 'design',
    categoryLabel: 'Planting & Garden Care',
    caption: 'A lively garden combining mixed container planting, textured borders and a paved walk towards a garden summerhouse.',
    detail:
      'Varied pots, flowering perennials and seasonal textures soften the paved terrace and guide the eye through the garden.',
    layoutSpan: 'wide',
    alt: 'Established domestic garden with colourful potted plants, textured flower beds, a paved path and a blue garden summerhouse',
  },
  {
    id: 'shrub-pruning',
    imageName: 'gal_2',
    title: 'Overgrown Shrub Pruning & Reshaping',
    category: 'clearance',
    categoryLabel: 'Pruning & Maintenance',
    caption: 'Tall, unruly garden shrubs carefully pruned and shaped to restore light and neat proportions.',
    detail:
      'Selected pruning brought overgrown greenery back into tidy, balanced forms while keeping the surrounding garden tidy and accessible.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph of overgrown shrubs pruned and shaped into tidy rounded forms beside a house',
  },
  {
    id: 'upcycled-sink-planter',
    imageName: 'gal_6',
    title: 'Creative Reuse: Repurposed Pedestal Sink Planter',
    category: 'upcycling',
    categoryLabel: 'Creative Reuse & Upcycling',
    caption: 'An old ceramic pedestal bathroom basin given a new lease of life with trailing and flowering planting.',
    detail:
      'A practical example of The Gardening Duo’s reuse and repurpose ethos, pairing an unwanted household basin with colourful cascading plants.',
    layoutSpan: 'standard',
    alt: 'Repurposed white ceramic pedestal bathroom sink planted with trailing yellow and purple garden flowers',
  },
  {
    id: 'shingle-clearance',
    imageName: 'gal_4',
    title: 'Overgrown Patch Cleared & Surfaced with Shingle',
    category: 'clearance',
    categoryLabel: 'Clearance & Preparation',
    caption: 'Cuttings and tangled weeds cleared away and replaced with a tidy, edged golden shingle surface.',
    detail:
      'Removing piled green waste and overgrown weeds created a clean, practical garden section ready for everyday use.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph of an overgrown garden section cleared of weeds and finished with a neat golden shingle surface',
  },
  {
    id: 'alleyway-clearance',
    imageName: 'svc_clear_3',
    title: 'Brambled Side Passage Restored',
    category: 'clearance',
    categoryLabel: 'Garden Clearance',
    caption: 'A narrow side passage choked with dense brambles cleared completely back to clean paving.',
    detail:
      'Careful clearance along the brick boundary wall and fence restored full, clear pedestrian access.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph of a narrow brick-walled garden passage cleared of dense brambles and weeds',
  },
  {
    id: 'courtyard-chimney-feature',
    imageName: 'svc_design_4',
    title: 'Compact Courtyard Corner & Reclaimed Chimney Feature',
    category: 'upcycling',
    categoryLabel: 'Garden Design & Reuse',
    caption: 'A compact corner refreshed with dark mulch, a golden gravel inset, potted ferns and a reclaimed terracotta chimney pot.',
    detail:
      'Demonstrating how thoughtful materials and reclaimed features can bring structure and texture to smaller outdoor corners.',
    layoutSpan: 'standard',
    alt: 'Small garden courtyard corner with dark mulch, golden gravel square, potted fern and a reclaimed terracotta chimney pot',
  },
  {
    id: 'back-garden-path-clearance',
    imageName: 'gal_5',
    title: 'Overgrown Rear Garden Cleared Back to Soil & Path',
    category: 'clearance',
    categoryLabel: 'Clearance & Preparation',
    caption: 'A heavily overgrown rear garden cleared to reveal the garden path, shed and prepared planting ground.',
    detail:
      'Clearing tangled undergrowth made the full length of the garden accessible again and prepared the ground for its next chapter.',
    layoutSpan: 'standard',
    alt: 'Before and after photograph of a heavily overgrown back garden cleared to uncover the concrete path, shed and bare soil ready for planting',
  },
];

export interface ServicePathwayInfo {
  id: string;
  number: string;
  title: string;
  enquiryService: ServiceOption;
  ctaLabel: string;
}

export const WHY_CHOOSE_POINTS = [
  {
    index: '01',
    title: 'Two Personable Founders',
    body: 'You speak and work directly with Matt and Simon—the two directors and gardeners behind the business—rather than being passed between unfamiliar crews.',
  },
  {
    index: '02',
    title: 'Horticultural Knowledge',
    body: 'Both founders have invested in formal horticultural training through recognised learning organisations, bringing genuine understanding of plants, soil and seasonal care.',
  },
  {
    index: '03',
    title: 'Personal Garden Approach',
    body: 'Every garden is treated individually. Matt and Simon listen to how you want to enjoy your outdoor space before suggesting practical improvements or planting choices.',
  },
  {
    index: '04',
    title: 'More Than Basic Maintenance',
    body: 'From bespoke garden design and overgrown clearances to lawn alternatives, careful pruning, weeding and year-round upkeep, every stage of garden care is covered.',
  },
  {
    index: '05',
    title: 'Considered Resource Use',
    body: 'Where practical, the team reuses materials, repurposes garden items, works with a local recycling company to turn green waste into mulch, and rehomes suitable plants.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Get in Touch',
    description:
      'Call Matt or Simon, send an email or complete the garden enquiry form to outline what you need help with.',
  },
  {
    step: '02',
    title: 'Discuss Your Garden',
    description:
      'Share your ideas, garden requirements, any overgrown areas and the type of work you have in mind.',
  },
  {
    step: '03',
    title: 'Plan the Work',
    description:
      'Agree a practical, thoughtful approach shaped around your garden’s conditions, planting needs and preferences.',
  },
  {
    step: '04',
    title: 'Enjoy Your Outdoor Space',
    description:
      'Move forward with the agreed garden work and enjoy a tidier, healthier and more personal outdoor space.',
  },
];
