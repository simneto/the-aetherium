'use strict';
// A step is [stable id, label, evidence class, destination, why it is next].
const connections = [
 {id:'shadow',title:'What can a shadow tell you?',intro:'Follow the same question from a shadow you can see to an atmosphere you cannot touch.',steps:[
  ['eclipse','The Moon’s Moving Shadow','science','compendium.html#solar-eclipses','Start with a familiar alignment: the Moon temporarily blocks light along some sight lines.'],
  ['transit','Exoplanet Transits','science','compendium.html#transits','Move the observer far away. Instead of watching the disk cross directly, measure a drop in total light.'],
  ['bench','Transit Photometer','model','signals.html#transit','Change just the radius ratio. Compare the modeled dip against synthetic noisy samples.'],
  ['air','Light Through an Alien Atmosphere','science','compendium.html#transmission-spectrum','Move from total brightness to brightness at different wavelengths. That is a different kind of measurement.'],
  ['webb','Webb’s measurement','science','instruments.html#webb','See why the instrument matters, and why measuring a spectrum is not the same as identifying life.'],
  ['world','The Garden World','canon','casefiles.html#garden-world','Try drawing a conclusion about a fictional candidate planet using only the information its observers actually have.'],
 ]},
 {id:'interval',title:'Who owns the missing 43 seconds?',intro:'Follow a fictional disagreement until it becomes a question about clocks, instruments, and what counts as an independent check.',steps:[
  ['halcyon','Station Halcyon','canon','compendium.html#halcyon','Begin with two logs that preserve the same order but disagree about when it happened.'],
  ['record','The Missing Interval','canon','archives.html#AET-003','Read the institutional record before deciding what kind of discrepancy you have.'],
  ['clock','The Missing Clock case','canon','casefiles.html#missing-clock','Choose the measurement you would request first, instead of committing to an explanation.'],
  ['control','Why a Control Matters','science','compendium.html#calibration','Leave the story to learn how an independent reference can narrow down sources of error.'],
  ['noise','Signal or Noise?','model','signals.html#signal-noise','See why repeating an apparent signal does not necessarily make it a real signal from outside the instrument.'],
  ['terrace','Receiver Terrace','canon','expeditions.html#receiver-terrace','Return to the fiction and decide why the engineers deliberately keep one receiver aimed at nothing.'],
 ]},
 {id:'earth',title:'How do we date a world?',intro:'Start with an age on a timeline, then trace the physical records and assumptions that make that age meaningful.',steps:[
  ['earth','Earth takes shape','science','deep-time.html#earth-forms','Read the approximate date and why it describes a process rather than one timestamp.'],
  ['isotope','Reading an Isotope Clock','science','compendium.html#isotope-clock','Ask what is measured in a rock and which assumptions turn the measurement into an age.'],
  ['stripes','Magnetic Stripes on the Sea Floor','science','compendium.html#magnetic-stripes','Look for agreement between a spatial pattern and dates from a different method.'],
  ['moon','How Exactly Did the Moon Form?','open','compendium.html#moon-origin','See the gap between a plausible origin scenario and the observations that distinguish it from alternatives.'],
  ['cabinet','The Basalt Cabinet','canon','compendium.html#basalt-cabinet','In a fictional archive, decide what you can learn from an unlabeled rock before trusting the card beside it.'],
  ['source','Evidence Desk','guide','evidence.html','Trace the real records back to their sources instead of relying on the Institute’s explanation alone.'],
 ]},
 {id:'gravity',title:'Where does gravity stop being tested?',intro:'Start at a real detector, then draw a line between observation, low-energy calculations, and proposals at the frontier.',steps:[
  ['ligo','LIGO','science','instruments.html#ligo','Get clear about the measured signal. Incoming gravitational waves and the detector’s laser do different jobs.'],
  ['merger','What a Merger Can Test','science','compendium.html#strong-gravity-test','See what agreement with general relativity actually establishes at a given sensitivity.'],
  ['model','Model Bench','model','frontiers.html#model-bench','Move the point and uncertainty to see when two made-up models stop looking alike.'],
  ['low','Gravity at Low Energies','open','compendium.html#effective-gravity','Discover why a useful calculation in one regime does not answer what happens at every scale.'],
  ['proposal','Gravitational Entanglement','open','compendium.html#tabletop-gravity','Read what a proposed test would try to show, and what else it would have to rule out.'],
  ['claims','Claim Check','guide','frontiers.html#claim-sort','Practice distinguishing an observation, a calculation, and an experiment that has only been proposed.'],
 ]},
];
