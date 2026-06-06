import * as THREE from "three";

export default function getPopPlaces({
  geojson,
  radius = 25,
  color = 0xffcc00,
  size = 0.08,
} = {}) {

  const group = new THREE.Group();

  function latLonToXYZ(lat, lon, r) {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lon + 180) * Math.PI / 180;

    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
       r * Math.cos(phi),
       r * Math.sin(phi) * Math.sin(theta)
    );
  }

  const geometry = new THREE.SphereGeometry(size, 8, 8);
  const material = new THREE.MeshBasicMaterial({
    color,
  });

  geojson.features.forEach((feature) => {

    if (feature.geometry.type !== "Point") return;

    const [lon, lat] = feature.geometry.coordinates;

    const pos = latLonToXYZ(lat, lon, radius + 0.05);

    const marker = new THREE.Mesh(
      geometry,
      material.clone()
    );

    marker.position.copy(pos);

    // Larger cities appear bigger
    const pop = feature.properties.POP_MAX || 0;

    let scale = 1;

    if (pop > 10000000) scale = 3.5;
    else if (pop > 5000000) scale = 2.5;
    else if (pop > 1000000) scale = 1.8;

    marker.scale.setScalar(scale);

    group.add(marker);
  });

  return group;
}