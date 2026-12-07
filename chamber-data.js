'use strict';
// These are fictional training records, not observational datasets or accounts of real incidents.
const chamberCases=[
 {id:'halcyon',code:'EC-01',title:'The Halcyon Clock',short:'The Halcyon Clock',image:'rail',summary:'Two records label the same events 43 seconds apart. Find out what shifted, and what the records cannot tell you.',kind:'clock',unknown:'The evidence does not establish why the camera clock was offset or what happened before the recorded interval.',cards:[
  ['relay','Relay dispatch log','Primary record','Rack R-02, restored copy. A hatch opens at 12:04:05, a pulse occurs at 12:04:18, and a lamp dims at 12:04:39. The relay recorded the event sequence as 1, 2, 3.'],
  ['camera','Camera event log','Primary record','Bay camera local time. The same hatch opens at 12:04:48, the pulse occurs at 12:05:01, and the lamp dims at 12:05:22. Frame order is uninterrupted across these three events.'],
  ['reference','Reference-clock check','Independent check','A separately timed beacon flashes during the pulse at 12:04:18. The relay records it at 12:04:18; the Bay camera records it at 12:05:01. Neither device wrote to the beacon log.'],
  ['rumor','Handwritten witness note','Personal account','“It felt like we lost a little time.” The note was written afterward and does not list a clock reading.'],
  ['scrap','Maintenance slip','Unverified context','Camera calibration was planned that week. The slip has no sign-off and does not identify which unit was checked.'],
 ],theories:[
  ['offset','The camera’s timestamps are consistently 43 seconds ahead of the reference.'],
  ['gap','A 43-second gap removed one of the recorded events.'],
  ['unknown','The observations don’t let us compare the clocks at all.'],
 ],answer:'offset',needed:['relay','camera','reference'],verdict:'All three pairs differ by the same 43 seconds, and the separate beacon agrees with the relay. That supports a camera clock offset for the observed interval, not a missing event.',link:['Read the Halcyon route','connections.html#interval'],
 },
 {id:'echo',code:'EC-02',title:'The Receiver Echo',short:'The Receiver Echo',image:'colony',summary:'A clean tone keeps returning. Work out whether it comes in through the antenna or somewhere in the receiver chain.',kind:'signal',unknown:'The observations narrow the likely origin to the first receiver chain. They do not identify the defective component or prove what caused the change.',cards:[
  ['normal','Sky-channel trace','Primary record','With the first receiver on its usual antenna, a narrow line appears every 12 seconds. There are four cycles in this recording.'],
  ['control','Shielded-input control','Control','The antenna cable is replaced by a shielded test load at the receiver input. The first receiver still records the same 12-second pattern.'],
  ['second','Independent receiver trace','Independent check','Another receiver on its own antenna takes simultaneous samples. It does not show the line at the same times, within the reported sensitivity.'],
  ['service','Service desk receipt','Unverified context','A service date is recorded for the first receiver. The receipt has no firmware version or list of actual work.'],
  ['color','Color-inverted display','Duplicate display','The same sky-channel data is rendered in inverse colors. It looks more dramatic but adds no new measurement.'],
 ],theories:[
  ['sky','The first receiver proves the tone is arriving from a source in the sky.'],
  ['chain','The pattern is likely entering within or near the first receiver chain, not through its antenna.'],
  ['firmware','The service receipt alone identifies the component that produces the tone.'],
 ],answer:'chain',needed:['control','second'],verdict:'The tone persists on the shielded input and is absent in a separate simultaneous receiver. That combination supports looking inside or near the first receiver chain before attributing it to the sky.',link:['Try the signal averaging model','signals.html#signal-noise'],
 },
];
