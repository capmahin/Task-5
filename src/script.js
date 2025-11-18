import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import gsap from 'gsap';

class CameraTour {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.pointsOfInterest = [];
        this.cameraPositions = [];
        this.isAnimating = false;
        this.animationDuration = 2000; // milliseconds
        
        this.init();
        this.createPointsOfInterest();
        this.setupCameraPositions();
        this.setupEventListeners();
        this.animate();
    }

    init() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x222222);

        // Create camera
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 5, 10);

        // Create renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.getElementById('container').appendChild(this.renderer.domElement);

        // Create controls
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;

        // Add lights
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);

        // Add a ground plane
        const groundGeometry = new THREE.PlaneGeometry(20, 20);
        const groundMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x444444,
            roughness: 0.8,
            metalness: 0.2
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Add grid helper
        const gridHelper = new THREE.GridHelper(20, 20, 0x000000, 0x000000);
        gridHelper.material.opacity = 0.2;
        gridHelper.material.transparent = true;
        this.scene.add(gridHelper);

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    createPointsOfInterest() {
        // Point of Interest 1 - Red Cube
        const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
        const cubeMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xff4444,
            roughness: 0.3,
            metalness: 0.7
        });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cube.position.set(-6, 1, 0);
        cube.castShadow = true;
        this.scene.add(cube);
        this.pointsOfInterest.push(cube);

        // Add a label helper
        this.addLabel(cube.position, "Red Cube", 0xff4444);

        // Point of Interest 2 - Green Sphere
        const sphereGeometry = new THREE.SphereGeometry(1.5, 32, 32);
        const sphereMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x44ff44,
            roughness: 0.2,
            metalness: 0.8
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.set(0, 1.5, -4);
        sphere.castShadow = true;
        this.scene.add(sphere);
        this.pointsOfInterest.push(sphere);

        this.addLabel(sphere.position, "Green Sphere", 0x44ff44);

        // Point of Interest 3 - Blue Torus
        const torusGeometry = new THREE.TorusGeometry(1.5, 0.5, 16, 100);
        const torusMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4444ff,
            roughness: 0.1,
            metalness: 0.9
        });
        const torus = new THREE.Mesh(torusGeometry, torusMaterial);
        torus.position.set(6, 1.5, 0);
        torus.rotation.x = Math.PI / 2;
        torus.castShadow = true;
        this.scene.add(torus);
        this.pointsOfInterest.push(torus);

        this.addLabel(torus.position, "Blue Torus", 0x4444ff);
    }

    addLabel(position, text, color) {
        // Create a simple visual label using a small cube
        const labelGeometry = new THREE.BoxGeometry(0.3, 0.1, 0.3);
        const labelMaterial = new THREE.MeshBasicMaterial({ color: color });
        const label = new THREE.Mesh(labelGeometry, labelMaterial);
        label.position.copy(position);
        label.position.y += 2;
        this.scene.add(label);
    }

    setupCameraPositions() {
        // Predefined camera positions for each point of interest
        this.cameraPositions = [
            {
                position: new THREE.Vector3(-8, 4, 6),
                target: this.pointsOfInterest[0].position
            },
            {
                position: new THREE.Vector3(0, 5, 4),
                target: this.pointsOfInterest[1].position
            },
            {
                position: new THREE.Vector3(8, 4, 6),
                target: this.pointsOfInterest[2].position
            }
        ];
    }

    setupEventListeners() {
        document.getElementById('step1').addEventListener('click', () => this.moveToPoint(0));
        document.getElementById('step2').addEventListener('click', () => this.moveToPoint(1));
        document.getElementById('step3').addEventListener('click', () => this.moveToPoint(2));
    }

    moveToPoint(pointIndex) {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.controls.enabled = false;

        const targetPosition = this.cameraPositions[pointIndex].position;
        const targetLookAt = this.cameraPositions[pointIndex].target;
        
        const startPosition = this.camera.position.clone();
        
        // Calculate the target rotation
        const endQuaternion = new THREE.Quaternion();
        const direction = new THREE.Vector3().subVectors(targetLookAt, targetPosition).normalize();
        const rotationMatrix = new THREE.Matrix4().lookAt(targetPosition, targetLookAt, new THREE.Vector3(0, 1, 0));
        endQuaternion.setFromRotationMatrix(rotationMatrix);

        // Use GSAP for smooth animation
        const duration = this.animationDuration / 1000; // Convert to seconds for GSAP
        
        // Animate camera position
        gsap.to(this.camera.position, {
            x: targetPosition.x,
            y: targetPosition.y,
            z: targetPosition.z,
            duration: duration,
            ease: "power2.inOut"
        });
        
        // Animate camera rotation using quaternions
        gsap.to(this.camera.quaternion, {
            x: endQuaternion.x,
            y: endQuaternion.y,
            z: endQuaternion.z,
            w: endQuaternion.w,
            duration: duration,
            ease: "power2.inOut",
            onComplete: () => {
                this.isAnimating = false;
                this.controls.enabled = true;
                this.updateInfo(`Now viewing: ${this.getPointName(pointIndex)}`);
            }
        });

        this.updateInfo(`Moving to: ${this.getPointName(pointIndex)}`);
    }

    getPointName(index) {
        const names = ["Red Cube", "Green Sphere", "Blue Torus"];
        return names[index];
    }

    updateInfo(message) {
        document.getElementById('info').textContent = message;
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Rotate objects slightly for visual interest
        if (!this.isAnimating) {
            this.pointsOfInterest[0].rotation.y += 0.01; // Cube rotation
            this.pointsOfInterest[2].rotation.z += 0.005; // Torus rotation
        }

        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize the camera tour when the page loads
new CameraTour();