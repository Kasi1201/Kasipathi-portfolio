// Redesigned Unified 3D WebGL Engine with Particle Morphing and Inertial Snapping

// Skills Data Definition with expanded Details
const skillsData = {
    "Python": { 
        desc: "Primary language for AI agent pipelines, machine learning, and data analytics. Built custom vector search engines and autonomous agent architectures.", 
        cert: "AWS Certified Dev Associate / HP LIFE Data Science", 
        projects: "AeroVision AI backend & routing core",
        proficiency: "95%",
        related: "PyTorch, FastAPI, NumPy, Pandas, LangChain"
    },
    "Agentic AI": {
        desc: "Design and deployment of multi-agent orchestration frameworks, autonomous loop reasoning systems, and tool-use function calling.", 
        cert: "DeepLearning.AI Agentic Systems Specialized", 
        projects: "AeroVision auto-inspections planner, DevBridge builder matcher",
        proficiency: "90%",
        related: "CrewAI, AutoGen, LangGraph, Semantic Kernel"
    },
    "JavaScript": { 
        desc: "Core language for high-performance interactive interfaces. Specialized in WebGL/Three.js render pipelines and GSAP animation sequences.", 
        cert: "Meta Front-End Developer Specialization", 
        projects: "DPS Labs storefront visual engine, AeroVision control HUD",
        proficiency: "90%",
        related: "ES6+, GSAP, Three.js, Node.js, Webpack"
    },
    "SQL": { 
        desc: "Advanced relational data modeling, query optimization, indexing strategies, and database transaction security.", 
        cert: "Google Data Analytics Professional", 
        projects: "DevBridge developer passport match scoring database",
        proficiency: "88%",
        related: "PostgreSQL, MySQL, Query Optimization, Database Design"
    },
    "React": { 
        desc: "Component-based architecture design, state management systems, custom hooks, and server-side rendering integration.", 
        cert: "React Advanced Development Specialization", 
        projects: "AeroVision dashboard console, DevBridge frontend",
        proficiency: "92%",
        related: "Next.js, Redux Toolkit, Zustand, Framer Motion, Tailwind"
    },
    "Node.js": { 
        desc: "Designed scalable RESTful APIs, real-time WebSocket communication channels, and secure middleware auth gates.", 
        cert: "Node.js Developer Certification", 
        projects: "DevBridge platform API and socket streams",
        proficiency: "90%",
        related: "Express, Socket.io, JWT, CORS, REST APIs"
    },
    "Machine Learning": { 
        desc: "Formulated neural network classifiers, clustering algorithms, and vector space embeddings for semantic query matching.", 
        cert: "Stanford Machine Learning Specialization", 
        projects: "AeroVision object detection and trajectory calculations",
        proficiency: "85%",
        related: "Scikit-Learn, TensorFlow, Vector Embeddings, Regression"
    },
    "Power BI": { 
        desc: "Engineered corporate BI dashboards, complex DAX logic, query transformations, and data schema normalization.", 
        cert: "Microsoft Certified: Power BI Data Analyst", 
        projects: "IRA KiDZ ad campaign conversion tracking reports",
        proficiency: "85%",
        related: "DAX, Power Query, ETL, Data Modeling"
    },
    "Tableau": { 
        desc: "Constructed executive data visualizations, cohort analyses, and geographical operation heatmaps.", 
        cert: "Tableau Desktop Specialist Certification", 
        projects: "DevBridge builder demographics and metrics analytics",
        proficiency: "80%",
        related: "Data Aggregation, Dashboard Design, Cohort Analysis"
    },
    "AWS": { 
        desc: "Architected serverless cloud setups (Lambda, S3, API Gateway), secure VPC networks, and CI/CD pipelines.", 
        cert: "AWS Certified Solutions Architect", 
        projects: "DPS Labs static host & database storage environments",
        proficiency: "88%",
        related: "IAM, Lambda, S3, API Gateway, CloudFront"
    },
    "Azure": { 
        desc: "Configured cloud computing nodes, database services, and system authentication channels.", 
        cert: "Microsoft Azure Fundamentals Certified", 
        projects: "DevBridge enterprise client sandboxes",
        proficiency: "82%",
        related: "Azure VMs, Blob Storage, Active Directory, App Service"
    },
    "Docker": { 
        desc: "Containerized software services to ensure environment parity across testing, staging, and production environments.", 
        cert: "Docker Certified Associate Skillset", 
        projects: "AeroVision telemetry simulator package deployment",
        proficiency: "85%",
        related: "Dockerfile, Docker Compose, Registry, Volumes"
    },
    "Git": { 
        desc: "Advanced version control workflows, branch merging, rebasing, hook configuration, and team collaboration layouts.", 
        cert: "Advanced Git Professional Workflow", 
        projects: "All development environments and release repositories",
        proficiency: "95%",
        related: "Rebase, Git Flow, Hooks, Submodules, Action Workflows"
    },
    "Digital Twin": { 
        desc: "Simulated real-world hardware nodes inside digital WebGL environments using stream-in telemetry coordinates.", 
        cert: "Industrial IoT Systems Specialist", 
        projects: "AeroVision virtual drone trajectory HUD",
        proficiency: "80%",
        related: "IoT Core, WebSocket Streams, WebGL, Telemetry HUD"
    },
    "Post Quantum Cryptography": { 
        desc: "Conducted security research into lattice-based encryption algorithms and quantum-safe handshake models.", 
        cert: "Advanced Cryptographic Systems Certification", 
        projects: "DevBridge passport authentication and signature shields",
        proficiency: "75%",
        related: "Lattice Encryption, Kyber, Dilithium, SSL Handshakes"
    }
};

