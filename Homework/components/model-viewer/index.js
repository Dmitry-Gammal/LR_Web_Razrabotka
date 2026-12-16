import * as THREE from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js";

export class RacingCarViewer {
    constructor(parent) {
        this.parent = parent;
        this.canvasContainer = parent.querySelector(".racing-car-viewer__canvas");
        this.status = parent.querySelector(".racing-car-viewer__status");
        this.model = null;
        this.animationFrame = null;
        this.resizeObserver = null;
        this.disposed = false;
        this.modelRadius = 1;
        this.onResize = this.resize.bind(this);
        this.onControlClick = this.handleControlClick.bind(this);
    }

    showStatus(message, isError = false) {
        this.status.textContent = message;
        this.status.classList.toggle("is-error", isError);
        this.status.hidden = !message;
    }

    render() {
        try {
            this.renderer = new THREE.WebGLRenderer({antialias: true});
        } catch (error) {
            console.error("Не удалось создать WebGL renderer для 3D-модели.", error);
            this.showStatus("3D-просмотр недоступен в этом браузере.", true);
            this.setControlsDisabled(true);
            return;
        }

        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1;
        this.renderer.shadowMap.enabled = true;
        this.renderer.domElement.setAttribute("aria-label", "Вращаемая 3D-модель гоночного автомобиля");
        this.canvasContainer.append(this.renderer.domElement);

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x181b20);

        this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
        this.scene.add(new THREE.HemisphereLight(0xffffff, 0x55515b, 2.2));

