const scienceRecords = [
  [
    "physics.html#falling-orbit",
    "Why an orbit is a kind of fall",
    "Physics",
    "A spacecraft in orbit is still pulled by gravity.",
    [
      "NASA: Gravity & Mechanics",
      "https://science.nasa.gov/learn/basics-of-space-flight/chapter3-4/"
    ],
    "motion Newton gravity orbits acceleration"
  ],
  [
    "physics.html#wave-overlap",
    "How two waves can cancel without disappearing",
    "Physics",
    "When two waves overlap in a system where superposition applies, the disturbance at each point is the sum of their separate disturbances.",
    [
      "OpenStax University Physics: Interference of Waves",
      "https://openstax.org/books/university-physics-volume-1/pages/16-5-interference-of-waves"
    ],
    "waves superposition phase interference energy"
  ],
  [
    "physics.html#light-scale",
    "Wavelength and frequency tell the same story",
    "Physics",
    "Wavelength is the distance between neighboring peaks.",
    [
      "NASA: The Electromagnetic Spectrum",
      "https://science.nasa.gov/asset/webb/the-electromagnetic-spectrum-with-hubble-webb-and-spitzer-highlights/"
    ],
    "light electromagnetic spectrum wavelength frequency"
  ],
  [
    "physics.html#measuring-gravity",
    "How a detector records a passing gravitational wave",
    "Physics",
    "A gravitational wave can change the measured lengths of perpendicular arms by different amounts.",
    [
      "LIGO: First Detection",
      "https://www.ligo.caltech.edu/page/press-release-gw150914"
    ],
    "gravity waves LIGO interferometer black holes evidence"
  ],
  [
    "astronomy.html#planet-transits",
    "How to find a planet in a dip of light",
    "Astronomy",
    "When a planet crosses in front of its star from our point of view, it blocks a small fraction of the star’s light.",
    [
      "NASA: What’s a Transit?",
      "https://science.nasa.gov/exoplanets/whats-a-transit/"
    ],
    "exoplanets transit light curve photometry"
  ],
  [
    "astronomy.html#telescope-bands",
    "Why one telescope can’t see everything",
    "Astronomy",
    "Hubble and Webb overlap in some wavelengths, but Hubble can observe visible and ultraviolet light as well as some near-infrared, while Webb is designed primarily for infrared.",
    [
      "NASA: Hubble vs. Webb",
      "https://science.nasa.gov/mission/hubble/observatory/hubble-vs-webb/"
    ],
    "telescopes Hubble Webb visible infrared images"
  ],
  [
    "astronomy.html#stretched-spectra",
    "The difference between red light and redshift",
    "Astronomy",
    "Redshift is a change in wavelength, not simply a red-looking object.",
    [
      "NASA: Hubble Cosmological Redshift",
      "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/"
    ],
    "astronomy spectrum redshift expansion wavelength"
  ],
  [
    "astronomy.html#light-travel",
    "Why looking farther means seeing earlier",
    "Astronomy",
    "Light takes time to travel.",
    [
      "NASA: How Does Webb See Back in Time?",
      "https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-see-back-in-time/"
    ],
    "lookback time light-year cosmic timeline galaxies"
  ],
  [
    "m87.html#observed-ring",
    "What the ring actually shows",
    "Astronomy",
    "An observed ring of radio emission surrounds a central depression, not a visible boundary.",
    [
      "EHT Collaboration: First M87 Results I",
      "https://doi.org/10.3847/2041-8213/AB0EC7"
    ],
    "astronomy black hole M87 EHT ring shadow event horizon radio"
  ],
  [
    "m87.html#earth-array",
    "Why station spacing mattered",
    "Astronomy",
    "Read how long baselines and measurements of radio waves sharpened the view of M87.",
    [
      "ESO: Event Horizon Telescope",
      "https://www.eso.org/public/science/event-horizon/"
    ],
    "astronomy radio telescope M87 interferometry angular resolution baseline"
  ],
  [
    "m87.html#independent-images",
    "How researchers checked the ring wasn’t an artifact",
    "Astronomy",
    "Independent imaging teams and simulated data tested which features of the ring could be trusted.",
    [
      "EHT Collaboration: First M87 Results IV",
      "https://eventhorizontelescope.org/publications/first-m87-event-horizon-telescope-results-iv-imaging-central-supermassive-black"
    ],
    "astronomy M87 black hole reconstruction independent imaging methods"
  ],
  [
    "gw150914.html#laser-strain",
    "Strain is a fractional change",
    "Physics",
    "Compare the optical measurement with the filtered trace plotted from real detector data.",
    [
      "GWOSC: GW150914 Data Release",
      "https://gwosc.org/s/events/GW150914/GW150914.html"
    ],
    "LIGO GW150914 strain gravitational waves laser interference"
  ],
  [
    "gw150914.html#chirp-merger",
    "The signal sped up as the black holes drew together",
    "Physics",
    "Read how the measured chirp maps onto a model of two black holes merging.",
    [
      "LIGO and Virgo: Observation of Gravitational Waves from a Binary Black Hole Merger",
      "https://doi.org/10.1103/PhysRevLett.116.061102"
    ],
    "LIGO GW150914 gravitational waves black holes chirp inferred merger"
  ],
  [
    "gw150914.html#detection-checks",
    "Matching lines were the beginning, not the end",
    "Physics",
    "Read why the two traces matter and how the collaboration estimated noise coincidences.",
    [
      "LIGO and Virgo: Discovery Paper Preprint",
      "https://arxiv.org/abs/1602.03837"
    ],
    "LIGO GW150914 gravitational waves detection statistical noise significance"
  ],
  [
    "thermal.html#heat-vs-temp",
    "Temperature is not a heat meter",
    "Physics",
    "Distinguish temperature, energy transfer, and the thermal state of an object.",
    [
      "OpenStax: Heat Transfer, Specific Heat, and Calorimetry",
      "https://openstax.org/books/university-physics-volume-2/pages/1-4-heat-transfer-specific-heat-and-calorimetry"
    ],
    "heat temperature specific heat thermal physics warming energy"
  ],
  [
    "thermal.html#transfer-paths",
    "How does energy get from here to there?",
    "Physics",
    "Compare conduction, convection, and radiation.",
    [
      "OpenStax: Mechanisms of Heat Transfer",
      "https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer"
    ],
    "heat temperature conduction convection radiation thermal physics"
  ],
  [
    "thermal.html#melting-plateau",
    "Why melting ice can take in energy without getting warmer",
    "Physics",
    "Explain why adding energy can change the mixture of solid and liquid rather than temperature.",
    [
      "OpenStax: Phase Changes",
      "https://openstax.org/books/university-physics-volume-2/pages/1-5-phase-changes"
    ],
    "heat temperature latent melting ice phase change"
  ],
  [
    "thermal.html#water-buffer",
    "Why water blunts temperature swings",
    "Physics",
    "Connect water’s specific heat to a coastal temperature pattern while noting where the simple model stops.",
    [
      "USGS: Specific Heat Capacity and Water",
      "https://www.usgs.gov/water-science-school/science/specific-heat-capacity-and-water"
    ],
    "heat temperature water climate coastal thermal inertia"
  ],
  ["starlight.html#transit-signal", "First a wobble, then a shadow", "Astronomy", "Compare the original spectroscopy and the follow-up transit observations.", ["Charbonneau et al. (2000): Detection of Planetary Transits", "https://arxiv.org/abs/astro-ph/9911436"], "HD 209458 b exoplanet transit radial velocity discovery hot Jupiter"],
  ["starlight.html#transit-gaps", "When Earth gets in the way", "Astronomy", "Compare gaps in four real Hubble observations and learn what phase alignment does.", ["Brown et al. (2001): HST Time-Series Photometry", "https://arxiv.org/abs/astro-ph/0101336"], "HD 209458 b exoplanet transit Hubble STIS gaps Earth occultation phase folding data"],
  ["starlight.html#transit-radius", "From transit depth to a planet’s radius", "Astronomy", "Estimate a radius ratio, then read why the real star’s limb darkening matters.", ["NASA Ames: Light Curve of a Planet Transiting Its Star", "https://science.nasa.gov/resource/light-curve-of-a-planet-transiting-its-star/"], "HD 209458 b exoplanet transit radius dip depth limb darkening square root"],
  ["starlight.html#transit-air", "A planet’s atmosphere can change the depth", "Astronomy", "Read how sodium affected the transit depth at neighboring wavelengths.", ["Charbonneau et al. (2002): Detection of an Extrasolar Planet Atmosphere", "https://arxiv.org/abs/astro-ph/0111544"], "HD 209458 b exoplanet transit sodium absorption transmission spectroscopy atmosphere"],
  ["chemistry.html#atomic-identity", "What makes an atom carbon?", "Chemistry", "Compare carbon isotopes, chlorine and chloride by counting subatomic particles.", ["OpenStax: Atomic Structure and Symbolism", "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism"], "chemistry isotopes atom protons neutrons electrons carbon chloride"],
  ["chemistry.html#periodic-patterns", "Why the periodic table has columns", "Chemistry", "Read patterns across elements and see why atomic weight is not a mass number.", ["OpenStax: The Periodic Table", "https://openstax.org/books/chemistry-2e/pages/2-5-the-periodic-table"], "chemistry periodic table group alkali metals chlorine atomic weight"],
  ["chemistry.html#crystal-vs-molecule", "When a formula counts, and when it gives a ratio", "Chemistry", "Compare water molecules with the ionic lattice in a crystal of table salt.", ["OpenStax: Ionic and Molecular Compounds", "https://openstax.org/books/chemistry-2e/pages/2-6-ionic-and-molecular-compounds"], "chemistry ionic covalent bond formula lattice NaCl water"],
  ["chemistry.html#dissolved-salt", "Where does a grain of salt go in water?", "Chemistry", "Follow mobile ions and contrast them with dissolved sugar molecules.", ["OpenStax: Electrolytes", "https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes"], "chemistry electrolyte polarity dissolved salt sodium chloride water"],
  ["chemistry.html#ocean-ph", "How carbon dioxide changes seawater", "Chemistry", "Read how carbon dioxide shifts pH and affects carbonate availability.", ["NOAA: What is Ocean Acidification?", "https://oceanacidification.noaa.gov/What-is-ocean-acidification/"], "chemistry ocean acidification pH carbonate bicarbonate carbon dioxide seawater"],
  ["aloha.html#same-place", "Why come back to the same spot?", "Chemistry", "Read what a near-surface cruise average at a fixed station represents.", ["Hawaii Ocean Time-series: Surface CO\u2082 metadata", "https://hahana.soest.hawaii.edu/hot/hotco2/HOT_surface_CO2_readme.pdf"], "Station ALOHA Hawaii ocean pH acidification sampling"],
  ["aloha.html#two-methods", "Two routes to seawater pH", "Chemistry", "Compare a dye measurement with a calculation based on measured carbon and alkalinity.", ["Hawaii Ocean Time-series: Surface CO\u2082 metadata", "https://hahana.soest.hawaii.edu/hot/hotco2/HOT_surface_CO2_readme.pdf"], "Station ALOHA Hawaii ocean pH acidification dye carbon alkalinity"],
  ["aloha.html#read-the-shift", "Lower in both records, not lower on every cruise", "Chemistry", "Compare the five-year windows and distinguish a median from a trend.", ["Dore et al. (2009): North Pacific Ocean Acidification", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2716384/"], "Station ALOHA Hawaii ocean pH acidification median trend seasons"],
  ["aloha.html#still-alkaline", "Still alkaline, but less so", "Chemistry", "Read why a fall in pH need not cross pH 7 and how the scale is logarithmic.", ["NOAA Ocean Acidification Program", "https://oceanacidification.noaa.gov/What-is-ocean-acidification/"], "Station ALOHA Hawaii ocean pH acidification carbonate logarithm pH scale"],
  ["cave-chemistry.html#cave-carbon", "Rain takes on carbon dioxide from above", "Chemistry", "Trace carbonic acid and groundwater through limestone at Mammoth Cave.", ["NPS: How Mammoth Cave Formed", "https://www.nps.gov/maca/learn/nature/how-mammoth-cave-formed.htm"], "cave chemistry Mammoth Cave Carlsbad Cavern limestone calcite gypsum dissolution precipitation"],
  ["cave-chemistry.html#cave-sulfur", "Sulfur reaches the limestone from below", "Chemistry", "Read the sulfuric-acid explanation for large Carlsbad Cavern chambers.", ["NPS: Carlsbad Caverns Geologic Formations", "https://www.nps.gov/cave/learn/nature/geologicformations.htm"], "cave chemistry Mammoth Cave Carlsbad Cavern limestone calcite gypsum dissolution precipitation"],
  ["cave-chemistry.html#cave-evidence", "Gypsum is a clue, not a verdict", "Chemistry", "Compare mineral deposits, isotope evidence and cave shape.", ["USGS: Evidence for Petroleum-Assisted Speleogenesis", "https://pubs.usgs.gov/of/1992/0391/report.pdf#page=33"], "cave chemistry Mammoth Cave Carlsbad Cavern limestone calcite gypsum dissolution precipitation"],
  ["cave-chemistry.html#cave-deposits", "A stalactite can be younger than the chamber", "Chemistry", "Distinguish the dissolution that opens a cave from the calcite that grows inside it.", ["NPS: Mammoth Cave Geologic Resources Inventory", "https://irma.nps.gov/DataStore/FileSource/Get/2176242?filename=maca_gri_rpt_view.pdf#page=44"], "cave chemistry Mammoth Cave Carlsbad Cavern limestone calcite gypsum dissolution precipitation"],
  ["atomic-light.html#light-levels", "An atom doesn\u2019t emit just any color", "Chemistry", "Read how transitions between energy levels produce specific wavelengths.", ["OpenStax: Formation of Spectral Lines", "https://openstax.org/books/astronomy-2e/pages/5-5-formation-of-spectral-lines"], "atomic spectra spectroscopy wavelength atomic energy levels photon"],
  ["atomic-light.html#light-resolution", "One yellow feature is not a fingerprint", "Chemistry", "Read how resolution and wavelength matching affect line identification.", ["NIST: Strong Lines of Sodium", "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm"], "atomic spectra spectroscopy wavelength sodium doublet resolution helium"],
  ["atomic-light.html#light-absorb", "Why the same transition can add or remove light", "Chemistry", "Distinguish an emission line from an absorption line against a bright continuum.", ["OpenStax: Spectroscopy in Astronomy", "https://openstax.org/books/astronomy-2e/pages/5-3-spectroscopy-in-astronomy"], "atomic spectra spectroscopy wavelength continuum absorption emission"],
  ["atomic-light.html#light-transit", "A deeper transit in the sodium band", "Chemistry", "Compare the transit near sodium with nearby wavelengths in an exoplanet atmosphere.", ["Charbonneau et al. (2002): Detection of an Extrasolar Planet Atmosphere", "https://arxiv.org/abs/astro-ph/0111544"], "atomic spectra spectroscopy wavelength HD 209458 b exoplanet atmosphere transmission sodium"],
  ["equilibrium.html#eq-moving", "What\u2019s still moving at equilibrium?", "Chemistry", "Compare evaporation and condensation in a sealed container.", ["USGS: Vapor Pressure and Water", "https://www.usgs.gov/water-science-school/science/vapor-pressure-and-water"], "chemical equilibrium reaction kinetics dynamic water vapor evaporation condensation"],
  ["equilibrium.html#eq-ratio", "Why equilibrium isn\u2019t necessarily half and half", "Chemistry", "Calculate equal rates from unequal amounts in an idealized two-state example.", ["OpenStax: Equilibrium Constants", "https://openstax.org/books/chemistry-2e/pages/13-2-equilibrium-constants"], "chemical equilibrium reaction kinetics equilibrium ratio forward reverse first order"],
  ["equilibrium.html#eq-speed", "What a catalyst changes", "Chemistry", "Distinguish faster approach from a different equilibrium constant.", ["OpenStax: Chemical Equilibrium Summary", "https://openstax.org/books/chemistry-2e/pages/13-summary"], "chemical equilibrium reaction kinetics catalyst temperature kinetic rate pathway"],
  ["equilibrium.html#eq-conditions", "Changing conditions is a different question", "Chemistry", "Contrast changing temperature or opening a sealed water system with changing a rate.", ["OpenStax: Phase Transitions", "https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions"], "chemical equilibrium reaction kinetics phase water liquid vapor pressure temperature"],
  ["evidence-guide.html#method-earth", "Channeled Scablands \u00b7 Evidence Field Guide", "Sciences", "The intervening lake layers record time between major floods; the landscape was not carved in just one pulse.", ["Waitt, USGS: Evidence for periodic Lake Missoula floods", "https://www.usgs.gov/publications/case-periodic-colossal-jokulhlaups-pleistocene-glacial-lake-missoula"], "evidence field guide science methods observation inference repeated floods rhythmites sediments field geology"],
  ["evidence-guide.html#method-life", "The Finch Field Files \u00b7 Evidence Field Guide", "Sciences", "In the later drought, smaller-beaked medium ground finches had a survival advantage under the conditions the researchers documented.", ["Grant & Grant (2006): Evolution of character displacement in Darwin\u2019s finches", "https://pubmed.ncbi.nlm.nih.gov/16840700/"], "evidence field guide science methods observation inference finches competition selection field biology beaks"],
  ["evidence-guide.html#method-physics", "The First Chirp \u00b7 Evidence Field Guide", "Sciences", "Coherent strain in both detectors, together with waveform and noise checks, supports a binary black hole merger.", ["Gravitational Wave Open Science Center: GW150914", "https://gwosc.org/events/GW150914/"], "evidence field guide science methods observation inference LIGO gravitational waves black hole detector strain"],
  ["evidence-guide.html#method-astronomy", "A Dip in Starlight \u00b7 Evidence Field Guide", "Sciences", "Align the visits by orbital timing and the repeated dip becomes easier to read. Depth gives a starting estimate of the planet-to-star size ratio.", ["Brown et al. (2001): HST Time-Series Photometry of HD 209458", "https://arxiv.org/abs/astro-ph/0101336"], "evidence field guide science methods observation inference Hubble transit exoplanet photometry orbital period"],
  ["evidence-guide.html#method-chemistry", "The Ocean\u2019s pH Record \u00b7 Evidence Field Guide", "Sciences", "Both series have a lower median in the later of the guide\u2019s two five-year windows. The difference is visible without claiming every cruise declined.", ["Hawaii Ocean Time-series: Station ALOHA surface CO\u2082 data", "https://hahana.soest.hawaii.edu/hot/hotco2/hotco2.html"], "evidence field guide science methods observation inference ocean acidification pH method carbonate chemistry"],
  ["two-horizons.html#horizon-science", "The Olympic Rain Shadow", "Earth science", "Separate weather from climate and compare real windward and leeward conditions.", ["National Park Service: Olympic Mountains", "https://www.nps.gov/olym/learn/nature/mountains.htm"], "weather climate olympic mountains sequim hoh rain shadow two horizons"]
];
