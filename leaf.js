(() => {
'use strict';
const $=id=>document.getElementById(id), buttons=[...document.querySelectorAll('[data-route]')];
const routes={
 water:['Xylem → air spaces → stoma','Water through the leaf',['Liquid water arrives through xylem in a vein.','Some water evaporates from moist tissue surfaces into leaf air spaces.','Water vapor exits through a stoma.'],'Only part of the transported water takes this drawn route.'],
 carbon:['Outside air → stoma → leaf cells','Carbon dioxide into the leaf',['Carbon dioxide enters through an open stoma.','It diffuses through internal air spaces.','Photosynthetic cells use it as a carbon source for building sugars.'],'Gas movement in this example depends on the concentration difference.'],
 sugar:['Photosynthetic tissue → phloem → other tissues','Sugars out of the leaf',['Photosynthetic tissue makes sugars.','Sugars can be loaded into phloem in a vein.','Phloem can deliver sugars to growing or storage tissues elsewhere.'],'This arrow is drawn for a mature leaf that exports sugars.']
};
function choose(key){
 const [role,name,steps,note]=routes[key];
 buttons.forEach(b=>{const on=b.dataset.route===key;b.setAttribute('aria-pressed',String(on));document.querySelector('[data-trace="'+b.dataset.route+'"]').classList.toggle('leaf-off',!on);});
 $('leaf-role').textContent=role;$('leaf-name').textContent=name;
 $('leaf-steps').replaceChildren(...steps.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));
 $('leaf-note').textContent=note;
}
for(const b of buttons)b.onclick=()=>choose(b.dataset.route);
choose('water');$('leaf-interactive').hidden=false;
})();
