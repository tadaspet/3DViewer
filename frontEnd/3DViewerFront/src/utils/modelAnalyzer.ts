import * as THREE from 'three';

/**
 * Counts the total number of vertices in the scene
 */
export function countVertices(object: THREE.Object3D): number {
  let vertexCount = 0;

  object.traverse((child) => {
    if (child instanceof THREE.Mesh && child.geometry) {
      const position = child.geometry.getAttribute('position');
      if (position) {
        vertexCount += position.count;
      }
    }
  });

  return vertexCount;
}
