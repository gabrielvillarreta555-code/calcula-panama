import { festivalImpact } from '../lib/festival-impact';
for (const box of document.querySelectorAll<HTMLElement>('[data-festival-simulator]')) {
  const form=box.querySelector<HTMLFormElement>('form')!;
  const output=box.querySelector<HTMLElement>('[data-festival-output]')!;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const value=(name:string)=>Number((form.elements.namedItem(name) as HTMLInputElement).value);
    try {
      const result=festivalImpact({visitors:value('visitors'),spend:value('spend'),localShare:value('localShare'),merchants:value('merchants'),cost:value('cost'),investment:value('investment')});
      const money=(n:number)=>`B/.${n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
      output.textContent=`Simulación: gasto de visitantes ${money(result.total)}; compras locales ${money(result.local)}; ingreso bruto medio ${money(result.perMerchant)} por comerciante; saldo operativo medio ${money(result.operatingBalance)} antes de otros costos. Inversión organizativa separada: ${money(result.investment)}.`;
    } catch(error) { output.textContent=error instanceof Error?error.message:'Revisa los valores.'; }
  });
}