const skillNames = Object.keys(skillsData);

// Global WebGL Context variables
let scene, camera, renderer, particleSystem, particleGeometry;
let currentPositions, targetPositions;
let skillsGroup, glassGlobeGroup, devBridgeNetwork;
const particleCount = 2000;

// Particle States Coordinates Map
const states = {};

// Physics-based Rotation values
let targetRotationX = 0;
let targetRotationY = 0;
let currentRotationX = 0;
let currentRotationY = 0;
const damping = 0.05; // Butter smooth inertial damping coefficient
const rotationSpeed = 0.003;

function initGlobalEngine() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    // Dimensions
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 1. Scene setup
    scene = new THREE.Scene();

    // 2. Camera setup
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 18);

    // 3. Renderer setup
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x38bdf8, 2.5, 40);
    blueLight.position.set(10, 10, 10);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0x818cf8, 1.8, 40);
    purpleLight.position.set(-10, -10, 10);
    scene.add(purpleLight);

    // 5. Generate coordinates for all 9 pages
    generateCoordinates();

    // 6. Points particle system
    currentPositions = new Float32Array(particleCount * 3);
    // Initialize particles to state 1 (Hero)
    for (let i = 0; i < particleCount * 3; i++) {
        currentPositions[i] = states[1][i];
    }

    particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(currentPositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.045,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    // 7. Interactive Groups setup
    setupSkillsSpheres();
    setupGlassGlobe();
    setupDevBridgeNetwork();

    // 8. Event bindings for canvas & interactive container
    const container = document.getElementById('skills-3d-container');
    setupCanvasInteractivity(container || canvas, canvas);

    // 9. Animation Loop
    function renderLoop() {
        requestAnimationFrame(renderLoop);

        // Constant baseline rotation on the main elements (with transition speed boost)
        const speedMult = window.particleSpeedMultiplier || 1.0;
        particleSystem.rotation.y += 0.001 * speedMult;
        
        if (skillsGroup && skillsGroup.scale.x > 0.01) {
            // Apply inertial damping to group rotation
            if (!window.isSkillsInteracting) {
                targetRotationY += 0.0015; // Slow spin when idle
            }
            skillsGroup.rotation.y += (targetRotationY - skillsGroup.rotation.y) * damping;
            skillsGroup.rotation.x += (targetRotationX - skillsGroup.rotation.x) * damping;
            
            // Align sprites to face camera
            skillsGroup.children.forEach(group => {
                if (group.children.length > 1) {
                    group.children[1].quaternion.copy(camera.quaternion);
                }
            });
        }

        if (glassGlobeGroup && glassGlobeGroup.scale.x > 0.01) {
            glassGlobeGroup.rotation.y += 0.0025;
            glassGlobeGroup.rotation.x += 0.001;
        }

        if (devBridgeNetwork && devBridgeNetwork.scale.x > 0.01) {
            devBridgeNetwork.rotation.y += 0.0015;
        }

        renderer.render(scene, camera);
    }
    renderLoop();

    // Resize Handler
    window.addEventListener('resize', () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });
}

