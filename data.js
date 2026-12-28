/* ALISON LOW — AI Advertising & Social Media Marketing content model.
   Exposes window.VELDEN_DATA for compatibility with the Swiss-grid router. */
(function () {
  var D = {};

  D.studio = {
    name: 'Alison Low',
    short: 'Low',
    email: 'alisonlow68@yahoo.com',
    line: 'AI advertising and social media marketing built to turn attention into measurable revenue for businesses in any industry.',
    desks: [
      { city: 'Singapore', code: 'SGP', tz: 'Asia/Singapore', coords: '1.35°N 103.82°E', address: 'Primary Base · APAC & ANZ Client Hours', hours: [9, 18] },
      { city: 'London', code: 'LDN', tz: 'Europe/London', coords: '51.51°N 0.13°W', address: 'Global Overlap · EMEA & North America', hours: [9, 17] }
    ],
    availability: 'Accepting two new retainers for Q1 2027.'
  };

  D.disciplines = [
    { id: 'ai-ads', label: 'AI Ads', abbr: 'AI' },
    { id: 'social', label: 'Social Media', abbr: 'SM' },
    { id: 'strategy', label: 'Growth Systems', abbr: 'GS' }
  ];

  D.projects = [
    {
      slug: 'maison-sere', title: 'Maison Séré', client: 'Maison Séré Skincare, Singapore', year: 2026,
      disc: ['ai-ads', 'social'], sector: 'Beauty & Skincare', city: 'Singapore', depth: 'deep', motif: 'sere', layout: 'A',
      lede: 'An AI creative-testing engine producing 96 localized paid social ads a month across Meta and TikTok.',
      summary: 'AI-driven paid social creative production, hook experimentation, and creator whitelisting that tripled profitable new-customer volume.',
      meta: { role: 'AI Ad Strategy, Paid Social, Creative System', team: 'A. Low, Creative Ops & Paid Media Lead', duration: '9 months' },
      sections: [
        { label: 'brief', body: ['Maison Séré had strong repeat loyalty in Singapore and Malaysia, yet rising CPMs were squeezing first-order profitability. Their small marketing team could only shoot one hero campaign per quarter — far too slow to keep up with short-form social fatigue across Meta, Instagram Reels, and TikTok.'] },
        { label: 'approach', body: ['We built a modular AI creative pipeline anchored in their luxury visual codes: obsidian black backgrounds, warm champagne lighting, and calm dermatological authority. Every week, AI-assisted scripting generated twelve distinct opening hooks mapped to real customer review phrases, paired with rapid visual variations tested at low budget before scaling winners.', 'Instead of replacing brand taste with generic automation, human editorial approval guarded every frame. Winning static and motion formats were localized across English, Mandarin, and Malay markets in under 48 hours.'] },
        { label: 'system', body: ['A live creative taxonomy tracked hook hold-rate, thumb-stop ratio, and contribution margin — automatically retiring fatigued concepts before CPAs crept upward.'] }
      ],
      quote: { text: 'Alison turned a single quarterly photoshoot into an always-on creative engine that still looks unmistakably like Maison Séré.', by: 'Claire Tan, Founder' },
      specimen: { name: 'Winning Ad Hook Matrix', glyph: '4.1×', set: 'META · TIKTOK · REELS · SHORTS', sample: 'Three drops on damp skin before sunrise — why barrier recovery outperforms ten-step routines.' },
      swatches: [{ name: 'Obsidian', hex: '#0E0D0B' }, { name: 'Champagne', hex: '#C8A96A' }, { name: 'Silk Cream', hex: '#F5F0E6' }, { name: 'Amber Glass', hex: '#6E4726' }],
      outcomes: [{ n: '4.1×', label: 'blended ROAS over 9 months' }, { n: '−38%', label: 'cost per new customer acquired' }, { n: '96', label: 'localized ad variants shipped monthly' }],
      credits: ['Paid Platforms — Meta Ads Manager & TikTok Ads', 'AI Workflows — Hook Mining, Localization & QA', 'Brand Photography — Maison Séré Archive'],
      plates: ['sere-hero', 'sere-hooks', 'sere-feed', 'sere-matrix', 'sere-funnel', 'sere-roas', 'sere-reel'],
      editorial: {
        ruled: {
          scope: ['AI Paid Social System', 'Hook & Angle Mining', 'Multi-Market Localization', 'Creative Fatigue Guardrails'],
          featured: ['Beauty & DTC Growth Index', 'APAC Paid Social Benchmark', 'AI Creative Playbook'],
          yearLabel: 'Twenty 2026',
          label: 'Thesis',
          thesis: 'High-converting AI advertising never looks mass-produced when brand aesthetics stay locked and experimentation moves inside the hook.',
          cols: [
            { title: 'Review-Backed Scripts', body: 'Rather than guessing what shoppers cared about, we mined 3,400 verified skincare reviews and support tickets to cluster real buyer objections into testable three-second openings.' },
            { title: 'Luxury Guardrails', body: 'Strict typography, champagne lighting, and calm pacing rules ensured every AI-accelerated asset reinforced Maison Séré’s prestige positioning instead of chasing noisy gimmicks.' }
          ]
        },
        trio: {
          headline: 'Scaling a lean skincare team from twelve seasonal ads to ninety-six tested variations every month',
          kicker: ['Maison Séré', 'Singapore & Malaysia', 'AI Paid Social 2026'],
          context: 'Customer acquisition costs had climbed 44% year-over-year as broad Meta targeting relied more heavily on creative diversity than manual interest stacks.',
          challenge: 'Increase ad throughput eightfold across three languages without inflating studio shoot costs or diluting the brand’s refined editorial identity.',
          work: ['AI Creative Testing Architecture', 'Customer Language Hook Bank', 'Meta & TikTok Media Buying', 'Bilingual & Tri-Market Adaptation', 'Weekly Thumb-Stop Reporting', 'Creator Whitelisting Briefs']
        },
        trifold: {
          title: 'Velocity without visual noise',
          body: [
            'Every Monday, performance signals from the previous seven days feed directly into our creative sprint board. Hooks that cleared 34% three-second hold rate become next week’s control frames.',
            'AI-assisted layout templates generate aspect-ratio splits (4:5, 9:16, 1:1) and headline variations while locking the serif product titles, champagne hairline dividers, and cream margins.',
            'By month three, creative fatigue stopped stalling ad spend — allowing budget to scale smoothly into regional gift seasons.'
          ],
          pull: 'When every frame obeys luxury taste, rapid AI testing compounds equity alongside revenue.',
          notes: [
            '3,400 verified reviews categorized into six recurring purchase motivators.',
            'Testing budget ring-fenced at 18% of weekly spend before graduating winners.',
            'Average creative turnaround cut from 19 working days to 48 hours.',
            'English, Simplified Chinese, and Malay copy checked by native editors.',
            'Top static carousels beat legacy video ads by 22% on first-order margin.',
            'Zero discount-heavy copy required to reach Q4 acquisition targets.'
          ]
        },
        spread: {
          range: '01—96',
          title: 'Prestige Velocity: Testing High-Volume Social Ads Without Discounting the Brand',
          abstract: 'Case documentation covering Maison Séré’s transition from quarterly studio shoots to a structured, AI-assisted creative testing loop across Southeast Asia.',
          notes: [
            '1  Hold-rate and CPA figures audited across Meta & TikTok Ads Manager, Jan–Sep 2026.',
            '2  Blended ROAS calculated against net Shopify revenue excluding shipping and tax.'
          ],
          epigraph: [
            '“Creative is the new targeting.”¹',
            '“Speed earns data; taste keeps the margin.”²'
          ],
          keywords: ['AI Advertising', 'Paid Social', 'Creative Testing', 'DTC Beauty', 'Localization'],
          essay: [
            'Most skincare brands turn to AI ads to produce cheaper volume and end up looking identical to dropship competitors. We took the opposite path: automate the research, branching, and formatting while raising the aesthetic floor.',
            'Holding the black, champagne, and silk-cream visual grammar steady freed our testing cadence to isolate what truly moved the needle — phrasing, sequencing, and buyer proof.'
          ],
          folio: 'Case Study p. 04',
          codeTitle: 'Maison Séré, Singapore',
          code: 'Campaign 01.096',
          colophon: 'APAC · Vol. 01 (2026)'
        }
      }
    },
    {
      slug: 'harbour-house', title: 'Harbour House Suites', client: 'Harbour House Hospitality, Bali & SG', year: 2026,
      disc: ['ai-ads', 'strategy'], sector: 'Hospitality & Travel', city: 'Bali', depth: 'deep', motif: 'harbour', layout: 'B',
      lede: 'Predictive search and paid social campaigns shifting 64% of weekend bookings away from OTAs to direct.',
      summary: 'A full-funnel AI booking engine aligning weather, flight capacity, and dynamic ad copy to fill boutique suites directly.',
      meta: { role: 'Full-Funnel AI Ads, Attribution, Direct Booking UX', team: 'A. Low, Paid Search Specialist', duration: '11 months' },
      sections: [
        { label: 'brief', body: ['Harbour House paid up to 22% commission on every suite booked through online travel agencies. While their cliffside property photographed beautifully, their digital advertising ran static seasonal banners that ignored flight schedules, school holidays, and feeder-city demand spikes.'] },
        { label: 'approach', body: ['We connected real-time occupancy gaps directly to AI-generated Google Search and Instagram ad copy tailored to six feeder cities — Singapore, Sydney, Tokyo, London, Hong Kong, and Dubai.', 'When midweek villas sat open three weeks ahead, spend automatically pivoted toward high-intent short-break travelers with quiet editorial retargeting that highlighted private dining and spa packages rather than slashing nightly rates.'] },
        { label: 'system', body: ['Server-side conversion tracking tied every Instagram Reel view and search click directly to confirmed direct-booking revenue, eliminating double-counted attribution.'] }
      ],
      quote: { text: 'For the first time, our ad spend knows which rooms are empty next Thursday and fills them at full rate.', by: 'Marco Bellini, General Manager' },
      specimen: { name: 'Dynamic Feeder-City Copy', glyph: '64%', set: 'GOOGLE PMAX · INSTAGRAM · YOUTUBE', sample: 'Three hours from Changi to twilight stillness — reserve a private plunge suite direct.' },
      swatches: [{ name: 'Slate Marble', hex: '#141514' }, { name: 'Warm Gold', hex: '#C8A96A' }, { name: 'Travertine', hex: '#ECE5D6' }, { name: 'Dusk', hex: '#394652' }],
      outcomes: [{ n: '64%', label: 'bookings now direct (up from 31%)' }, { n: '$420k', label: 'OTA commission saved in 11 months' }, { n: '5.3×', label: 'return on paid search & social spend' }],
      credits: ['Channels — Google Ads, Meta, YouTube Shorts', 'Tracking — Server-Side GA4 & Booking Engine API', 'Hospitality Partner — Harbour House Group'],
      plates: ['harbour-hero', 'harbour-cities', 'harbour-funnel', 'harbour-search', 'harbour-occupancy', 'harbour-reel', 'harbour-calendar'],
      editorial: {
        ruled: {
          scope: ['Predictive Search Ads', 'Feeder-City Social Funnels', 'Direct Booking Attribution', 'Dynamic Offer Copy'],
          featured: ['Boutique Hospitality Review', 'Travel Acquisition Casebook', 'AI Media Index'],
          yearLabel: 'Twenty 2026',
          label: 'Precision',
          thesis: 'Filling luxury rooms profitably requires advertising synced to calendar gaps, flight durations, and origin-city psychology — never blanket discounting.',
          cols: [
            { title: 'Occupancy-Aware Budgets', body: 'Daily PMS availability feeds govern campaign pacing so high-demand peak dates protect margin while shoulder nights automatically unlock extra reach.' },
            { title: 'City-Specific Framing', body: 'Singapore ads emphasize effortless Friday-evening escapes; London creative highlights restorative ten-day winter retreats — generated and refreshed cleanly via AI copy rules.' }
          ]
        },
        trio: {
          headline: 'Replacing third-party OTA commissions with an intelligent direct-booking acquisition pipeline',
          kicker: ['Harbour House Suites', 'Bali & Singapore', 'Direct Growth 2026'],
          context: 'Nearly 70% of suite revenue arrived through high-fee travel marketplaces, leaving the hotel with zero direct guest data for future seasonal invitations.',
          challenge: 'Win back direct intent from major OTAs with deep search budgets while keeping nightly ADR steady across high and low seasons.',
          work: ['Six-City Feeder Audience Map', 'AI Search Copy Automation', 'Instagram Editorial Retargeting', 'Direct-Booking Advantage Hooks', 'Server-Side Revenue Tracking', 'Shoulder-Season Pacing Rules']
        },
        trifold: {
          title: 'Right room, right city, right week',
          body: [
            'Luxury travelers rarely impulse-buy a villa from a generic "Book Now" banner. Our funnel opens with calm architectural video reels, captures intent on branded and long-tail search, and closes with clear direct perks.',
            'Each week, automated scripts draft localized ad headlines aligned to upcoming public holidays in six key departure hubs.',
            'Within eleven months, direct revenue doubled and average length of stay rose from 2.8 to 4.1 nights.'
          ],
          pull: 'Every dollar saved on marketplace commission compounds straight back into guest experience.',
          notes: [
            '6 primary feeder hubs tracked independently with currency-matched landing pages.',
            'AI copy rules prohibited urgency spam ("Only 1 left!") to preserve brand calm.',
            'Branded search defense recaptured 39% of clicks previously lost to OTA bidding.',
            'Direct perks (late checkout, welcome ritual) outperformed 15% discounts on margin.',
            'Server-side booking conversion events raised Google PMax signal quality markedly.',
            'Email capture from social lead ads built a 14,000-guest private launch list.'
          ]
        },
        spread: {
          range: '31—64%',
          title: 'Reclaiming the Direct Guest: Dynamic Hospitality Ads Beyond Discounting',
          abstract: 'Operational breakdown of how occupancy signals and city-level AI ad personalization cut OTA dependency in half for Harbour House Suites.',
          notes: [
            '1  Direct share measured from property management system reservations, Feb–Dec 2026.',
            '2  Estimated commission savings benchmarked against prior 18% blended OTA fee.'
          ],
          epigraph: [
            '“Never discount a room that just needed the right city.”¹',
            '“Calm creative converts high-ticket travel.”²'
          ],
          keywords: ['Hospitality Marketing', 'Direct Bookings', 'Google PMax', 'AI Copywriting', 'Travel Ads'],
          essay: [
            'Hospitality sits at the intersection of emotion and logistics. Travelers dream in twilight photography, yet book around flight hours and holiday calendars.',
            'By wiring real availability windows into quiet, gold-standard creative across search and social, Harbour House stopped subsidizing marketplaces and now owns every guest relationship outright.'
          ],
          folio: 'Case Study p. 18',
          codeTitle: 'Harbour House, Bali',
          code: 'Campaign 02.064',
          colophon: 'APAC · Vol. 02 (2026)'
        }
      }
    },
    {
      slug: 'nordic-roast', title: 'Nordic Roast Co.', client: 'Nordic Roast Roastery, Melbourne', year: 2025,
      disc: ['social', 'ai-ads'], sector: 'Food & Beverage', city: 'Melbourne', depth: 'deep', motif: 'roast', layout: 'C',
      lede: 'An organic and paid social content system that lifted coffee subscriptions 178% across six months.',
      summary: 'AI-assisted editorial calendar, short-form storytelling, and retargeting ads for an independent specialty roaster.',
      meta: { role: 'Social Media Strategy, AI Content Engine, Paid Growth', team: 'A. Low, Content Producer', duration: '6 months' },
      sections: [
        { label: 'brief', body: ['Nordic Roast sold out limited micro-lots inside their Melbourne cafes, yet their online store struggled to convert casual social followers into recurring monthly subscribers. Posting felt erratic — busy before a roast drop, silent for two weeks after.'] },
        { label: 'approach', body: ['We established an effortless content rhythm built around three repeatable pillars: morning brew rituals, origin transparency, and roast-day drops. Using AI workflow tools to repurpose one studio tasting session into twenty-eight social assets, their Instagram, TikTok, and Pinterest feeds gained steady daily cadence without agency bloat.', 'Paid retargeting ads turned every saved brew-ratio reel into a direct invitation to try a first-month tasting box.'] },
        { label: 'system', body: ['Automated comment-to-DM brewing guides converted organic engagement into email subscribers at an average cost under $0.85 per lead.'] }
      ],
      quote: { text: 'Our social feed finally feels as thoughtful as the coffee in the cup — and our subscription roster nearly tripled.', by: 'Henrik Solberg, Head Roaster' },
      specimen: { name: 'Subscription Reel Hook', glyph: '+178%', set: 'INSTAGRAM · TIKTOK · PINTEREST', sample: 'Why the cleanest cup starts twelve days after roast — and how to time your morning bag.' },
      swatches: [{ name: 'Espresso', hex: '#141210' }, { name: 'Brass Gold', hex: '#C8A96A' }, { name: 'Travertine', hex: '#EFE9DD' }, { name: 'Crema', hex: '#9E7647' }],
      outcomes: [{ n: '+178%', label: 'active monthly subscriptions, 6 mo.' }, { n: '28', label: 'social assets per tasting session' }, { n: '4.6%', label: 'avg. Instagram save-to-reach rate' }],
      credits: ['Channels — Instagram, TikTok, Meta Ads', 'Automation — Comment-to-DM Brew Guide Flow', 'Roastery Partner — Nordic Roast Co.'],
      plates: ['roast-hero', 'roast-calendar', 'roast-grid', 'roast-dm', 'roast-ads', 'roast-retention', 'roast-cohort'],
      editorial: {
        ruled: {
          scope: ['Social Content Engine', 'Short-Form Video Strategy', 'Comment-to-DM Funnel', 'Subscription Retargeting'],
          featured: ['F&B Digital Growth Review', 'Social Systems Annual', 'Retention Journal'],
          yearLabel: 'Twenty 2025',
          label: 'Cadence',
          thesis: 'Turning a single two-hour roastery filming window into a full month of crisp, educational social content and profitable subscription ads.',
          cols: [
            { title: 'One Shoot, 28 Assets', body: 'AI transcription and clip-mapping extract micro-lessons, carousel frames, email intros, and ad hooks directly from the head roaster’s tasting notes.' },
            { title: 'Saves Over Vanity Views', body: 'Brew-ratio guides earn extraordinary save rates, creating warm custom audiences that convert far more reliably than cold promo codes.' }
          ]
        },
        trio: {
          headline: 'Building an always-on social rhythm that converts coffee lovers into predictable recurring subscribers',
          kicker: ['Nordic Roast Co.', 'Melbourne, AU', 'Social & Ads 2025'],
          context: 'Strong foot traffic masked stagnant e-commerce growth: followers watched occasional cafe stories, yet rarely moved to the subscription checkout.',
          challenge: 'Maintain daily social presence with authentic founder voice while running disciplined acquisition ads on a boutique roaster’s budget.',
          work: ['Three-Pillar Content Architecture', 'AI Repurposing Workflow', 'Brew-Ratio Carousel Series', 'DM Lead-Capture Automation', 'Dynamic Meta Retargeting', 'Churn-Winback Ad Sequences']
        },
        trifold: {
          title: 'Education sells subscriptions',
          body: [
            'People subscribe when they trust the roaster to elevate their weekday morning. We swapped loud product pushes for serene, high-contrast brew education shot in morning light.',
            'Each carousel ends with a single calm cue inviting readers to comment for the exact grind-size chart — seeding high-intent lead capture directly inside Instagram.',
            'Paired with subtle tasting-box retargeting, repeat customer lifetime value climbed 41% within two quarters.'
          ],
          pull: 'Repurpose deep craft into twenty-eight calm moments instead of chasing noisy trends.',
          notes: [
            'One 2-hour monthly filming block sustains 5 posts per week plus paid ads.',
            'Instagram save rate rose from 0.9% to 4.6% on educational brew carousels.',
            'DM automation captured 6,200 qualified coffee-drinker emails in 6 months.',
            'Trial-to-ongoing subscription retention reached 73% after month two.',
            'Paid Meta ads paused automatically when limited micro-lots hit 90% sold.',
            'Zero AI-generated food imagery used — real coffee craft enhanced by AI ops.'
          ]
        },
        spread: {
          range: '01—28',
          title: 'From One Tasting Session to a Month of Recurring Demand',
          abstract: 'Blueprint for how specialty food and beverage brands can combine authentic founder footage with AI-assisted repurposing and DM capture.',
          notes: [
            '1  Subscription count verified in Recharge / Shopify Billing, Apr–Oct 2025.',
            '2  Lead-capture cost includes paid boost spend on top-performing organic guides.'
          ],
          epigraph: [
            '“Saves predict sales better than likes.”¹',
            '“Real craft upfront; intelligent leverage behind.”²'
          ],
          keywords: ['Social Media', 'F&B Marketing', 'AI Repurposing', 'Subscriptions', 'DM Funnel'],
          essay: [
            'Small hospitality and beverage brands do not need bigger content teams — they need better repurposing architecture. When a roaster explains wash processing on camera for ten minutes, there are twelve sharp hooks hidden inside.',
            'Our AI workflow surfaces those moments rapidly, keeping the brand’s authentic human tone untouched while turning everyday expertise into measurable subscriber growth.'
          ],
          folio: 'Case Study p. 32',
          codeTitle: 'Nordic Roast, Melbourne',
          code: 'Campaign 03.178',
          colophon: 'ANZ · Vol. 03 (2025)'
        }
      }
    },
    {
      slug: 'velour-realty', title: 'Velour Residences', client: 'Velour Property Advisory, London', year: 2025,
      disc: ['ai-ads', 'strategy'], sector: 'Real Estate', city: 'London', depth: 'deep', motif: 'velour', layout: 'D',
      lede: 'AI-qualified lead generation and social retargeting capturing $18.4M in private penthouse viewing requests.',
      summary: 'High-net-worth paid social, LinkedIn targeting, and automated qualification flows for a boutique residential advisory.',
      meta: { role: 'Lead-Gen Architecture, Paid Social, AI Qualification', team: 'A. Low, Performance Copywriter', duration: '8 months' },
      sections: [
        { label: 'brief', body: ['Velour represented twelve architectural penthouses priced above £3.2M. Generic portal listings attracted unqualified curiosity, wasting broker hours on unverified inquiries while failing to reach international cash buyers relocating to London.'] },
        { label: 'approach', body: ['We built an editorial Meta and LinkedIn acquisition system framed like a private architectural monograph rather than a property portal ad. Quiet qualification questions filtered timeline, investment horizon, and preferred neighborhoods before a viewing reached a senior advisor.', 'AI lead-scoring instantly synced qualified profiles to the CRM with personalized neighborhood dossiers.'] },
        { label: 'system', body: ['Lookalike models fed exclusively with verified broker-approved viewings dramatically improved ad algorithm precision in just six weeks.'] }
      ],
      quote: { text: 'Fewer leads, dramatically better conversations — eight private viewings converted before launch week ended.', by: 'James Hargrave, Managing Partner' },
      specimen: { name: 'Private Inquiry Positioning', glyph: '$18.4M', set: 'META · LINKEDIN · YOUTUBE · CRM', sample: 'Twelve double-height residences overlooking the river — private dossier available by request.' },
      swatches: [{ name: 'Steel Black', hex: '#11100E' }, { name: 'Brass Gold', hex: '#C8A96A' }, { name: 'Bouclé Cream', hex: '#F3ECE0' }, { name: 'Limestone', hex: '#B9AE9A' }],
      outcomes: [{ n: '$18.4M', label: 'qualified viewing pipeline in 8 mo.' }, { n: '68%', label: 'fewer unqualified broker calls' }, { n: '3.2×', label: 'increase in overseas buyer inquiries' }],
      credits: ['Channels — Meta, LinkedIn, High-Intent Search', 'Qualification — AI Lead Scoring & CRM Sync', 'Advisory — Velour Residences, London'],
      plates: ['velour-hero', 'velour-scoring', 'velour-creative', 'velour-dossier', 'velour-pipeline', 'velour-markets', 'velour-funnel'],
      editorial: {
        ruled: {
          scope: ['HNW Paid Social', 'AI Lead Qualification', 'LinkedIn Relocation Ads', 'CRM Signal Feedback'],
          featured: ['Luxury Property Digital Index', 'B2C High-Ticket Playbook'],
          yearLabel: 'Twenty 2025',
          label: 'Signal',
          thesis: 'High-ticket real estate ads succeed by teaching ad algorithms who actually qualifies — not by chasing the cheapest lead form.',
          cols: [
            { title: 'Offline Conversion Loops', body: 'Sending verified broker-booked viewings back to Meta and Google via API taught bidding models to ignore window-shoppers automatically.' },
            { title: 'Editorial Restraint', body: 'Dark steel framing, generous cream margins, and understated language earned immediate credibility with discerning private investors.' }
          ]
        },
        trio: {
          headline: 'Training paid social algorithms to attract serious relocation buyers rather than portal browsers',
          kicker: ['Velour Residences', 'London, UK', 'AI Lead-Gen 2025'],
          context: 'Brokers spent half their week filtering out unviable form fills generated by broad "Download Brochure" social ads.',
          challenge: 'Preserve a boutique, discreet brand presence while systematically reaching global executives and family-office buyers.',
          work: ['Editorial Ad Creative Suite', 'Multi-Step Intent Qualification', 'AI CRM Enrichment Workflow', 'Offline Conversion API Sync', 'International City Targeting', 'Broker Feedback Reporting']
        },
        trifold: {
          title: 'Quality signals beat volume',
          body: [
            'Most property agencies optimize for lowest cost per lead, flooding their sales desks with dead-end contacts. We deliberately added calm friction: architectural taste, clear price floors, and structured inquiry timing.',
            'Each submitted inquiry triggered an AI-summarized buyer brief inside the advisor’s inbox within sixty seconds, citing matching floorplans and school-catchment notes.',
            'By focusing algorithms on booked private tours, media efficiency improved every single month.'
          ],
          pull: 'When you feed ad platforms real buyer quality, broker calendars fill quietly and profitably.',
          notes: [
            'Price-band pre-qualification cut broker triage time by 68% in quarter one.',
            'International campaigns ran across Singapore, Zurich, Dubai, and New York.',
            'Ad creative styled like architectural print monographs rather than classifieds.',
            'Offline CRM events synced daily via encrypted server-side conversion API.',
            'Follow-up dossiers opened at 74% within the first hour of inquiry.',
            'Zero aggressive retargeting frequency caps kept perception discreet.'
          ]
        },
        spread: {
          range: '01—12',
          title: 'Discreet Demand: High-Ticket Acquisition Through Offline Conversion Signals',
          abstract: 'How Velour Residences shifted from cheap brochure downloads to AI-scored private viewing pipelines across five global financial hubs.',
          notes: [
            '1  Pipeline value reflects aggregate asking price of verified private viewing requests.',
            '2  Broker triage savings benchmarked against prior 6-month portal inquiry average.'
          ],
          epigraph: [
            '“Cheap leads are the most expensive mistake in real estate.”¹',
            '“Feed the algorithm revenue, not clicks.”²'
          ],
          keywords: ['Real Estate Ads', 'Lead Scoring', 'LinkedIn Ads', 'High-Ticket', 'CRM Sync'],
          essay: [
            'Marketing luxury property on social platforms demands two opposing qualities: algorithmic rigor beneath the surface and total editorial calm on screen.',
            'By pairing restrained champagne-and-cream imagery with automated backend qualification, advisors stopped chasing cold forms and focused exclusively on closing conversations.'
          ],
          folio: 'Case Study p. 46',
          codeTitle: 'Velour, London',
          code: 'Campaign 04.018',
          colophon: 'EMEA · Vol. 04 (2025)'
        }
      }
    },
    {
      slug: 'kinetix-cloud', title: 'Kinetix Cloud', client: 'Kinetix Infrastructure, San Francisco', year: 2025,
      disc: ['strategy', 'ai-ads'], sector: 'B2B SaaS', city: 'San Francisco', depth: 'concise', motif: 'kinetix', layout: 'A',
      lede: 'LinkedIn demand generation and AI ad experimentation that added +142% qualified enterprise demos in six months.',
      summary: 'Full-funnel B2B paid social, account-based messaging, and rapid creative testing for a Series B software platform.',
      meta: { role: 'B2B Growth Strategy, LinkedIn Ads, AI Messaging', team: 'A. Low, RevOps Partner', duration: '6 months' },
      sections: [
        { label: 'brief', body: ['Kinetix built respected developer infrastructure, yet their LinkedIn ads spoke in abstract buzzwords that CTOs scrolled straight past. Pipeline velocity lagged behind outbound sales targets.'] },
        { label: 'approach', body: ['We segmented buying committees into three distinct tracks — Engineering VPs, Finance Leaders, and Security Architects — deploying AI-assisted copy sprints that translated technical benchmarks into crisp one-line ROI proofs tailored to each persona.', 'Thought-leader ads from real founders outperformed polished corporate banners by 3.8× on demo quality.'] },
        { label: 'system', body: ['Bi-weekly win-loss transcripts continuously sharpened ad angles, ensuring marketing copy mirrored the exact words buyers used on closed-won calls.'] }
      ],
      quote: { text: 'Finally, B2B ads our engineers aren’t embarrassed to share — and pipeline numbers our board loves.', by: 'David Chen, VP Growth' },
      specimen: { name: 'Persona Proof Matrix', glyph: '+142%', set: 'LINKEDIN · GOOGLE SEARCH · X', sample: 'Cut cloud inference spend 34% without rewriting a single production endpoint.' },
      swatches: [{ name: 'Carbon', hex: '#10100F' }, { name: 'Brushed Gold', hex: '#C8A96A' }, { name: 'Limestone', hex: '#EDE7DB' }, { name: 'Graphite', hex: '#4B4842' }],
      outcomes: [{ n: '+142%', label: 'qualified enterprise demos, 6 mo.' }, { n: '−31%', label: 'cost per sales-qualified pipeline' }, { n: '3.8×', label: 'demo lift via founder-voice ads' }],
      credits: ['Channels — LinkedIn Campaign Manager, Google Ads', 'Pipeline — HubSpot RevOps Attribution', 'Client — Kinetix Cloud'],
      plates: ['kinetix-hero', 'kinetix-personas', 'kinetix-linkedin', 'kinetix-pipeline', 'kinetix-copy', 'kinetix-ab', 'kinetix-roi'],
      editorial: {
        ruled: {
          scope: ['B2B Demand Generation', 'LinkedIn ABM Advertising', 'Founder Thought-Leader Ads', 'AI Copy Testing'],
          featured: ['SaaS Pipeline Benchmark', 'B2B Creative Index'],
          yearLabel: 'Twenty 2025',
          label: 'Clarity',
          thesis: 'Enterprise buyers ignore jargon-filled banners. Precision persona framing and clear proof numbers drive profitable demos.',
          cols: [
            { title: 'Transcript-to-Ad Loop', body: 'Sales call transcripts reveal real buying triggers weekly, turning actual executive objections directly into LinkedIn headlines.' },
            { title: 'Three Buying Tracks', body: 'Separate messaging tracks speak directly to technical speed, CFO margin, and CISO governance without diluting any single ad.' }
          ]
        },
        trio: {
          headline: 'Replacing generic SaaS buzzwords with sharp persona-led LinkedIn advertising that earns enterprise demos',
          kicker: ['Kinetix Cloud', 'San Francisco, US', 'B2B Demand 2025'],
          context: 'Rising LinkedIn CPCs eroded ROI on broad "Book a Demo" ads aimed at mixed technical and executive audiences.',
          challenge: 'Lift sales-qualified pipeline efficiently while shortening the time between first ad touch and technical evaluation.',
          work: ['Committee Persona Matrix', 'Founder Thought-Leader System', 'AI Headline Split-Testing', 'High-Intent Search Capture', 'HubSpot Pipeline Attribution', 'Retargeting Proof Cards']
        },
        trifold: {
          title: 'Speak like the buyer',
          body: [
            'Most B2B teams promote product features inside corporate templates. We stripped away stock gradients in favor of crisp Swiss typography, concrete numbers, and authentic founder voices.',
            'Each month, twelve rapid message hypotheses launched inside matched target-account lists, retiring underperformers before wasted impressions stacked up.',
            'Qualified demos climbed 142% while cost per opportunity fell nearly a third.'
          ],
          pull: 'Concrete proof spoken in a founder’s voice outperforms every flashy SaaS banner.',
          notes: [
            'Mapped 1,200 target enterprise accounts across North America and EMEA.',
            'Zero gated e-books — ungated proof cards warmed buyers before demo clicks.',
            'Founder-profile ads achieved 3.8× higher demo-to-opportunity conversion.',
            'Retargeting carousel answered SOC-2, latency, and migration objections directly.',
            'Bi-weekly call-transcript review fueled fresh, non-generic headline copy.',
            'Clean multi-touch attribution reported directly in HubSpot dashboards.'
          ]
        },
        spread: {
          range: '01—142%',
          title: 'Human Authority in B2B Paid Social: Turning Call Transcripts into Pipeline',
          abstract: 'How Kinetix Cloud reorganized LinkedIn and search demand around specific buyer roles and continuous AI-assisted message testing.',
          notes: [
            '1  Sales-qualified demo lift measured over comparable 6-month baseline in HubSpot.',
            '2  Pipeline cost includes full LinkedIn & Google media spend plus testing allocation.'
          ],
          epigraph: [
            '“Clarity beats cleverness in enterprise ads.”¹',
            '“Your best copy already lives in sales calls.”²'
          ],
          keywords: ['B2B SaaS', 'LinkedIn Ads', 'ABM', 'AI Copywriting', 'Pipeline'],
          essay: [
            'Enterprise decision-makers scroll LinkedIn with finely tuned hype detectors. Swapping corporate slogans for calm, black-and-cream proof cards instantly separated Kinetix from noisy rivals.',
            'When marketing listens to closed-won calls and reflects that exact language back into social feeds, ad efficiency compounds quickly.'
          ],
          folio: 'Case Study p. 60',
          codeTitle: 'Kinetix, San Francisco',
          code: 'Campaign 05.142',
          colophon: 'NA · Vol. 05 (2025)'
        }
      }
    },
    {
      slug: 'aurea-studio', title: 'Aurea Pilates', client: 'Aurea Movement Studio, Singapore', year: 2024,
      disc: ['social'], sector: 'Health & Wellness', city: 'Singapore', depth: 'concise', motif: 'aurea', layout: 'B',
      lede: 'Organic Reels, local community storytelling, and founder-led social growth that sold out two new studios.',
      summary: 'Social media direction, neighborhood launch campaigns, and retention content for a boutique wellness brand.',
      meta: { role: 'Social Direction, Content Calendar, Launch Playbook', team: 'A. Low', duration: '7 months' },
      sections: [
        { label: 'brief', body: ['Opening two new boutique reformer studios in competitive Singapore neighborhoods demanded immediate founding-member demand without resorting to steep ClassPass-style discounting.'] },
        { label: 'approach', body: ['We designed a serene Instagram and TikTok visual system highlighting morning sunlight, form precision, and instructor warmth. AI scheduling and caption-variant testing optimized posting cadence around real commuter windows (06:45, 12:15, 20:30).', 'Local neighborhood creator mornings seeded authentic word-of-mouth three weeks before doors opened.'] },
        { label: 'system', body: ['Automated wait-list replies turned comment curiosity directly into trial-pack bookings with a 41% conversion rate to ongoing memberships.'] }
      ],
      quote: { text: 'Both studios hit 100% waitlist capacity before the grand opening weekend even wrapped.', by: 'Rachel Ong, Co-Founder' },
      specimen: { name: 'Waitlist Conversion Flow', glyph: '100%', set: 'INSTAGRAM · TIKTOK · GOOGLE MAPS', sample: 'Quiet strength in the morning light — founding memberships close Friday for River Valley.' },
      swatches: [{ name: 'Matte Oak', hex: '#181613' }, { name: 'Sconce Gold', hex: '#C8A96A' }, { name: 'Limewash', hex: '#ECE5D8' }, { name: 'Stone', hex: '#9D9587' }],
      outcomes: [{ n: '2/2', label: 'new studios sold out pre-launch' }, { n: '41%', label: 'trial pack to ongoing member rate' }, { n: '28k', label: 'organic local followers gained' }],
      credits: ['Channels — Instagram, TikTok, Local Google Profile', 'Community — 34 Neighborhood Creator Mornings', 'Brand — Aurea Movement Studio'],
      plates: ['aurea-hero', 'aurea-feed', 'aurea-reels', 'aurea-schedule', 'aurea-launch', 'aurea-local', 'aurea-growth'],
      editorial: {
        ruled: {
          scope: ['Organic Social Strategy', 'Studio Launch Campaigns', 'Creator Seeding', 'Local Search Visibility'],
          featured: ['Boutique Wellness Playbook', 'Social Launch Casebook'],
          yearLabel: 'Twenty 2024',
          label: 'Atmosphere',
          thesis: 'Selling out local spaces starts by broadcasting the exact feeling of stepping inside the studio — calm, architectural, and personal.',
          cols: [
            { title: 'Hyper-Local Seeding', body: 'Thirty-four trusted neighborhood instructors, architects, and founders experienced preview classes, sparking organic buzz inside exact 3 km target radii.' },
            { title: 'Commuter-Timed Cadence', body: 'Testing post timing against actual booking peaks locked in steady daily class-fill momentum across both locations.' }
          ]
        },
        trio: {
          headline: 'Selling out two boutique reformer studios purely through serene social storytelling and local community',
          kicker: ['Aurea Pilates', 'Singapore', 'Social Growth 2024'],
          context: 'Studio build-outs finished inside high-rent retail districts where delayed occupancy quickly erodes margins.',
          challenge: 'Fill founding memberships at full price without leaning on discount aggregators that churn after one trial.',
          work: ['Social Visual Grammar', 'Countdown Launch Sequence', 'Local Creator Preview Mornings', 'Reels Pacing & Audio Guide', 'Automated Waitlist DM Flow', 'Google Business Profile Optimization']
        },
        trifold: {
          title: 'Full price, full waitlist',
          body: [
            'Most fitness launches shout neon timers and half-off promos. Aurea stood out instantly by moving slowly: warm cream plaster, matte black reformers, and quiet voiceovers.',
            'Behind the scenes, AI caption testing and timing analysis doubled non-follower reach within five weeks.',
            'Every founding member joined directly via Instagram DM or local search.'
          ],
          pull: 'When a brand feels like a sanctuary online, the neighborhood books before doors open.',
          notes: [
            'Zero discount aggregator listings used during launch window.',
            'Local creator invitations prioritized authentic 3 km neighborhood reach.',
            'Instagram DM automation answered pricing, schedule, and parking questions 24/7.',
            'Reels shot purely on natural window light — minimal equipment, maximum warmth.',
            'Google Maps reviews climbed to 4.9★ inside the first 60 days.',
            'Monthly content templates handed smoothly to the in-house studio manager.'
          ]
        },
        spread: {
          range: '01—28k',
          title: 'Quiet Strength: Filling Physical Studios With Restraint and Local Social',
          abstract: 'Launch documentation detailing how Aurea Pilates sold out two Singapore studios via atmospheric Reels, creator mornings, and zero-discount social flows.',
          notes: [
            '1  Founding membership capacity confirmed at 220 active members per location.',
            '2  Follower growth measured organically across Instagram & TikTok, Mar–Oct 2024.'
          ],
          epigraph: [
            '“Taste cuts through louder than discounts.”¹',
            '“Local trust scales one street at a time.”²'
          ],
          keywords: ['Wellness', 'Local Social', 'Reels Strategy', 'Studio Launch', 'Community'],
          essay: [
            'Local businesses often assume AI and social marketing are built only for global e-commerce. In reality, high-craft visual storytelling paired with smart scheduling fills physical calendars faster than flyers ever could.',
            'By giving Aurea a serene editorial presence and frictionless DM booking, both locations hit profitability on day one.'
          ],
          folio: 'Case Study p. 74',
          codeTitle: 'Aurea, Singapore',
          code: 'Campaign 06.028',
          colophon: 'APAC · Vol. 06 (2024)'
        }
      }
    },
    {
      slug: 'meridian-auto', title: 'Meridian Motors', client: 'Meridian EV Group, Kuala Lumpur', year: 2024,
      disc: ['ai-ads', 'strategy'], sector: 'Automotive', city: 'Kuala Lumpur', depth: 'concise', motif: 'meridian', layout: 'C',
      lede: 'Predictive audience modeling and video ad funnels that cut test-drive booking costs by 47%.',
      summary: 'Full-funnel EV launch advertising combining dynamic video storytelling with showroom-synced booking optimization.',
      meta: { role: 'Media Strategy, Predictive Audiences, Video Funnel', team: 'A. Low, Paid Video Lead', duration: '5 months' },
      sections: [
        { label: 'brief', body: ['Launching an electric flagship SUV in a price-sensitive market required overcoming range anxiety quickly and converting digital curiosity into confirmed showroom test drives.'] },
        { label: 'approach', body: ['We structured a three-stage AI video funnel: 15-second highway range proofs, interactive charging-cost calculators, and hyper-local showroom booking ads synced to actual weekend slot availability.', 'Predictive lookalike pools trained on past deposit holders cut wasted impressions significantly.'] },
        { label: 'system', body: ['Automated SMS reminders lifted showroom show-up rates from 54% to 79% across four regional galleries.'] }
      ],
      quote: { text: 'Showrooms went from quiet Sundays to booked back-to-back test drives with genuinely prepared buyers.', by: 'Daniel Lim, Marketing Director' },
      specimen: { name: 'Test-Drive Funnel Lift', glyph: '−47%', set: 'YOUTUBE · META · TIKTOK · SEARCH', sample: 'Kuala Lumpur to Penang on a single charge — book a private 45-minute weekend drive.' },
      swatches: [{ name: 'Obsidian', hex: '#0E0D0B' }, { name: 'Champagne', hex: '#C8A96A' }, { name: 'Ivory', hex: '#F3EDE2' }, { name: 'Titanium', hex: '#5E5B55' }],
      outcomes: [{ n: '−47%', label: 'cost per confirmed test drive' }, { n: '79%', label: 'showroom appointment attendance' }, { n: '1,180', label: 'qualified drives booked in 5 mo.' }],
      credits: ['Channels — YouTube, Meta, Google Search, TikTok', 'Booking — Showroom Slot Sync & SMS Reminders', 'Client — Meridian EV Group'],
      plates: ['meridian-hero', 'meridian-funnel', 'meridian-video', 'meridian-geo', 'meridian-range', 'meridian-showroom', 'meridian-lift'],
      editorial: {
        ruled: {
          scope: ['Automotive Video Funnel', 'Predictive Audiences', 'Local Showroom Ads', 'Attendance Automation'],
          featured: ['Mobility Marketing Review', 'Performance Video Annual'],
          yearLabel: 'Twenty 2024',
          label: 'Momentum',
          thesis: 'High-consideration automotive launches win when video storytelling answers range anxiety before asking for a showroom visit.',
          cols: [
            { title: 'Real-Route Proof', body: 'Ads highlighted familiar interstate journeys rather than abstract battery specs, instantly neutralizing buyer hesitation.' },
            { title: 'Attendance Recovery', body: 'Digital conversion only counts when buyers arrive. Calendar-synced SMS flows boosted showroom show-up rates by 25 points.' }
          ]
        },
        trio: {
          headline: 'Connecting digital video storytelling directly to booked, high-attendance showroom test drives',
          kicker: ['Meridian Motors', 'Kuala Lumpur, MY', 'EV Launch 2024'],
          context: 'Legacy billboard and radio campaigns created broad awareness without measurable showroom attribution.',
          challenge: 'Educate first-time EV buyers on range and home charging while filling four dealerships efficiently.',
          work: ['Three-Stage Video Funnel', 'Predictive Deposit Lookalikes', 'Charging-Cost Calculator Ads', 'Geo-Fenced Showroom Offers', 'SMS Attendance Sequence', 'Sales Team Attribution Sync']
        },
        trifold: {
          title: 'From curiosity to keys',
          body: [
            'Short-form range proofs built immediate trust on YouTube Shorts and Instagram Reels. Viewers who watched past 75% unlocked local weekend test-drive slots tailored to their nearest gallery.',
            'Showroom calendars stayed balanced across weekdays and weekends via automated budget throttling.',
            'Total booked drives topped 1,180 inside five months at nearly half the prior launch CPA.'
          ],
          pull: 'Real interstate range proof moves EV buyers faster than technical spec sheets.',
          notes: [
            'Four regional showrooms integrated with independent daily slot caps.',
            'Predictive seed lists built from prior hybrid and luxury deposit holders.',
            'AI-tested copy compared home-charging savings vs. performance headlines.',
            'Automated calendar reminders cut weekend no-shows by nearly half.',
            'Zero generic stock car footage — shot on familiar local highways.',
            'Weekly dealer scorecard tied ad clicks directly to delivered vehicles.'
          ]
        },
        spread: {
          range: '01—1,180',
          title: 'Closing the Showroom Gap: Full-Funnel EV Acquisition Across Four Galleries',
          abstract: 'How Meridian Motors connected digital video, predictive audience modeling, and automated SMS reminders to transform EV launch efficiency.',
          notes: [
            '1  Test-drive volume and show-up rates verified via dealer CRM, May–Sep 2024.',
            '2  CPA reduction compared against prior flagship SUV launch benchmark.'
          ],
          epigraph: [
            '“Digital hype means nothing until the buyer drives.”¹',
            '“Answer the real fear first.”²'
          ],
          keywords: ['Automotive', 'EV Launch', 'Video Funnel', 'Predictive Ads', 'Showroom'],
          essay: [
            'Automotive marketing bridges two worlds: cinema-grade brand aspiration and pragmatic daily math. Combining calm luxury visuals with familiar highway range proof dissolved skepticism rapidly.',
            'Wiring online bookings directly to gallery attendance reminders turned ad efficiency into real dealership revenue.'
          ],
          folio: 'Case Study p. 88',
          codeTitle: 'Meridian, KL',
          code: 'Campaign 07.118',
          colophon: 'APAC · Vol. 07 (2024)'
        }
      }
    },
    {
      slug: 'clarus-clinic', title: 'Clarus Aesthetic', client: 'Clarus Medical Aesthetics, Sydney', year: 2024,
      disc: ['social', 'strategy'], sector: 'Healthcare & Clinics', city: 'Sydney', depth: 'concise', motif: 'clarus', layout: 'D',
      lede: 'Compliance-safe AI search and educational social campaigns that doubled private consultation bookings.',
      summary: 'Trust-first patient education, local SEO/search ads, and calm social media authority for a specialist clinic.',
      meta: { role: 'Compliant Ad Strategy, Social Authority, Local Search', team: 'A. Low, Medical Copy Reviewer', duration: '8 months' },
      sections: [
        { label: 'brief', body: ['Operating under strict Australian healthcare advertising regulations, Clarus could not rely on before-and-after shock ads or promotional discounts. Growth relied entirely on clinical credibility and transparent patient education.'] },
        { label: 'approach', body: ['We crafted an editorial social system led by physician Q&As, treatment science explainers, and calm cream-and-black carousel guides. Every AI-assisted script passed strict compliance checklists before scheduling.', 'Local Google Search campaigns captured high-intent treatment queries paired with serene educational landing pages.'] },
        { label: 'system', body: ['Clear inquiry triage routed cosmetic, dermatology, and restorative consultations straight to dedicated clinic coordinators.'] }
      ],
      quote: { text: 'Patients now arrive at consultations already understanding our philosophy and trusting our clinicians.', by: 'Dr. Elena Brooks, Medical Director' },
      specimen: { name: 'Compliant Authority Index', glyph: '2.1×', set: 'GOOGLE SEARCH · INSTAGRAM · YOUTUBE', sample: 'Evidence-led skin longevity explained by board-certified physicians — no hype, no shortcuts.' },
      swatches: [{ name: 'Obsidian', hex: '#12110F' }, { name: 'Champagne', hex: '#C8A96A' }, { name: 'Porcelain', hex: '#F6F2EA' }, { name: 'Warm Clay', hex: '#8A7B68' }],
      outcomes: [{ n: '2.1×', label: 'private consultations booked in 8 mo.' }, { n: '0', label: 'compliance flags or ad rejections' }, { n: '62%', label: 'bookings from organic search & social' }],
      credits: ['Channels — Google Search, Instagram, YouTube', 'Compliance — TGA & AHPRA Pre-Flight Checklist', 'Clinic — Clarus Medical Aesthetics'],
      plates: ['clarus-hero', 'clarus-compliance', 'clarus-grid', 'clarus-search', 'clarus-journey', 'clarus-triage', 'clarus-growth'],
      editorial: {
        ruled: {
          scope: ['Compliant Healthcare Ads', 'Doctor-Led Social Media', 'Local High-Intent Search', 'Patient Education Flows'],
          featured: ['Healthcare Digital Ethics Review', 'Clinical Trust Casebook'],
          yearLabel: 'Twenty 2024',
          label: 'Trust',
          thesis: 'In regulated healthcare, calm physician authority and zero-rejection compliance workflows outperform aggressive direct-response ads.',
          cols: [
            { title: 'Compliance by Design', body: 'Custom AI prompt guardrails flag restricted claims, testimonial risks, and superlatives before human clinical review.' },
            { title: 'Education Builds Referrals', body: 'Clear myth-busting carousels earn high share rates inside private patient chats, turning education into organic word-of-mouth.' }
          ]
        },
        trio: {
          headline: 'Doubling specialist clinic consultations strictly through compliant education and calm visual trust',
          kicker: ['Clarus Aesthetic', 'Sydney, AU', 'Health & Trust 2024'],
          context: 'Frequent ad account flags and generic beauty competition made aggressive paid social unsustainable and off-brand for physicians.',
          challenge: 'Scale qualified consultation volume ethically while honoring every regulatory standard in medical aesthetics.',
          work: ['AI Compliance Guardrail Prompts', 'Physician Q&A Content System', 'Local Search Intent Architecture', 'Educational Carousel Library', 'Patient Inquiry Triage Form', 'Trust-Focused Landing Pages']
        },
        trifold: {
          title: 'Credibility converts',
          body: [
            'Patients researching medical treatments seek clarity, safety, and calm tone — never flashing discount banners.',
            'Our editorial series transformed clinical consultations into crisp, dignified micro-essays published consistently across Instagram and YouTube Shorts.',
            'Consultation requests doubled with zero account warnings across eight straight months.'
          ],
          pull: 'Regulatory limits become a competitive moat when your brand leads with calm clinical clarity.',
          notes: [
            'Every ad and caption checked against a 14-point healthcare compliance matrix.',
            'Zero ad disapprovals or restricted-policy strikes over 8 consecutive months.',
            'Educational search articles drove 62% of total consultation volume organically.',
            'High-intent Google Ads focused strictly on treatment-science queries.',
            'Coordinated clinic handoff reduced initial inquiry response under 15 minutes.',
            'Patient satisfaction scores referenced digital education clarity consistently.'
          ]
        },
        spread: {
          range: '01—2.1×',
          title: 'Regulated Growth: Building AI-Accelerated Healthcare Marketing Without Risk',
          abstract: 'Case record demonstrating how strict prompt guardrails and physician-led editorial social grew Clarus Aesthetic responsibly.',
          notes: [
            '1  Private consultation bookings verified inside clinic practice software, Feb–Oct 2024.',
            '2  Compliance audit maintained zero policy violations across Google and Meta.'
          ],
          epigraph: [
            '“Safety is a luxury experience.”¹',
            '“Teach patiently; patients remember.”²'
          ],
          keywords: ['Healthcare', 'Compliance', 'Local Search', 'Social Authority', 'Clinics'],
          essay: [
            'Regulated industries — healthcare, finance, legal — often hesitate to adopt AI marketing out of compliance fear. Done thoughtfully, structured AI review workflows actually strengthen consistency and safety.',
            'By centering calm editorial design and physician expertise, Clarus doubled bookings without compromising a single ethical line.'
          ],
          folio: 'Case Study p. 102',
          codeTitle: 'Clarus, Sydney',
          code: 'Campaign 08.021',
          colophon: 'ANZ · Vol. 08 (2024)'
        }
      }
    }
  ];

  D.archive = [
    { title: 'Vervain Retail Group', disc: ['ai-ads', 'social'], sector: 'Fashion & Retail', city: 'Singapore', year: 2024, motif: 'field', hue: '#0E0D0B' },
    { title: 'Mercer Executive MBA', disc: ['strategy', 'ai-ads'], sector: 'Education', city: 'London', year: 2024, motif: 'field', hue: '#6D5427' },
    { title: 'Alder & Partners LLP', disc: ['strategy', 'social'], sector: 'Legal Services', city: 'Hong Kong', year: 2023, motif: 'field', hue: '#23201B' },
    { title: 'Sable Homewares', disc: ['social'], sector: 'Interiors', city: 'Melbourne', year: 2023, motif: 'field', hue: '#8F7139' },
    { title: 'Kova Logistics AI', disc: ['ai-ads', 'strategy'], sector: 'Logistics & B2B', city: 'Tokyo', year: 2023, motif: 'field', hue: '#1C1A16' },
    { title: 'Solstice Arts Gala', disc: ['social', 'ai-ads'], sector: 'Events', city: 'Singapore', year: 2022, motif: 'field', hue: '#534631' }
  ];

  D.pillars = [
    { n: '01', title: 'Signal first', body: 'Every campaign begins with buyer language — reviews, search queries, and sales-call objections — before a single ad is drafted.' },
    { n: '02', title: 'AI with taste', body: 'Automation accelerates research, creative branching, and localization. Human judgment guards brand tone, luxury poise, and truth.' },
    { n: '03', title: 'Any industry', body: 'Whether selling skincare, SaaS demos, luxury suites, or clinic consultations, buyer psychology and disciplined testing always apply.' },
    { n: '04', title: 'Compounding systems', body: 'We leave behind reusable hook banks, tracking loops, and reporting rhythms so your brand grows stronger every quarter.' }
  ];

  D.ledger = [
    { year: '2026', event: 'Maison Séré AI creative engine hits 4.1× blended ROAS', place: 'Singapore' },
    { year: '2026', event: 'Harbour House shifts 64% of suite bookings to direct', place: 'Bali & SG' },
    { year: '2025', event: 'Velour Residences captures $18.4M viewing pipeline', place: 'London' },
    { year: '2025', event: 'Kinetix Cloud scales qualified enterprise demos +142%', place: 'San Francisco' },
    { year: '2025', event: 'Nordic Roast subscription engine lifts active base +178%', place: 'Melbourne' },
    { year: '2024', event: 'Aurea Pilates sells out two studios pre-launch', place: 'Singapore' },
    { year: '2024', event: 'Clarus Aesthetic doubles compliant clinic consultations', place: 'Sydney' },
    { year: '2022', event: 'Launched independent AI Marketing & Paid Social practice', place: 'Global' }
  ];

  D.clients = [
    'Maison Séré', 'Harbour House Suites', 'Nordic Roast Co.', 'Velour Residences',
    'Kinetix Cloud', 'Aurea Pilates', 'Meridian Motors', 'Clarus Aesthetic',
    'Vervain Retail', 'Mercer Executive MBA', 'Alder & Partners', 'Sable Homewares'
  ];

  D.currently = [
    { k: 'scaling', v: 'AI Meta & TikTok hooks across 4 industries' },
    { k: 'building', v: 'Automated review-to-ad scripting workflows' },
    { k: 'booking', v: 'Q1 2027 advisory & retainer slots' }
  ];

  D.services = [
    { id: 'ai-ads', label: 'AI Advertising', items: ['AI creative testing systems', 'Meta, TikTok & Google PMax', 'Hook mining & localization', 'ROAS & CPA optimization'] },
    { id: 'social', label: 'Social Media', items: ['Short-form Reels & TikTok strategy', 'Editorial content calendars', 'Comment-to-DM lead capture', 'Creator seeding & whitelisting'] },
    { id: 'strategy', label: 'Growth Systems', items: ['Full-funnel acquisition architecture', 'AI lead scoring & CRM sync', 'Server-side attribution tracking', 'Multi-industry campaign audits'] }
  ];

  D.faq = [
    { q: 'Which industries do you work with?', a: 'Any industry where attention and trust drive revenue. Past campaigns span beauty, hospitality, food & beverage, real estate, B2B SaaS, wellness, automotive, healthcare, education, and professional services.' },
    { q: 'How does AI improve my advertising?', a: 'AI accelerates the slow operational work — analyzing thousands of reviews for winning hooks, drafting persona-specific variations, localizing copy across markets, and surfacing fatigue early — while brand taste and final strategy stay strictly human-led.' },
    { q: 'What does a typical engagement look like?', a: 'Clients start with either a focused 30-day AI Ad & Social Audit ($2.5k–$4.5k) or a monthly growth retainer ($4k–$12k/month) covering creative strategy, testing cadence, paid media management, and reporting.' },
    { q: 'Do I keep all creative assets and ad accounts?', a: 'Always. Every ad account, pixel, hook library, audience model, and creative template lives inside your own workspace so you retain full ownership and clean historical data.' }
  ];

  D.letter = {
    needs: ['an AI paid social engine', 'social media growth & content', 'a full-funnel ad audit', 'B2B lead generation', 'a multi-market launch'],
    starts: ['immediately', 'next month', 'next quarter', 'around our next launch', 'after an initial audit'],
    budgets: {
      USD: ['under $3k / mo', '$3k–6k / mo', '$6k–12k / mo', 'over $12k / mo'],
      SGD: ['under S$4k / mo', 'S$4k–8k / mo', 'S$8k–16k / mo', 'over S$16k / mo'],
      GBP: ['under £2.5k / mo', '£2.5k–5k / mo', '£5k–10k / mo', 'over £10k / mo']
    }
  };

  window.VELDEN_DATA = D;
})();
