import * as L from 'leaflet';

declare module 'leaflet' {
 namespace Routing {
 interface RoutingControlOptions extends L.ControlOptions {
 waypoints?: L.LatLng[];
 lineOptions?: {
 styles?: L.PolylineOptions[];
 extendToWaypoints?: boolean;
 missingRouteTolerance?: number;
 };
 routeWhileDragging?: boolean;
 addWaypoints?: boolean;
 show?: boolean;
 createMarker?: (i: number, waypoint: any, n: number) => L.Marker | null;
 showAlternatives?: boolean;
 }

 interface IRouter {
 route(waypoints: L.LatLng[], callback: (error: any, routes: any[]) => void, context?: any, options?: any): void;
 }

 class Control extends L.Control {
 constructor(options?: RoutingControlOptions);
 getWaypoints(): any[];
 setWaypoints(waypoints: L.LatLng[]): this;
 on(type: string, fn: (e: any) => void, context?: any): this;
 }

 function control(options?: RoutingControlOptions): Control;
 }
}