// Coordinate generator for particle morphs (9 snap positions)
function generateCoordinates() {
    function spherePoint(r) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        return {
            x: r * Math.sin(phi) * Math.cos(theta),
            y: r * Math.sin(phi) * Math.sin(theta),
            z: r * Math.cos(phi)
        };
    }

    // State 1: Hero (Dense nebula)
    const s1 = [];
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const radius = 2 + Math.random() * 5;
        s1.push(
            radius * Math.cos(theta),
            (Math.random() - 0.5) * 4,
            radius * Math.sin(theta)
        );
    }
    states[1] = new Float32Array(s1);

    // State 2: About Me (Neural network behind silhouette)
    const s2 = [];
    for (let i = 0; i < particleCount; i++) {
        s2.push(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 12,
            -2.5 + (Math.random() - 0.5) * 2
        );
    }
    states[2] = new Float32Array(s2);

    // State 3: Skills Matrix (Concentrated spheres)
    const s3 = [];
    const sphereCount = skillNames.length;
    for (let i = 0; i < particleCount; i++) {
        const sphereIdx = i % sphereCount;
        const k = sphereIdx + 0.5;
        const phi = Math.acos(1 - 2 * k / sphereCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * k;
        const radius = 5.5;

        const bx = radius * Math.sin(phi) * Math.cos(theta);
        const by = radius * Math.sin(phi) * Math.sin(theta);
        const bz = radius * Math.cos(phi);

        const offset = spherePoint(0.4);
        s3.push(bx + offset.x, by + offset.y, bz + offset.z);
    }
    states[3] = new Float32Array(s3);

    // State 4: Projects Hub (Constellation scatter)
    const s4 = [];
    for (let i = 0; i < particleCount; i++) {
        const pt = spherePoint(7.5);
        s4.push(pt.x, pt.y, pt.z);
    }
    states[4] = new Float32Array(s4);

    // State 5: DevBridge Pipeline (originally s8)
    const s5 = [];
    for (let i = 0; i < particleCount; i++) {
        const segment = i % 4;
        s5.push(
            (Math.random() - 0.5) * 10,
            -4 + segment * 2.5,
            (Math.random() - 0.5) * 4
        );
    }
    states[5] = new Float32Array(s5);

    // State 6: Timeline (originally s9)
    const s6 = [];
    for (let i = 0; i < particleCount; i++) {
        s6.push(
            (Math.random() - 0.5) * 0.4,
            (i / particleCount - 0.5) * 12,
            0
        );
    }
    states[6] = new Float32Array(s6);

    // State 7: Certifications Badge Cloud (originally s10)
    const s7 = [];
    for (let i = 0; i < particleCount; i++) {
        s7.push(
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 9,
            -1
        );
    }
    states[7] = new Float32Array(s7);

    // State 8: Contact Spotlight (originally s11)
    const s8 = [];
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const r = 4 + Math.random() * 2;
        s8.push(r * Math.cos(theta), r * Math.sin(theta), -2);
    }
    states[8] = new Float32Array(s8);

    // State 9: Glass Earth Globe (originally s12)
    const s9 = [];
    for (let i = 0; i < particleCount; i++) {
        const pt = spherePoint(3.5);
        s9.push(pt.x, pt.y, pt.z);
    }
    states[9] = new Float32Array(s9);
}

// ----------------- MODULE: SKILLS HOVER SPHERES -----------------
let skillMeshes = [];
function setupSkillsSpheres() {
    skillsGroup = new THREE.Group();
    skillsGroup.scale.set(0, 0, 0); // hidden initially
    scene.add(skillsGroup);

    // Canvas Text Texture helper
    function createTextTexture(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(0,0,0,0)';
        ctx.fillRect(0, 0, 256, 64);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, 128, 32);
        return new THREE.CanvasTexture(canvas);
    }

    const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.1,
        metalness: 0.1,
        transmission: 0.9,
        ior: 1.5,
        thickness: 0.3,
        transparent: true,
        opacity: 0.75
    });

    const count = skillNames.length;
    for (let i = 0; i < count; i++) {
        const k = i + 0.5;
        const phi = Math.acos(1 - 2 * k / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * k;
        const radius = 5.5;

        const x = radius * Math.sin(phi) * Math.cos(theta);
        const y = radius * Math.sin(phi) * Math.sin(theta);
        const z = radius * Math.cos(phi);

        const group = new THREE.Group();
        group.position.set(x, y, z);
        skillsGroup.add(group);

        const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), glassMat.clone());
        mesh.userData = { name: skillNames[i] };
        group.add(mesh);
        skillMeshes.push(mesh);

        // Floating label
        const tex = createTextTexture(skillNames[i]);
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
        sprite.scale.set(2.5, 0.6, 1);
        sprite.position.y = 1.0;
        group.add(sprite);
    }
}

