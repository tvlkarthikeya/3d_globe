import * as THREE from "three";

export default function getHighways({
  geojson,
  radius = 25,
  color = 0xffffff,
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

  geojson.features.forEach((feature) => {

    const geom = feature.geometry;

    if (!geom) return;

    const lines =
      geom.type === "LineString"
        ? [geom.coordinates]
        : geom.type === "MultiLineString"
        ? geom.coordinates
        : [];

    lines.forEach((coords) => {

      const vertices = [];

      coords.forEach(([lon, lat]) => {

        const p = latLonToXYZ(
          lat,
          lon,
          radius + 0.02
        );

        vertices.push(p.x, p.y, p.z);
      });

      if (vertices.length < 6) return;

      const geometry = new THREE.BufferGeometry();

      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(vertices, 3)
      );

      const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.7,
      });

      const line = new THREE.Line(
        geometry,
        material
      );

      group.add(line);
    });
  });

  return group;
}