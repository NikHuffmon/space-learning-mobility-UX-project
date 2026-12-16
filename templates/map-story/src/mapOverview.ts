import type L from 'leaflet';
import { point } from 'leaflet';

export function overviewOptions(map:L.Map,bounds:L.LatLngBounds,regional:boolean,maximum=regional?16:17) {
  // getBoundsZoom clamps its result to the existing minimum. Release that
  // minimum first, otherwise a smaller viewport cannot calculate a wider fit.
  map.setMinZoom(0);
  const size=map.getSize();
  const padding:[number,number]=[Math.min(60,size.x*.12),Math.min(70,size.y*.14)];
  const fitZoom=map.getBoundsZoom(bounds,false,point(padding[0]*2,padding[1]*2));
  const maxZoom=Math.min(maximum,fitZoom);
  map.setMinZoom(Math.max(0,maxZoom-(regional?0:1)));
  return {padding,maxZoom};
}
