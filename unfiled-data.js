'use strict';
const unfiled={
  title:'The Unfiled Room',
  description:'Follow three archive records to discover where a nameless jacket went. Fictional investigation with an optional hidden reading room.',
  items:[
    {id:'jacket',title:'The nameless jacket',kind:'Cover sleeve',excerpt:'Cloth sleeve, accession AET-041. The handwritten title has worn away. A small moon-shaped stamp is visible near the hinge.',hint:'A blank title does not remove the accession number.'},
    {id:'intake',title:'Intake register',kind:'Original register',excerpt:'AET-041, “The Lantern Index.” Accepted 19:20, dock 2. The field slip arrived in the original cloth jacket.',hint:'This register ties a title to an accession number.'},
    {id:'copy',title:'Duplicate receipt',kind:'Handling record',excerpt:'AET-041 copied at 19:35. One reading copy sent upstairs. The original remained with the transfer clerk pending a new shelf assignment.',hint:'“Copied” does not by itself show where the original ended up.'},
    {id:'move',title:'Transfer ledger',kind:'Original transfer',excerpt:'AET-041 moved at 19:50. The receiving desk in the Lantern Reading Room signed for the original. No disposal was logged.',hint:'This is a separate confirmation of where the original was received.'},
    {id:'memo',title:'Unsigned hallway note',kind:'Unverified note',excerpt:'“I thought the burned-looking jacket meant the file was destroyed. Maybe it was the lid off the old lamp box.” No accession number or date.',hint:'An impression with no record ID is weak evidence for the fate of this particular file.'},
  ],
  theories:[
    ['removed','The file was destroyed; the unsigned note proves it.'],
    ['renamed','The identifier no longer refers to anything because the title rubbed off.'],
    ['moved','The title can be recovered from the intake record, and the original was transferred.'],
  ],
  essential:['jacket','intake','move'],
  titleRecord:'The Lantern Index',
  roomText:'The light is turned low so a reader can see both the printed entry and the faint marks beneath it. On the first card: “Make two records. One of what you saw. Another of what you thought it meant.”',
};