        const keyLight = new THREE.DirectionalLight(0xffffff, 3);
        keyLight.position.set(4, 8, 6);
        keyLight.castShadow = true;
        this.scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 1.4);
        fillLight.position.set(-5, 3, -4);
        this.scene.add(fillLight);

        this.ground = new THREE.Mesh(
            new THREE.PlaneGeometry(200, 200),
            new THREE.MeshStandardMaterial({color: 0x252a31, roughness: 0.92}),
        );
        this.ground.rotation.x = -Math.PI / 2;
        this.ground.position.y = -0.025;
        this.ground.receiveShadow = true;
        this.scene.add(this.ground);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.08;
        this.controls.maxPolarAngle = Math.PI / 2 - 0.03;

        this.parent.querySelectorAll("[data-view], [data-zoom]")
            .forEach((button) => button.addEventListener("click", this.onControlClick));

        if (typeof ResizeObserver !== "undefined") {
            this.resizeObserver = new ResizeObserver(this.onResize);
            this.resizeObserver.observe(this.canvasContainer);
        } else {
            window.addEventListener("resize", this.onResize);
        }

        this.resize();
        this.animate();
        this.loadModel();
    }

    loadModel() {
        const modelUrl = new URL("../../models/racing-car.glb", import.meta.url);
        new GLTFLoader().load(
            modelUrl.href,
            (gltf) => {
                if (this.disposed) {
                    this.disposeObject(gltf.scene);
                    return;
                }

                if (!this.fitModel(gltf.scene)) {
                    this.disposeObject(gltf.scene);
                    return;
                }

                this.model = gltf.scene;
                this.scene.add(this.model);
                this.showStatus("");
            },
            (event) => {
                if (event.total > 0) {
                    const percent = Math.round((event.loaded / event.total) * 100);
                    this.showStatus(`Загружаем 3D-модель: ${percent}%`);
                }
            },
            (error) => {
                if (this.disposed) {
                    return;
                }
                console.error("Не удалось загрузить файл модели racing-car.glb.", error);
                this.showStatus("Не удалось загрузить 3D-модель. Проверьте файл и подключение к интернету.", true);
                this.setControlsDisabled(true);
            },
        );
    }

    fitModel(model) {
        const originalBounds = new THREE.Box3().setFromObject(model);
        const originalSize = originalBounds.getSize(new THREE.Vector3());
        const largestSide = Math.max(originalSize.x, originalSize.y, originalSize.z);

        if (!Number.isFinite(largestSide) || largestSide <= 0) {
            this.showStatus("В файле нет геометрии для отображения.", true);
            this.setControlsDisabled(true);
            return false;
        }

        model.scale.setScalar(3.5 / largestSide);
        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.y -= bounds.min.y;
        model.position.z -= center.z;

        const fittedBounds = new THREE.Box3().setFromObject(model);
        const sphere = fittedBounds.getBoundingSphere(new THREE.Sphere());
        this.modelRadius = Math.max(sphere.radius, 0.5);
        this.controls.target.set(0, Math.max(sphere.center.y * 0.65, this.modelRadius * 0.2), 0);
        this.controls.minDistance = this.modelRadius * 1.15;
        this.controls.maxDistance = this.modelRadius * 8;

        model.traverse((object) => {
            if (object.isMesh) {
                object.castShadow = true;
                object.receiveShadow = true;
            }
        });

        this.setView("front", true);
        return true;
    }

    setView(view, initial = false) {
        const distance = this.modelRadius * 3.8;
        const target = this.controls.target;
        const positions = {
            front: [0, this.modelRadius * 0.55, distance],
            back: [0, this.modelRadius * 0.55, -distance],
            left: [-distance, this.modelRadius * 0.55, 0],
            right: [distance, this.modelRadius * 0.55, 0],
        };
        const [x, y, z] = positions[view] || positions.front;
        this.camera.position.set(target.x + x, target.y + y, target.z + z);
        this.camera.lookAt(target);
        this.controls.update();

        if (!initial) {
            this.controls.saveState();
        }
    }

    handleControlClick(event) {
        const {view, zoom} = event.currentTarget.dataset;
        if (view) {
            this.setView(view);
        } else if (zoom === "in") {
            this.zoomCamera(1 / 1.25);
        } else if (zoom === "out") {
            this.zoomCamera(1.25);
        }
    }

    zoomCamera(factor) {
        const offset = this.camera.position.clone()
            .sub(this.controls.target)
            .multiplyScalar(factor);
        this.camera.position.copy(this.controls.target).add(offset);
        this.controls.update();
    }

    setControlsDisabled(disabled) {
        this.parent.querySelectorAll("[data-view], [data-zoom]")
            .forEach((button) => {
                button.disabled = disabled;
            });
    }

    resize() {
        if (!this.renderer || this.disposed) {
            return;
        }

        const {width, height} = this.canvasContainer.getBoundingClientRect();
        if (width === 0 || height === 0) {
            return;
        }

        this.renderer.setSize(width, height, false);
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
    }

    animate() {
        if (this.disposed) {
            return;
        }

        this.animationFrame = window.requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    disposeObject(object) {
        object.traverse((child) => {
            if (!child.isMesh) {
                return;
            }

            child.geometry?.dispose();
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            materials.forEach((material) => {
                if (!material) {
                    return;
                }
                Object.values(material).forEach((value) => {
                    if (value?.isTexture) {
                        value.dispose();
                    }
                });
                material.dispose();
            });
        });
    }

    dispose() {
        if (this.disposed) {
            return;
        }

        this.disposed = true;
        if (this.animationFrame !== null) {
            window.cancelAnimationFrame(this.animationFrame);
        }
        this.resizeObserver?.disconnect();
        window.removeEventListener("resize", this.onResize);
        this.parent.querySelectorAll("[data-view], [data-zoom]")
            .forEach((button) => button.removeEventListener("click", this.onControlClick));
        this.controls?.dispose();

        if (this.model) {
            this.disposeObject(this.model);
            this.scene.remove(this.model);
        }
        if (this.ground) {
            this.ground.geometry.dispose();
            this.ground.material.dispose();
            this.scene.remove(this.ground);
        }
        this.renderer?.dispose();
        this.renderer?.domElement.remove();
    }
}
