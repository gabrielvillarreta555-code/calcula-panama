"""Reproduce el mapa a partir del GeoJSON original de STRI/IGNTG descargado desde la URL documentada en REGISTRO-DARK.md. Uso: python mapa-pib-provincial.py /ruta/panama-provinces-arcgis.geojson. Requiere matplotlib."""
import sys
import json,matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon
from matplotlib.colors import LinearSegmentedColormap,Normalize
from matplotlib.cm import ScalarMappable
from pathlib import Path
root=Path(__file__).resolve().parents[2]
if len(sys.argv)!=2: raise SystemExit('Indica la ruta del GeoJSON de ArcGIS descrito en REGISTRO-DARK.md')
data=json.load(open(sys.argv[1]))
values={x['name']:x['nominal']/90698.8*100 for x in json.load(open(root/'src/data/provincial-pib-2025.json'))}
fig,ax=plt.subplots(figsize=(12,6),facecolor='#080d15');ax.set_facecolor('#080d15')
cmap=LinearSegmentedColormap.from_list('night',['#233957','#527bac','#d8ac69']);norm=Normalize(0,max(values.values()))
for feature in data['features']:
 name=feature['properties']['Provincia'];geo=feature['geometry'];parts=geo['coordinates'] if geo['type']=='MultiPolygon' else [geo['coordinates']]
 for part in parts:
  ring=part[0];step=max(1,len(ring)//350);xy=ring[::step];
  if xy[-1]!=ring[-1]:xy.append(ring[-1])
  ax.add_patch(Polygon(xy,closed=True,facecolor=cmap(norm(values[name])) if name in values else '#465161',edgecolor='#b6c7d8',linewidth=.35))
ax.set_xlim(-83.1,-77.0);ax.set_ylim(6.9,9.8);ax.set_aspect(1.05);ax.axis('off')
ax.text(-82.95,9.58,'PIB nominal provincial · 2025 (E)',color='#f4efe7',fontsize=19,fontfamily='serif')
ax.text(-82.95,9.34,'Participación en el total nacional (%)',color='#c1d2e4',fontsize=11)
sm=ScalarMappable(norm=norm,cmap=cmap);sm.set_array([]);cb=fig.colorbar(sm,ax=ax,orientation='horizontal',fraction=.035,pad=.025,shrink=.7);cb.ax.tick_params(colors='#e4eaf2',labelsize=9);cb.outline.set_edgecolor('#9eb1c3');cb.set_label('Participación nominal (%) · comarcas en gris sin PIB separado',color='#e4eaf2',fontsize=9)
fig.savefig(root/'public/economia/mapa-pib-provincial-2025.webp',format='webp',dpi=125,bbox_inches='tight',facecolor='#080d15')
