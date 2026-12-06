export function agroScenario(area:number,cost:number,yieldPerHectare:number,price:number){
 if(![area,cost,yieldPerHectare,price].every(Number.isFinite)||area<=0||area>100000||[cost,yieldPerHectare,price].some(n=>n<0||n>1000000))throw new RangeError('Revisa los valores del escenario.');
 const money=(n:number)=>Math.round((n+Number.EPSILON)*100)/100;
 const revenue=money(area*yieldPerHectare*price);
 const expenses=money(area*cost);
 return {revenue,expenses,balance:money(revenue-expenses)};
}