// ----------------- MODULE: GLASS GLOBE EARTH -----------------
function setupGlassGlobe() {
    glassGlobeGroup = new THREE.Group();
    glassGlobeGroup.scale.set(0, 0, 0); // hidden initially
    scene.add(glassGlobeGroup);

    // Inner wireframe sphere
    const wire = new THREE.Mesh(
        new THREE.SphereGeometry(3.5, 20, 20),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.08 })
    );
    glassGlobeGroup.add(wire);

    // Communication Arcs
    for (let i = 0; i < 12; i++) {
        const p1 = getRandomPointOnGlobe(3.5);
        const p2 = getRandomPointOnGlobe(3.5);
        const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const dist = p1.distanceTo(p2);
        mid.normalize().multiplyScalar(3.5 + dist * 0.2);

        const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
        const points = curve.getPoints(20);
        const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(points),
            new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.3 })
        );
        glassGlobeGroup.add(line);
    }

    function getRandomPointOnGlobe(r) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        return new THREE.Vector3(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
    }
}

// ----------------- MODULE: DEVBRIDGE NETWORK -----------------
function setupDevBridgeNetwork() {
    devBridgeNetwork = new THREE.Group();
    devBridgeNetwork.scale.set(0, 0, 0); // hidden
    scene.add(devBridgeNetwork);

    const points = [];
    const layers = 4;
    for (let l = 0; l < layers; l++) {
        const nodeY = -3 + l * 2;
        const nodesInLayer = 5;
        for (let n = 0; n < nodesInLayer; n++) {
            const angle = (n / nodesInLayer) * Math.PI * 2;
            const pt = new THREE.Vector3(4 * Math.cos(angle), nodeY, 4 * Math.sin(angle));
            points.push(pt);

            const nodeMesh = new THREE.Mesh(
                new THREE.SphereGeometry(0.12, 16, 16),
                new THREE.MeshBasicMaterial({ color: l === 1 ? 0x10b981 : 0x38bdf8 })
            );
            nodeMesh.position.copy(pt);
            devBridgeNetwork.add(nodeMesh);
        }
    }

    points.forEach((p, idx) => {
        for (let i = 0; i < 3; i++) {
            const target = points[Math.floor(Math.random() * points.length)];
            if (p !== target && p.distanceTo(target) < 4) {
                const geo = new THREE.BufferGeometry().setFromPoints([p, target]);
                const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.15 }));
                devBridgeNetwork.add(line);
            }
        }
    });
}

