import rows from '../data/provincial-pib-2025.json';
for(const box of document.querySelectorAll<HTMLElement>('[data-province-selector]')){
 const select=box.querySelector<HTMLSelectElement>('select')!;
 const output=box.querySelector<HTMLElement>('[data-province-output]')!;
 const render=()=>{const p=rows.find(r=>r.name===select.value);if(!p)return;const pct=p.nominal/90698.8*100;output.textContent=`${p.name}: PIB nominal B/.${p.nominal.toLocaleString('en-US',{minimumFractionDigits:1})} millones; volumen encadenado B/.${p.real.toLocaleString('en-US',{minimumFractionDigits:1})} millones; cambio real ${p.growth.toFixed(1)} % frente a 2024; participación nominal ${pct.toFixed(1)} % en el total nacional; PIB nominal por habitante B/.${p.perCapita.toLocaleString('en-US',{minimumFractionDigits:1})} según el cálculo oficial del INEC. INEC, 2025 (E).`};
 select.addEventListener('change',render);render();
}
