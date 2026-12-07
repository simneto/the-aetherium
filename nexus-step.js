(() => {
'use strict';
const id=s=>document.getElementById(s);
function node(tag,text,attrs={}){
  const n=document.createElement(tag);if(text!=null)n.textContent=text;
  for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));
  return n;
}
function anchor([title,href]){return node('a',title,{href});}
const span=13.8e9;
const chronology=[
  {key:'early',title:'Early hot universe',ago:span,label:'About 13.8 billion years ago',summary:'The observable universe was much hotter and denser in its early history. The Big Bang model describes its expansion and cooling; it does not establish what, if anything, preceded that history.',source:['NASA · Hubble and the Big Bang','https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-big-bang/'],next:['Cosmic expansion in the Archives','archives.html#AST-002']},
  {key:'neutral-atoms',title:'Light travels more freely',ago:span-380000,label:'About 380,000 years after the Big Bang',summary:'As the universe cooled, electrons could remain bound to nuclei. With fewer free electrons available to scatter light, radiation traveled much more freely. We see that old light today as the cosmic microwave background.',source:['NASA · Webb Telescope and the Big Bang','https://science.nasa.gov/mission/webb/big-bang-q-and-a/'],next:['The Cosmic Microwave Background','compendium.html#afterglow']},
  {key:'cosmic-dawn',title:'The first stars',ago:span-150e6,window:[span-300e6,span-380000],label:'Within the first few hundred million years; exact timing unknown',summary:'The first stars formed after neutral atoms appeared and before the earliest galaxies yet observed. The displayed band is a broad bracket, not a measurement of the first ignition. The selected marker sits at the middle of that approximate window for illustration.',source:['NASA · Webb’s Early Universe science','https://science.nasa.gov/mission/webb/early-universe/'],next:['Open the Observatory','observatory.html']},
  {key:'solar-system',title:'Our solar system forms',ago:4.6e9,label:'About 4.6 billion years ago',summary:'The Sun and planets formed from a collapsing cloud of gas and dust. The material left orbiting the young Sun built up into bodies of many sizes, including the precursors of planets.',source:['NASA · Solar System Facts','https://science.nasa.gov/solar-system/solar-system-facts/'],next:['Run an orbit model','laboratory.html#station-orbit']},
  {key:'earth-forms',title:'Earth takes shape',ago:4.5e9,label:'About 4.5 billion years ago',summary:'Gravity drew material together into the growing Earth. This is an approximate date for a process, not a timestamp for the first moment Earth existed.',source:['NASA · Facts About Earth','https://science.nasa.gov/earth/facts/'],next:['Where liquid water could persist','compendium.html#habitable-zones']},
  {key:'cambrian',title:'The Cambrian fossil record expands',ago:540e6,label:'Beginning about 540 million years ago',summary:'Many animal forms appear and diversify in the fossil record around the early Cambrian. This is not the origin of all animals or all complex life. Fossil preservation changes what we can see.',source:['Smithsonian · History of Life on Earth','https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins'],next:['Evolution by Natural Selection','archives.html#BIO-001']},
  {key:'cretaceous',title:'End-Cretaceous extinction',ago:66e6,label:'About 66 million years ago',summary:'A large asteroid impact disrupted Earth’s environment and drove a mass extinction. Non-avian dinosaurs disappeared, but some other groups survived, including the ancestors of living birds.',source:['Smithsonian · Extinction Over Time','https://naturalhistory.si.edu/education/teaching-resources/paleontology/extinction-over-time'],next:['What did the instrument actually see?','reading-room.html#evidence']},
  {key:'homo-sapiens',title:'Homo sapiens',ago:300000,label:'About 300,000 years ago',summary:'Our species originated in Africa. Relative to the age of the universe, our entire history sits in roughly the final eleven minutes of a single symbolic year.',source:['Smithsonian · Homo sapiens','https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens'],next:['Evolution by Natural Selection','archives.html#BIO-001']},
  {key:'present',title:'The present',ago:0,label:'Today · End of the comparison',summary:'We infer the past from what reaches our instruments now, and from records those processes leave behind. Change the scale and return to a marker to see which parts of the story become easier to compare.',source:['NASA · Universe Glossary','https://science.nasa.gov/universe/glossary/'],next:['Find another path','finder.html']},
];
const terms=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const originalClass={Science:'science',Speculation:'open',Canon:'canon'};
const labels={science:'Established science',open:'Open research',canon:'Fictional canon',guide:'Guide or model'};
function fold(s){return s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function askHash(){try{return decodeURIComponent(location.hash.slice(1));}catch{return '';}}
if(id('time-plot')){
  let mode='calendar';
  let selected=chronology.find(e=>e.key===askHash())||chronology[0];
  const plot=id('time-plot'), picker=id('time-events'), keyButtons=new Map();
  const toPos=(age)=>mode==='calendar'?100*(1-age/span):100*(1-Math.log10(Math.max(1,age))/Math.log10(span));
  function when(age){
    if(age===0)return 'the very end of Dec 31, just before the calendar rolls over';
    const start=Date.UTC(2001,0,1);
    const d=new Date(start+(1-age/span)*365*86400000);
    return terms[d.getUTCMonth()]+' '+d.getUTCDate()+' at '+String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')+' UTC';
  }
  function paint(){
    const rail=node('div',null,{class:'time-rail'});
    const readout=mode==='calendar'?'One calendar day ≈ 38 million years.':'Equal steps represent tenfold differences in years ago.';
    plot.replaceChildren(node('div',readout,{class:'time-pointer'}),rail);
    const ticks=mode==='calendar'?[[0,'Jan 1'],[25,'Apr'],[50,'Jul'],[75,'Oct'],[100,'Dec 31']]:
      [[0,'13.8B yr'],[toPos(1e8),'100M'],[toPos(1e5),'100K'],[toPos(1e2),'100'],[100,'Today']];
    for(const [place,label] of ticks){
      const t=node('span',label,{class:'time-tick '+(place===0?'edge-start':place===100?'edge-end':'')});
      t.style.left=place+'%';rail.append(t);
    }
    if(selected.window){
      const [a,b]=selected.window.map(toPos).sort((x,y)=>x-y);
      const band=node('span',null,{class:'time-band'});
      band.style.left=a+'%';band.style.width=(b-a)+'%';rail.append(band);
    }
    for(const event of chronology){
      const dot=node('span',null,{class:'time-dot'+(event===selected?' active':'')});
      dot.style.left=toPos(event.ago)+'%';rail.append(dot);
      keyButtons.get(event.key).setAttribute('aria-pressed',String(event===selected));
    }
    id('event-label').textContent=selected.label;
    id('event-heading').textContent=selected.title;
    id('event-summary').textContent=selected.summary;
    id('event-calendar').textContent=mode==='calendar'
      ? selected.window?'Calendar band: '+when(selected.window[1])+' to '+when(selected.window[0])+'.':'One-year equivalent: '+when(selected.ago)+'.'
      : selected.ago===0?'Magnifier position: present.':'Magnifier position: about '+(selected.window?'the center of the illustrated early window':new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:2}).format(selected.ago)+' years ago')+'.';
    id('event-links').replaceChildren(anchor(selected.next),anchor(selected.source));
    id('calendar').setAttribute('aria-pressed',String(mode==='calendar'));
    id('recent').setAttribute('aria-pressed',String(mode==='recent'));
    id('scale-explanation').textContent=mode==='calendar'?'Linear view: ages close to today bunch up at the end.':'Logarithmic view: recent events spread out. Very early events bunch together; this is not a physical date scale.';
    id('time-update').textContent=selected.title+'. '+id('event-calendar').textContent;
  }
  for(const event of chronology){
    const b=node('button',event.title,{type:'button','aria-pressed':'false'});
    b.onclick=()=>{selected=event;history.replaceState(null,'','#'+event.key);paint();};
    picker.append(b);keyButtons.set(event.key,b);
  }
  id('calendar').onclick=()=>{mode='calendar';paint();};
  id('recent').onclick=()=>{mode='recent';paint();};
  window.addEventListener('hashchange',()=>{const e=chronology.find(x=>x.key===askHash());if(e){selected=e;paint();}});
  paint();
}

