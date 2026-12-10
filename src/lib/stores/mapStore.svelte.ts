import type { Map as MaplibreMap, PaddingOptions } from 'maplibre-gl';
import { MOBILE_QUERY } from '$lib/map/style';

let _map: MaplibreMap | null = null;

export function setMap(m: MaplibreMap): void { _map = m; }
export function getMap(): MaplibreMap | null { return _map; }

/* Center targets in the part of the map not covered by the UI:
   mobile → between the search card and the collapsed sheet; desktop → right of the panel */
function visiblePadding(): PaddingOptions {
	return matchMedia(MOBILE_QUERY).matches
		? { top: 110, bottom: 70, left: 0, right: 0 }
		: { top: 0, bottom: 0, left: 380, right: 0 };
}

class MapStore {
	markerCoords = $state<[number, number] | null>(null);
	isReverseMode = $state(false);
	mapLoaded = $state(false);

	flyTo(coords: [number, number]): void {
		this.markerCoords = coords;
		_map?.flyTo({
			center: coords,
			padding: visiblePadding(),
			zoom: 16,
			duration: 1400,
			curve: 1.4,
			essential: true
		});
	}

	toggleReverseMode(): void {
		this.isReverseMode = !this.isReverseMode;
	}

	setMapLoaded(v: boolean): void {
		this.mapLoaded = v;
	}
}

export const mapStore = new MapStore();
