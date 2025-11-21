interface Props {
  latitude: number;
  longitude: number;
  height?: number;
}

export const MapPreview = ({ latitude, longitude, height = 280 }: Props) => (
  <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
    <div
      className="flex items-center justify-center bg-slate-900 text-white"
      style={{ height }}
    >
      <div className="text-center text-sm">
        <p className="font-semibold">Map Placeholder</p>
        <p>
          Lat: {latitude.toFixed(3)} · Lng: {longitude.toFixed(3)}
        </p>
        <p className="mt-2 text-xs text-slate-200">
          Plug real Google Maps / OpenStreetMap component here.
        </p>
      </div>
    </div>
  </div>
);

