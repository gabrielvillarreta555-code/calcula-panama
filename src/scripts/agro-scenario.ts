import {agroScenario} from '../lib/agro-scenario';
for(const box of document.querySelectorAll<HTMLElement>('[data-agro-simulator]')){
 const form=box.querySelector<HTMLFormElement>('form')!;const output=box.querySelector<HTMLElement>('[data-agro-output]')!;
 form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;
 const value=(name:string)=>Number((form.elements.namedItem(name) as HTMLInputElement).value);
 try{const r=agroScenario(value('area'),value('cost'),value('yield'),value('price'));const fmt=(n:number)=>`B/.${n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;output.textContent=`Escenario hipotético: ingreso ${fmt(r.revenue)}; costo ${fmt(r.expenses)}; diferencia ${fmt(r.balance)}. No incluye costos omitidos.`}catch(e){output.textContent=e instanceof Error?e.message:'Revisa los valores.'}
 });
}
