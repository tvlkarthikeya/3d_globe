import * as THREE from "three";

export default function getPopPlaces({
  geojson,
  radius = 2.02,
  color = 0xffaa00,
} = {}) {

  const verts = [];

  function latLonToXYZ(lat, lon, r) {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lon + 180) * Math.PI / 180;

    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  geojson.features.forEach(feature => {

    if (feature.geometry.type !== "Point") return;

    const [lon, lat] = feature.geometry.coordinates;

    const p = latLonToXYZ(lat, lon, radius);

    verts.push(p.x, p.y, p.z);
  });

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(verts, 3)
  );

  const material = new THREE.PointsMaterial({
    color,
    size: 0.03,
    transparent: true,
    opacity: 0.9,
  });

  return new THREE.Points(geometry, material);
}