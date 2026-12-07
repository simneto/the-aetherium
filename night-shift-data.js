'use strict';
const nightShift={
 title:'Night Shift at Halcyon',
 description:'Explore four rooms, run station checks, and trace a repeated printout to its source.',
 rooms:[
  {id:'dispatch',number:'01',title:'Dispatch Desk',scene:'The printer clicks twice, then goes silent. Two strips curl toward the floor in precisely the same arc.',button:'Compare the receipt strips',check:'Both strips carry event ID DH-104 and payload checksum 7C. The second strip arrived six seconds after the first.',record:'The second receipt repeated event DH-104; the strips by themselves do not tell you whether it was received twice.',link:['Read the Receiver Echo dossier','chamber.html#echo']},
  {id:'antenna',number:'02',title:'Antenna Gallery',scene:'A green display in the far corner records what reaches the front end. Its own spool is separate from the dispatch printer.',button:'Inspect the independent antenna log',check:'At 02:18:00 the antenna log records packet DH-104. It records no matching packet at 02:18:06 within its logged sensitivity.',record:'The antenna front end recorded one matching packet in the six-second window, not two.',link:['Why an independent control matters','compendium.html#calibration']},
  {id:'spool',number:'03',title:'Tape Room',scene:'Behind a dull glass pane, a spool pulls the same strip of tape under a head each time the test switch is pressed.',button:'Read the local playback log',check:'Mode: local playback. 02:18:06 — queued receipt DH-104 forwarded to dispatch. Input path: spool → printer. Antenna input not in playback chain.',record:'A local playback log shows receipt DH-104 sent to the printer when the duplicate appeared.',link:['Compare a similar but different case','chamber.html#halcyon']},
  {id:'clock',number:'04',title:'Timing Cabinet',scene:'A small clock ticks behind a service panel. It has no speaker, but you can feel the cabinet tap with every second.',button:'Read both reference ticks',check:'At the same independent marker, both loggers record 02:18:00. At the next marker, both record 02:18:06. No relative offset appears in this trial.',record:'The two logs agree at both independent markers; a simple clock offset does not explain the duplicate.',link:['Return to the missing interval trail','connections.html#interval']},
 ],
 conclusions:[
 ['repeat','A second matching packet reached the antenna six seconds after the first.'],
 ['playback','The evidence supports a local playback of the first receipt, not a second matching antenna packet.'],
 ['time','A 43-second camera offset explains the duplicate receipt on this shift.'],
 ],
 result:'The second receipt was displayed again locally. The independent antenna log detected one matching packet; the tape-room log identifies a second local send to dispatch; the clock check shows their timestamps agree for this trial.',
 limit:'The case does not establish who enabled playback or whether another weak signal was below the antenna log’s sensitivity.',
};
