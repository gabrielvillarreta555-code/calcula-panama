import { fairBudget } from '../lib/fair-budget';
for (const box of document.querySelectorAll<HTMLElement>('[data-fair-simulator]')) {
  const form = box.querySelector<HTMLFormElement>('form')!;
  const output = box.querySelector<HTMLElement>('[data-fair-output]')!;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const value = (name: string) => Number((form.elements.namedItem(name) as HTMLInputElement).value);
    try {
      const result = fairBudget(value('fixed'), value('price'), value('variable'), value('units'));
      output.textContent = `${result.breakEven === null ? 'El margen no permite recuperar costos mediante ventas adicionales' : `Equilibrio en ${result.breakEven.toLocaleString('en-US')} unidades`}; resultado estimado: B/.${result.profit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}.`;
    } catch (error) { output.textContent = error instanceof Error ? error.message : 'Revisa los valores.'; }
  });
}