// Display skill card details in HTML
function displaySkillDetails(name) {
    const card = document.getElementById('skill-details-card');
    if (!card) return;

    const data = skillsData[name];
    if (!data) return;

    // Split related tech into badges
    const badgesHtml = data.related.split(', ').map(tech => 
        `<span class="bg-zinc-900 border border-glassBorder px-2.5 py-0.5 rounded text-[9px] font-mono text-cyan-300">${tech}</span>`
    ).join(' ');

    card.innerHTML = `
        <div class="space-y-4">
            <div class="flex justify-between items-center border-b border-glassBorder pb-2">
                <h3 class="font-outfit font-bold text-lg text-cyan-400">${name}</h3>
                <span class="text-[8px] bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-800 font-mono">VERIFIED</span>
            </div>
            
            <p class="text-xs text-white/80 leading-relaxed">${data.desc}</p>
            
            <!-- Dynamic progress slider -->
            <div class="space-y-1">
                <div class="flex justify-between text-[9px] font-mono text-white/50">
                    <span>PROFICIENCY</span>
                    <span class="text-cyan-400 font-semibold">${data.proficiency}</span>
                </div>
                <div class="w-full h-1 bg-zinc-950 rounded-full overflow-hidden border border-glassBorder">
                    <div class="skill-progress-fill h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full" style="width: 0%;"></div>
                </div>
            </div>

            <!-- Related tags -->
            <div class="space-y-1">
                <span class="text-[9px] font-mono text-white/40 block">RELATED STACK</span>
                <div class="flex flex-wrap gap-1.5">
                    ${badgesHtml}
                </div>
            </div>

            <div class="grid grid-cols-2 gap-3 pt-2 border-t border-glassBorder text-[9px] font-mono">
                <div>
                    <span class="text-white/40 block">CREDENTIAL</span>
                    <span class="text-white font-medium line-clamp-1">${data.cert}</span>
                </div>
                <div>
                    <span class="text-white/40 block">USAGE CASE</span>
                    <span class="text-white font-medium line-clamp-1">${data.projects}</span>
                </div>
            </div>
        </div>
    `;

    // Trigger animations
    gsap.fromTo(card.children[0], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    gsap.to(card.querySelector('.skill-progress-fill'), {
        width: data.proficiency,
        duration: 1.2,
        ease: "power2.out"
    });
}

// Raycasting and orbital camera adjustments
// Raycasting and orbital camera adjustments
function setupCanvasInteractivity(interactiveEl, canvas) {
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredMesh = null;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    interactiveEl.addEventListener('mousedown', (e) => {
        if (window.currentPage === 3) {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
            window.isSkillsInteracting = true; // disable snapping
        }
    });

    interactiveEl.addEventListener('mousemove', (e) => {
        // Spotlight calculation
        document.documentElement.style.setProperty('--global-mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--global-mouse-y', `${e.clientY}px`);

        if (window.currentPage === 3) {
            console.log("Skills page mousemove active! isDragging:", isDragging);
            if (isDragging && skillsGroup) {
                const deltaMove = {
                    x: e.clientX - previousMousePosition.x,
                    y: e.clientY - previousMousePosition.y
                };
                // Accumulate target rotations for smooth drag-inertia
                targetRotationY += deltaMove.x * rotationSpeed;
                targetRotationX += deltaMove.y * rotationSpeed;
                previousMousePosition = { x: e.clientX, y: e.clientY };
            }

            const rect = canvas.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            console.log("Calculated mouse NDC coords:", mouse.x, mouse.y);

            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(skillMeshes);
            console.log("Raycaster intersected meshes count:", intersects.length);

            if (intersects.length > 0) {
                interactiveEl.style.cursor = 'pointer';
                const hit = intersects[0].object;
                if (hoveredMesh !== hit) {
                    if (hoveredMesh) {
                        hoveredMesh.scale.set(1, 1, 1);
                        hoveredMesh.material.color.setHex(0xffffff);
                    }
                    hoveredMesh = hit;
                    gsap.to(hoveredMesh.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.3 });
                    hoveredMesh.material.color.setHex(0x38bdf8);
                    
                    const name = hit.userData.name;
                    displaySkillDetails(name);
                }
            } else {
                interactiveEl.style.cursor = isDragging ? 'grabbing' : (hoveredMesh ? 'pointer' : 'default');
                if (hoveredMesh && !isDragging) {
                    gsap.to(hoveredMesh.scale, { x: 1, y: 1, z: 1, duration: 0.3 });
                    hoveredMesh.material.color.setHex(0xffffff);
                    hoveredMesh = null;
                }
            }
        }
    });

    // Touch Support for mobile drag & interaction
    interactiveEl.addEventListener('touchstart', (e) => {
        if (window.currentPage === 3 && e.touches.length === 1) {
            isDragging = true;
            previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            window.isSkillsInteracting = true; // disable snapping
        }
    }, { passive: true });

    interactiveEl.addEventListener('touchmove', (e) => {
        if (window.currentPage === 3 && isDragging && e.touches.length === 1) {
            const clientX = e.touches[0].clientX;
            const clientY = e.touches[0].clientY;
            
            const deltaMove = {
                x: clientX - previousMousePosition.x,
                y: clientY - previousMousePosition.y
            };
            targetRotationY += deltaMove.x * rotationSpeed;
            targetRotationX += deltaMove.y * rotationSpeed;
            previousMousePosition = { x: clientX, y: clientY };

            // Raycasting on touchmove
            const rect = canvas.getBoundingClientRect();
            mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(skillMeshes);
            if (intersects.length > 0) {
                const hit = intersects[0].object;
                if (hoveredMesh !== hit) {
                    if (hoveredMesh) {
                        hoveredMesh.scale.set(1, 1, 1);
                        hoveredMesh.material.color.setHex(0xffffff);
                    }
                    hoveredMesh = hit;
                    gsap.to(hoveredMesh.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.3 });
                    hoveredMesh.material.color.setHex(0x38bdf8);
                    displaySkillDetails(hit.userData.name);
                }
            }
        }
    }, { passive: true });

    interactiveEl.addEventListener('touchend', () => {
        isDragging = false;
        window.isSkillsInteracting = false;
    });

    interactiveEl.addEventListener('click', (e) => {
        if (window.currentPage === 3) {
            const rect = canvas.getBoundingClientRect();
            mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(skillMeshes);

            if (intersects.length > 0) {
                const name = intersects[0].object.userData.name;
                displaySkillDetails(name);
            }
        }
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        window.isSkillsInteracting = false;
    });
}