if(id('search-results')){
  const all=[];
  const add=(title,kind,area,detail,href,keywords='')=>{
    const titleText=fold(title);
    all.push({title,kind,area,detail,href,titleText,terms:fold([title,keywords,labels[kind],detail,area].join(' '))});
  };
  originalIndex.forEach(([code,title,kind,detail])=>add(title,originalClass[kind],'Records',detail,'archives.html#'+code,code+' archive'));
  entries.forEach(([slug,kind,title,detail])=>add(title,kind,'Records',detail,'compendium.html#'+slug,slug+' compendium'));
  cases.forEach(([slug,number,title,detail])=>add(title,'canon','Casefiles',detail,'casefiles.html#'+slug,slug+' case '+number+(slug==='missing-clock'?' Halcyon missing interval':'')));
  expeditions.forEach(([slug,number,title,_,detail])=>add(title,'canon','Expeditions',detail,'expeditions.html#'+slug,slug+' site '+number));
  trails.forEach(([slug,title,detail])=>add(title,'guide','Trails',detail,'reading-room.html#'+slug,slug));
  chronology.forEach(e=>add(e.title,e.window?'open':'science','Chronology',e.summary,'deep-time.html#'+e.key,e.label));
  add('Transit photometer','guide','Instruments','Change radius and noise to read a synthetic exoplanet transit.','signals.html#transit','brightness dip photometry light curve');
  add('Spectral redshift viewer','guide','Instruments','Shift a reference spectrum and compare the positions of its lines.','signals.html#redshift','wavelength light doppler');
  instruments.forEach(i=>add(i.name,'science','Instruments',i.measure,'instruments.html#'+i.id,[i.id,i.type,i.band].join(' ')));
  add('Frontiers: Quantum Gravity','open','Trails','Compare tested gravity, theoretical calculations, and proposed experiments.','frontiers.html#quantum-gravity','quantum theory of everything LIGO');
  add('Model discrimination bench','guide','Instruments','Check whether the uncertainty can separate two toy model predictions.','frontiers.html#model-bench','uncertainty error theory test');
  if(typeof connections!=='undefined') connections.forEach(c=>add(c.title,'guide','Trails',c.intro,'connections.html#'+c.id,'connections guided path'));
  add('Carbon Ledger','guide','Instruments','Move carbon among three toy reservoirs while the closed total stays fixed.','systems.html#carbon-ledger','life atmosphere stocks flows');
  add('Logistic Map Bench','guide','Instruments','Compare two deterministic traces near each other at the start.','systems.html#map-bench','chaos feedback mathematics population');
  if(typeof chamberCases!=='undefined') chamberCases.forEach(c=>add(c.title,'canon','Casefiles',c.summary,'chamber.html#'+c.id,'investigation dilemma testimony evidence chamber'));
  if(typeof nightShift!=='undefined') add(nightShift.title,'canon','Casefiles',nightShift.description,'night-shift.html','mission campaign dispatch Halcyon investigation');
  if(typeof observationTheater!=='undefined') add(observationTheater.name,'guide','Instruments',observationTheater.description,'observation.html','infrared visible dust cloud color astronomy');
  add('Transmission Room','guide','Instruments','Hear and visualize acoustic beats from two nearby pitches.','transmissions.html','audio sound interference tuning guitar frequency beats');
  if(typeof passportTitle!=='undefined') add(passportTitle,'guide','Trails',passportDescription,'passport.html','progress stamps resume investigation exhibit');
  if(typeof viewfinderTitle!=='undefined'){add(viewfinderTitle,'guide','Expeditions',viewfinderDescription,'viewfinder.html','quiet portrait scene art');viewfinderScenes.forEach(v=>add('View: '+v.title,'canon','Expeditions',v.scene,'viewfinder.html#'+v.id,'portrait quiet scenic illustration'));}
  if(typeof unfiled!=='undefined') add(unfiled.title,'canon','Casefiles',unfiled.description,'unfiled.html','lantern archive quiet stack finding');
  if(typeof geologyRecords!=='undefined'){
    add('Strata Lab','guide','Earth science','Inspect rock layers, cross-cutting features and missing time in a model outcrop.','geology.html','geology stratigraphy amber terrace');
    add('Ridge Survey','guide','Earth science','Compare magnetic stripes across a spreading ridge and measure the distance to same-age crust.','ridge.html','geology plate tectonics sea floor polarity');
    add('Rock & Mineral Lab','guide','Earth science','Compare simulated minerals and trace alternate routes through the rock cycle.','rocks.html','geology hardness quartz calcite petrology');
    add('Watershed Lab','guide','Earth science','Compare one storm across two watersheds and investigate how a river bend moves.','water.html','geology runoff water river erosion infiltration');
    add('Ice & Climate Observatory','guide','Earth science','Model sea-ice reflectivity and read the clues left in a glacial valley.','ice.html','geology glacial albedo ice climate');
    add('Seismic Survey','guide','Earth science','Test modeled station readings against possible epicenters.','seismic.html','geology earthquake seismogram wave arrival');
    add('Earth Science Compendium','science','Earth science','Read six sourced chapters on Earth, from deep time to earthquake records.','earth.html','geology reading reference chapters');
    add('Geologic Map Room','guide','Earth science','Read contours, contacts, faults and sections, then compare the layers of an illustrative map.','maps.html','geology mapping contours geology maps');
    add('Mammoth Cave: The Hidden Watershed','science','Earth science','Read a regional karst case study about rock, water and landscape history.','karst.html','geology Kentucky mammoth cave Green River groundwater');
    add('Earth Science Field Guide','guide','Earth science','Choose a reading route through maps, deep time and real landscapes.','field-guide.html','geology field guide earth read a landscape');
    add('Great Smoky Mountains','science','Earth science','Learn why erosion exposes younger rocks through an opening in an older thrust sheet.','smokies.html','geology Tennessee North Carolina Appalachians Cades Cove');
    add('Three Clocks in the Grand Canyon','science','Earth science','Compare rock deposition, missing time, and Colorado River incision in a sourced landscape investigation.','canyon.html','geology Grand Canyon earth investigations regional case');
    add('Mount St. Helens: After the Eruption','science','Earth science','Read how an eruption changed a mountain and supplied sediment to rivers for decades.','volcano.html','geology Mount St Helens Toutle volcano landslide Washington');
    add('John Day Fossil Beds: Read the Layer','science','Earth science','Read how volcanic ash, fossils and ancient soils help reconstruct Oregon’s geologic record.','johnday.html','geology John Day fossil ash Painted Hills Oregon');
    add('Landscape Crosscheck','guide','Earth science','Compare what evidence supports across five real landscapes.','crosscheck.html','geology comparative reference observation interpretation');
    add('Two contacts, two histories','guide','Earth science','Distinguish an angular unconformity from a thrust fault at two mapped sites.','crosscheck.html#two-contacts','geology canyon Cades Cove fault contact');
    add('A tracer and a sediment record','guide','Earth science','Compare evidence of a groundwater connection with evidence of sediment transport.','crosscheck.html#two-water-paths','geology mammoth cave toutle river water');
    add('Volcanic material can date more than one thing','guide','Earth science','Distinguish primary volcanic ash from debris deposited later by rivers.','crosscheck.html#two-volcanic-clocks','geology John Day Mount St Helens ash');
    add('Louisiana’s Changing Coast','science','Earth science','Read actual USGS land-area observations and model estimates, then distinguish net change from its causes.','coast.html','geology coastline coastal Louisiana wetlands data sea level erosion');
    add('Aral Sea: Reading a Retreating Shoreline','science','Earth science','Compare real Landsat images from 1977, 2006, and 2024 with the history of river diversions and the Kok-Aral Dam.','aral.html','geology Aral Sea remote sensing satellite water Kazakhstan Uzbekistan');
    add('Lake Bonneville: Shorelines Above the Water','science','Earth science','Read evidence of past lake levels, the Bonneville flood, and uneven rebound.','bonneville.html','geology Lake Bonneville ancient shoreline Utah Great Salt Lake');
    add('Channeled Scablands: More Than One Flood','science','Earth science','Distinguish evidence for powerful flow from evidence for repeated Ice Age floods.','scablands.html','geology Missoula dry falls ice age scablands Washington Montana');
    add('Earth Time Index','guide','Earth science','Read ten dated markers across nine regions and distinguish what each date means.','field-time.html','geology chronology earth time date timeline');
    add('Rock formation and deposition','guide','Earth science','Compare rock ages from the Smokies, Grand Canyon and the John Day Formation.','field-time.html#time-rocks','geology rock age dates');
    add('Landscape formation and events','guide','Earth science','Follow cave development, river integration, and Ice Age flood evidence across several sites.','field-time.html#time-process','geology landscape history');
    add('Historical events and measurements','guide','Earth science','Separate eruption dates from observation periods and satellite image dates.','field-time.html#time-historic','geology historic measurements event years');
    add('Geology Handbook','guide','Earth science','Look up twelve geology terms with examples, evidence limits and primary sources.','handbook.html','geology glossary reference dictionary terms');
    if(typeof handbookRecords!=='undefined') handbookRecords.forEach(([id,name,meaning,group,tags])=>add(name+' · Geology Handbook','science','Earth science',meaning,'handbook.html#'+id,'geology glossary '+group+' '+tags));
    if(typeof cellParts!=='undefined'){
      add('Cell Atlas','guide','Life sciences','Tap through the parts of animal and plant cells and compare their functions.','cell-atlas.html','biology cell organelles diagram');
      cellParts.forEach(p=>add(p.title+' · Cell Atlas','science','Life sciences',p.summary,'cell-atlas.html#'+p.id,'biology cell organelle '+p.body));
    }
    if(typeof scienceRecords!=='undefined'){
      add('Science Directory','guide','Sciences','Choose Earth Science, Life Sciences, Physics, Astronomy, or Chemistry, or follow cross-field readings.','sciences.html','science compendia directory established science');
      add('Physics Compendium','guide','Physics','Read motion, wave interference, light, and gravitational-wave evidence.','physics.html','mechanics waves light measurement physics');
      add('Where the Heat Goes','guide','Physics','Compare warming in equal-mass samples of water and aluminum, then read about heat transfer.','thermal.html','physics heat temperature thermodynamics specific heat capacity phase change');
      add('The First Chirp','guide','Physics','Compare real Hanford and Livingston traces from the first direct gravitational-wave detection.','gw150914.html','LIGO GW150914 gravitational waves strain black hole merger chirp interferometry');
      add('How We Imaged a Black Hole','guide','Astronomy','Read the real M87 image and compare radio telescope baselines.','m87.html','black hole M87 Event Horizon Telescope EHT radio astronomy interference');
      add('A Dip in Starlight','guide','Astronomy','Read and compare four real Hubble visits before interpreting an exoplanet dip.','starlight.html','HD 209458 b Hubble STIS exoplanet hot Jupiter transit photometry starlight');
      add('Astronomy Compendium','guide','Astronomy','Read transits, telescope bands, cosmic redshift, and lookback time.','astronomy.html','cosmos telescopes astronomy exoplanets');
      add('Chemistry Compendium','guide','Chemistry','Compare atomic counts and read how salt, water and dissolved carbon dioxide behave.','chemistry.html','chemistry elements atom isotope ion chloride electrolyte seawater ocean acidification');
      add('The Ocean’s pH Record','guide','Chemistry','Compare measured and calculated seawater pH at Station ALOHA.','aloha.html','Station ALOHA HOT Hawaii ocean pH acidification carbon chemistry time series');
      add('Two Caves, Two Acids','guide','Chemistry','Compare how different acids dissolved limestone in Mammoth Cave and Carlsbad Cavern.','cave-chemistry.html','cave chemistry Mammoth Cave Carlsbad Cavern limestone gypsum calcite dissolution');
      add('The Lines in Light','guide','Chemistry','Compare laboratory reference lines and zoom in on sodium’s yellow doublet.','atomic-light.html','atomic spectra NIST spectroscopy wavelength sodium helium hydrogen absorption emission');
      add('Same Balance, Different Speed','guide','Chemistry','Compare two reversible reaction speeds that tend to the same equilibrium mixture.','equilibrium.html','chemical equilibrium kinetics rates catalyst reversible');
      add('Exhibition Hall','canon','Sciences','Choose one of four art experiences: browse, compare, ride or investigate.','exhibition-hall.html','exhibition hall art doorways lantern atrium frame corridor visual exhibit');
      add('The Day Gallery: Field Notes','canon','Sciences','Take a closer look at a fictional gallery, then follow an optional detour into real physics.','field-notes.html','field notes day gallery illustration art sunlight haze');
      add('Sunlight Through Haze','guide','Physics','Read why beams are visible from the side, why hills lose contrast, and how Rayleigh scattering depends on wavelength.','scattering.html','field notes day gallery sunlight haze scattering aerosol dust rayleigh crepuscular beams atmosphere optics');
      add('The Underwater Window: Field Notes','canon','Sciences','Look closely at a fictional viewing port, then follow an optional detour into ocean optics.','underwater-window.html','field notes underwater window echo studies concept art blue green circle');
      add('What Water Does to Light','guide','Physics','Compare absorption, scattering, and ocean color, with a NASA PACE fieldwork reference.','ocean-light.html','underwater window ocean color water optics light absorption scattering PACE NOAA phytoplankton');
      add('The Midnight Bus Loop: Field Notes','canon','Sciences','Look past the lit bus in Night Transit, then take an optional detour into how your eyes see in dim light.','midnight-field-note.html','field notes midnight bus loop night transit fictional illustration darkness');
      add('Seeing After Dark','guide','Life sciences','Compare rods and cones, dark adaptation, and the astronomer’s trick of looking beside a faint star.','seeing-after-dark.html','midnight bus loop seeing after dark rods cones retina dark adaptation dim vision averted vision');
      add('Field Notes Directory','guide','Sciences','Browse four pairs of fictional scenes and sourced science articles about light, vision, and glacial geology.','field-notes-directory.html','field notes directory collection sunlight haze underwater window ocean color midnight bus loop night vision');
      add('The Fjord Beyond the Glass: Field Notes','canon','Sciences','Look into the fictional fjord from Two Horizons.','fjord-field-note.html','field notes fjord beyond the glass two horizons snowy inlet concept art');
      add('How Ice Carves a Coast','guide','Earth science','Read glacial erosion and three clues from Kenai Fjords.','fjord-geology.html','fjord beyond the glass glacial geology ice moraine striations Alaska Kenai');
      add('The Ice Line That Moved','guide','Earth science','Reconstruct Exit Glacier’s changing front from moraines, aerial photos and GPS; compare real published retreat rates.','ice-line.html','ice line moved exit glacier kenai alaska terminus retreat moraines glacial evidence reading');
      add('The Sodium Shadow','guide','Astronomy','Work through a real Hubble measurement of sodium absorption during the transit of HD 209458 b.','sodium-shadow.html','sodium shadow transit spectroscopy HD 209458 b Hubble atmosphere exoplanet doublet absorption evidence reading');
      add('Two Signals, One Merger','guide','Physics','Compare gravitational waves and gamma rays from one neutron star merger and test what the arrivals can tell you.','two-signals.html','two signals one merger speed gravity light timing GW170817 GRB neutron star Fermi Virgo LIGO evidence reading');
      add('The Seedling at the Window','guide','Life sciences','Use the Darwins’ seedling experiments to distinguish sensing light from bending toward it.','seedling-window.html','seedling window phototropism plant shoot auxin Darwin light biology evidence reading');
      add('A Small Number, More Hydrogen Ions','guide','Chemistry','Use historical Station ALOHA slopes to work out what a small pH change means.','ph-small-number.html','small number hydrogen ions pH logarithm seawater acidification Station ALOHA carbonate chemistry evidence reading');
      add("Evidence Library","guide","Sciences","Ten clues-first readings with primary sources and worked examples across five science wings.","evidence-library.html","evidence library clues first source collection worked examples");
      add("The Air Inside the Ice","guide","Earth science","Snow becomes ice and leaves part of the atmosphere sealed in bubbles. But the air and the ice around it are not the same age.","air-in-ice.html","Vostok ice core air bubbles CO2 ancient atmosphere proxy firn gas age carbon dioxide");
      add("Follow the Oxygen","guide","Life sciences","A leaf takes in carbon dioxide and gives off oxygen. Where did the oxygen atoms in that escaping gas actually come from?","oxygen-trail.html","photosynthesis oxygen water oxygen-18 tracer Ruben Randall Kamen leaf atoms plant");
      add("The Clock Above Earth","guide","Physics","A satellite clock is moving fast, but it is also farther from Earth. Which effect wins?","orbit-clocks.html","GPS relativity clocks satellite NTS-2 gravitational time dilation Ashby cesium frequency");
      add("A Star That Keeps Time","guide","Astronomy","Two stars brighten and fade on different schedules. If they’re in the same cloud of stars, what can that rhythm tell you?","star-keeps-time.html","Henrietta Swan Leavitt Cepheid variable period luminosity Small Magellanic Cloud magnitude distance ladder");
      add("Why Chlorine Weighs 35.45","guide","Chemistry","Chlorine has two familiar stable isotopes. If neither has a mass of 35.45, whose mass is on the periodic table?","chlorine-average.html","chlorine isotope atomic weight mass weighted average NIST chlorine-35 chlorine-37 abundance");
      add('Visual Archive','canon','Sciences','Browse and search fifty fictional illustrations across the gallery and exhibits.','visual-archive.html','visual archive art fields of silence mist orchard breakwater bells last lamp catalog');
      add('Echo Studies','canon','Sciences','Compare six fictional artworks in three pairs that share an arch, circle, or stair.','echo-studies.html','echo studies art visual exhibit liminal arch stair circle split image comparison');
      add('Night Transit','canon','Sciences','Ride five illustrated stops from the Midnight Bus Loop to a dawn promenade.','night-transit.html','night transit liminal fictional visual route art glass crossing first light bus platform');
      add('The Two Horizons Expedition','canon','Sciences','Step through three fictional scenes and determine what their windows really show.','two-horizons.html','two horizons expedition mystery room windows relay climate art fictional');
      add('Institute Gallery','canon','Sciences','Explore thirty-two fictional illustrations across four Institute art collections.','institute-gallery.html','institute gallery pictures art liminal dreamcore cyberpunk concourse greenhouse observatory beyond the threshold drowned index tidal door spore garden prism chamber unoccupied city dawn district fog ferry wind harp rooftop pool mirror basin horizon theatre midnight bus far side of quiet borrowed house meadow elevator second moon tide office well of stars');
      add('Evidence Field Guide','guide','Sciences','Read five research cases by comparing observations, inferences, and limits.','evidence-guide.html','evidence field guide science compendia methods observation inference cross-check reading route');
      scienceRecords.forEach(([path,title,subject,detail,source,tags])=>add(title,'science',subject,detail,path,tags));
      [
        ['Cells and tissues','parts','Compare cells and a whole leaf.','cells anatomy biology'],
        ['Human physiology','organs','Follow oxygen through lungs and blood.','breathing heart lungs biology'],
        ['Heredity and evolution','change','Connect inheritance, finches, and whale ancestry.','biology evolution genetics fossils'],
        ['Ecology','ecology','Read an estuary web and a real plant–insect partnership.','biology ecology food webs pollination']
      ].forEach(([title,id,detail,tags])=>add(title+' · Life Sciences path','guide','Life sciences',detail,'life.html#life-'+id,tags));
    }
    if(typeof lifeRecords!=='undefined'){
      add('Life Sciences Compendium','science','Life sciences','Read the foundations of cells, heredity, evolution, and ecology.','life.html','biology living record');
      add('Fossil Evidence: From Rock to Life','science','Life sciences','Learn what a fossil and its rock layer can tell you together.','fossil-evidence.html','preservation paleontology geology biology');
      add('Estuary Food Web','guide','Life sciences','Trace energy from phytoplankton and marsh plants through a schematic food web.','estuary.html','biology ecology estuary detritus fish');
      add('Inside a Leaf','guide','Life sciences','Trace water, carbon dioxide and sugars across a schematic cross-section of a leaf.','leaf.html','biology plant anatomy leaf xylem phloem stomata');
      add('The Yucca Pact','guide','Life sciences','Follow a yucca moth as it collects pollen, lays eggs, and pollinates a flower.','yucca-pact.html','biology flowers seed pods plants insect ecology pollination mutualism yucca moth');
      add('Breath Atlas','guide','Life sciences','Compare inhaling and exhaling, then look inside an alveolus.','breath-atlas.html','biology lungs breathing respiration diaphragm air pressure oxygen carbon dioxide');
      add('Heart Circuit','guide','Life sciences','Step through the chambers, lungs and body in a model of human circulation.','heart-circuit.html','biology human anatomy physiology heart blood oxygen valves lungs circulation');
      add('Whale Kin','guide','Life sciences','Trace the whale, hippo and deer family tree using fossils and DNA evidence.','whale-kin.html','biology mammal ancestry whale hippo deer cetacean phylogeny DNA ancestry');
      add('The Finch Field Files','guide','Life sciences','Two droughts on Daphne Major favored opposite beak sizes in the same finch species.','finches.html','biology evolution competition selection Darwin Galapagos Geospiza finches drought');
      add('Forelimb Atlas','guide','Life sciences','Compare matching bones in a human arm, bat wing and whale flipper.','limbs.html','biology anatomy humerus radius ulna wrist fingers homology');
      lifeRecords.forEach(([path,title,detail,source,tags])=>add(title,'science','Life sciences',detail,path,tags));
    }
    geologyRecords.forEach(([id,title,detail])=>add(title,'science','Earth science',detail,id.includes('#')?id:'geology.html#'+id,id.startsWith('ridge.html')?'geology tectonics magnetic stripes':id.startsWith('rocks.html')?'geology rock cycle minerals':id.startsWith('water.html')?'geology surface water erosion':id.startsWith('ice.html')?'geology ice climate glacier':id.startsWith('seismic.html')?'geology earthquake seismic':id.startsWith('earth.html')?'geology earth compendium reading':id.startsWith('maps.html')?'geology mapping topography maps':id.startsWith('karst.html')?'geology karst mammoth cave groundwater':id.startsWith('smokies.html')?'geology Smoky Mountains Cades Cove tectonic window':id.startsWith('canyon.html')?'geology Grand Canyon Colorado river deep time':id.startsWith('volcano.html')?'geology Mount St Helens volcano erosion sediment':id.startsWith('johnday.html')?'geology fossil John Day Painted Hills paleosol stratigraphy':id.startsWith('coast.html')?'geology Louisiana coast wetland data':id.startsWith('aral.html')?'geology Aral Sea shoreline Landsat remote sensing':id.startsWith('bonneville.html')?'geology Lake Bonneville Utah shoreline rebound flood':id.startsWith('scablands.html')?'geology Missoula scablands flood deposits ice age':'geology stratigraphy'));
  }
  add('Evidence Desk','guide','Trails','Trace the Compendium and the Reading Room back to their cited sources.','evidence.html','citation sources bibliography reference');
  add('Signal or noise?','guide','Instruments','Average a repeating pulse across synthetic samples.','signals.html#signal-noise','control detector calibration');
  const query=id('institute-query'), kind=id('evidence-filter'), area=id('wing-filter'), results=id('search-results');
  const state=new URLSearchParams(location.search);
  query.value=(state.get('q')||'').slice(0,150);
  query.maxLength=150;
  area.value=Array.from(area.options).some(o=>o.value===state.get('area'))?state.get('area'):'';
  kind.value=Object.hasOwn(labels,state.get('kind'))?state.get('kind'):'';
  function render(){
    const phrase=fold(query.value), words=phrase.split(' ').filter(Boolean);
    const score=r=>phrase&&r.titleText===phrase?3:phrase&&r.titleText.includes(phrase)?2:words.some(w=>r.titleText.includes(w))?1:0;
    const matches=all.filter(r=>(!area.value||r.area===area.value)&&(!kind.value||r.kind===kind.value)&&words.every(w=>r.terms.includes(w)));
    if(words.length)matches.sort((a,b)=>score(b)-score(a));
    id('institute-count').textContent=matches.length+' of '+all.length+' indexed items';
    results.replaceChildren();
    const pins=typeof WorkspacePins==='undefined'?new Set():new Set(WorkspacePins.items().map(row=>row.href));
    for(const r of matches){
      const article=node('article',null,{class:'card'});
      const heading=node('h3');heading.append(anchor([r.title,r.href]));
      article.append(node('span',labels[r.kind],{class:'badge '+r.kind}),node('span',r.area,{class:'area'}),heading,node('p',r.detail));
      if (typeof WorkspacePins!=='undefined') {
        const active=pins.has(r.href);
        const pin=node('button',active?'Pinned':'Pin to Workspace',{type:'button','aria-label':'Pin '+r.title,'aria-pressed':String(active)});
        pin.onclick=()=>{
          const state=WorkspacePins.toggle(r);
          pin.textContent=state.pinned?'Pinned':'Pin to Workspace';
          pin.setAttribute('aria-pressed',String(state.pinned));
          const message=state.full?'The queue is full. Unpin an item first.':state.ok?(state.pinned?'Pinned ':'Unpinned ')+r.title+'.':'Browser storage unavailable. This change may not survive leaving the page.';
          id('pin-feedback').textContent=message;
        };
        article.append(pin);
      }

      results.append(article);
    }
    if(!matches.length)results.append(node('p','Nothing matches those filters. Try fewer words or use Clear search.'));
    const params=new URLSearchParams();
    if(query.value.trim())params.set('q',query.value.trim());
    if(area.value)params.set('area',area.value);
    if(kind.value)params.set('kind',kind.value);
    const url=new URL(location.href);url.search=params.toString();
    try{history.replaceState(null,'',url);}catch{}
  }
  query.addEventListener('input',render);area.addEventListener('change',render);kind.addEventListener('change',render);
  document.querySelectorAll('[data-query]').forEach(b=>b.onclick=()=>{query.value=b.dataset.query;area.value='';kind.value='';render();query.focus();});
  render();
}
})();