// ----------------- GLOBAL PREPARATION TRIGGER -----------------
function morphToState(pageIdx) {
    if (!states[pageIdx]) return;

    // Morph Point Cloud positions
    const posAttr = particleGeometry.attributes.position;
    const target = states[pageIdx];

    gsap.to(posAttr.array, {
        endArray: target,
        duration: 1.5,
        ease: "power3.inOut",
        onUpdate: () => {
            posAttr.needsUpdate = true;
        }
    });

    // Page 3: 3D Skills Sphere Matrix disabled (using clean 2D layout)
    if (pageIdx === 3) {
        gsap.to(skillsGroup.scale, { x: 0, y: 0, z: 0, duration: 0.8 });
    } else {
        gsap.to(skillsGroup.scale, { x: 0, y: 0, z: 0, duration: 0.8 });
    }

    // Page 5: DevBridge Pipeline network active
    if (pageIdx === 5) {
        gsap.to(devBridgeNetwork.scale, { x: 1, y: 1, z: 1, duration: 1.2, ease: "power2.out" });
    } else {
        gsap.to(devBridgeNetwork.scale, { x: 0, y: 0, z: 0, duration: 0.8 });
    }

    // Page 9: Glass Earth Globe active
    if (pageIdx === 9) {
        gsap.to(glassGlobeGroup.scale, { x: 1, y: 1, z: 1, duration: 1.5, ease: "power2.out" });
    } else {
        gsap.to(glassGlobeGroup.scale, { x: 0, y: 0, z: 0, duration: 0.8 });
    }

    // Cinematic Camera movement transitions
    adjustCameraAngles(pageIdx);
}

function adjustCameraAngles(pageIdx) {
    let targetCamPos = { x: 0, y: 0, z: 18 };

    if (pageIdx === 1) {
        targetCamPos = { x: 0, y: 0, z: 18 };
    } 
    else if (pageIdx === 2) {
        targetCamPos = { x: 4, y: 1, z: 15 };
    } 
    else if (pageIdx === 3) {
        targetCamPos = { x: 0, y: 0, z: 18 };
    } 
    else if (pageIdx === 5) {
        targetCamPos = { x: 2, y: -2, z: 12 }; // DevBridge view
    } 
    else if (pageIdx === 9) {
        targetCamPos = { x: -4, y: 1, z: 10 }; // Globe view
    }

    // Cinematic 3D warp transition: Zoom deep into particles, then settle back
    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(window);

    // Step 1: Rapidly zoom camera inward (simulate forward motion through particles)
    gsap.to(camera.position, {
        x: (camera.position.x + targetCamPos.x) / 2,
        y: (camera.position.y + targetCamPos.y) / 2,
        z: 3.5, // Zoom deep into the particle field
        duration: 0.6,
        ease: "power2.in",
        onComplete: () => {
            // Step 2: Smoothly settle into the new page's camera position
            gsap.to(camera.position, {
                x: targetCamPos.x,
                y: targetCamPos.y,
                z: targetCamPos.z,
                duration: 1.2,
                ease: "power2.out"
            });
        }
    });

    // Temporarily increase particle rotation speed during warp
    gsap.to(window, {
        particleSpeedMultiplier: 12.0, // High-speed warp rotation
        duration: 0.5,
        ease: "power2.in",
        onComplete: () => {
            gsap.to(window, {
                particleSpeedMultiplier: 1.0,
                duration: 1.3,
                ease: "power2.out"
            });
        }
    });
}

// Bind WebGL engine to the target container
document.addEventListener('DOMContentLoaded', () => {
    // Inject canvas into designated skills container
    const container = document.getElementById('skills-3d-container');
    const canvas = document.getElementById('webgl-canvas');
    if (container && canvas) {
        // Move WebGL canvas to background, let container capture mouse events
        canvas.style.position = 'fixed';
        canvas.style.zIndex = '0';
    }
    initGlobalEngine();
});
