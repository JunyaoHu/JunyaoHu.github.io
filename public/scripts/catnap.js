/* Catnap — 3D 翻滚方块小游戏（three.js）。把猫从蓝色小窝滚进粉色小窝，通关后直接显示一段留言。 */
/* 留言以密文存放，通关时用内置的 key 解开：只是为了不让它在源码里一眼被剧透。 */
const DREAM_SALT = 'EvQc6AcZLUQ31pwgkeZInA==';
const DREAM_IV = 'sMD5Sset7IBpbbFT';
const DREAM_CT = 'CogwF14XFzkQ+R0+YUpzMp9zAsawJ9/MfmpfKfRMVoof1aGy1DPCp0rxo4ABC+WiAWGM5NtBWmPCFaWoO9H3xoIqGMeaqLiecznDz4YrgQypFWDrbRPVEMkKkcVcQpFpPEOhWhCGsR1MAkr4VjyMYVQxIBBPupgZBM3ORplXlcwqA8tNAHxCqu7t42JCqP129WaQwLmzbxZOSPxGjflSSJAOC8UueEemaVK9DQQXiIkTXQbCAPR1S8XEpKT+XwyS4P0ZFbqfbeR7QxKNuA1x1oeXchmRqqa5oR5cxjP98gMjFcoMbOXoKbbBCqeIBRQ3M00OGb65fSpicSN47XvnoIZsGepekuejOPAvZemw8JsIlBCFurz7hLk4Y/zoEjFlClq20GgE/8LSDZPev3FbAR3zetL1KCqo19pMeMx/CpepAhQxhgPbutlCvAonjHi48E27P+cb8tfa9e6WeM+SJzsP0VTGQAPIXfVWutyqcubbmcmY8jLJ5Q7niOfWAONwuR2mKTFtG4uO4/Yn0z8LeyAv/850UOrBX23hw17xsj87qboxi8/KEBNyWg4zb9eZdJA1K7hlNiNRbLSUhMkAYGMawRSxK3hDdbGz3RdxxDjThk/D1P/ykzXcyib+ydBIqIxXWgKv84HE3Mzd6Ahx4Rqq0ZZ4i1+wiDYnfsK4m2Ak4FCQb8wDB2XQT895VXMK4Gvkk4WGOEZQjl7tTczJrTlFt+3fV+JDM18voBEvRUAHA1SJxY6aFz/2kpoEYTJ/Pnxt+3LnuTchNjASqdfFvfUIWr2uFN0S4q906ZCnZ0OHgQGdPiL4BZiz/wVtz+o6J9YwqKQNfCrdBTiT/USYfppZ7COyLekZs//6SHf91FKTvmz+Kdv9cI0lsoVkZs5CKuNfANrD8NuYnxZk91VNvIAkYjhbpo1b14StnRps5fdKHRjCLHT85TQKg/DpCSX0nouQoyjYItvdhm5JsfnZQzJ9vZAyRu5cAttkqNxNaEAVBs4Z0pcO9FOEzn8qK9/gnttyF4bx/s2QjUM4F1sVcjJuYqhZ1z7je/LlZNE0s8RhXxI2WkyZT6gN4vfUwl9s+m3H9fwl7qICdsyrfLMkap2L4zahzZ7ft5l5w3s1TBN3fz4LD5J/Ua2JXOyXM40NaE5f5slEqzGw3mKSKUD07gD9rTL5NLD/nWbIgTW1O98+5sRZLW08JH0oxSTvy4l711ZcMiHox/BrzYTByGyiS8AvLnZ6JTUQN/h0mPMBU9dgPPg8jeYvuR7vr4RjPbI4fitlZwBY4Ar6pYXOrrz5wyh2IfwOOwCoGw==';
async function dreamUnlock(flag) {
	const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
	const enc = new TextEncoder();
	const base = await crypto.subtle.importKey('raw', enc.encode(flag), 'PBKDF2', false, ['deriveKey']);
	const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(DREAM_SALT), iterations: 150000 }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
	const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(DREAM_IV) }, key, b64(DREAM_CT));
	return new TextDecoder().decode(pt); // flag 错 → 解密抛错
}
async function gameMount(w) {
	const root = w.el.querySelector('.cat');
	const cv = root.querySelector('.cat-cv'), msg = root.querySelector('.cat-msg');
	// 关卡：# 地板 · . 空洞 · SS 起点小窝 · GG 终点小窝（猫躺着出发、躺进另一个窝才算到家；滚出地板会掉下去重来）
	const LAYOUT = ['SS####.', '#.##.##', '##...##', '###...#', '#######', '.####GG'];
	const ROWS = LAYOUT.length, COLS = LAYOUT[0].length;
	let START, GOAL;
	for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
		const ch = LAYOUT[r][c], o = LAYOUT[r][c + 1] === ch ? 'H' : 'V';
		if (ch === 'S' && !START) START = { r, c, o }; if (ch === 'G' && !GOAL) GOAL = { r, c, o };
	}
	const inBed = (B, r, c) => (r === B.r && c === B.c) || (B.o === 'H' ? r === B.r && c === B.c + 1 : r === B.r + 1 && c === B.c);
	const floor = (r, c) => r >= 0 && r < ROWS && c >= 0 && c < COLS && LAYOUT[r][c] !== '.';
	const occ = s => s.o === 'S' ? [[s.r, s.c]] : s.o === 'H' ? [[s.r, s.c], [s.r, s.c + 1]] : [[s.r, s.c], [s.r + 1, s.c]];
	const valid = s => occ(s).every(([r, c]) => floor(r, c));
	function moves(s) {
		const { o, r, c } = s;
		if (o === 'S') return { L: { r, c: c - 2, o: 'H' }, R: { r, c: c + 1, o: 'H' }, U: { r: r - 2, c, o: 'V' }, D: { r: r + 1, c, o: 'V' } };
		if (o === 'H') return { L: { r, c: c - 1, o: 'S' }, R: { r, c: c + 2, o: 'S' }, U: { r: r - 1, c, o: 'H' }, D: { r: r + 1, c, o: 'H' } };
		return { L: { r, c: c - 1, o: 'V' }, R: { r, c: c + 1, o: 'V' }, U: { r: r - 1, c, o: 'S' }, D: { r: r + 2, c, o: 'S' } };
	}
	function earnedKey() { const raw = atob('Ah4EBhYsODw+AVUGEQ0IOxYXUlkJDw=='), k = 'dream'; let o = ''; for (let i = 0; i < raw.length; i++) o += String.fromCharCode(raw.charCodeAt(i) ^ k.charCodeAt(i % k.length)); return o; }

	let THREE, RBX;
	try { THREE = await import('/vendor/three.module.js'); ({ RoundedBoxGeometry: RBX } = await import('/vendor/RoundedBoxGeometry.js')); }
	catch (e) { msg.innerHTML = '<div class="cat-win">3D engine failed to load.</div>'; return; }
	if (!w.el.isConnected) return;

	const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
	renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
	camera.position.set(0, 8.6, 10.2); camera.lookAt(0, -0.5, 0.25);
	scene.add(new THREE.HemisphereLight(0xfff8ee, 0xeadfcd, 1.2));
	const sun = new THREE.DirectionalLight(0xffffff, 1.1); sun.position.set(-3, 8, 6); scene.add(sun);

	// ── 猫咪形象：圆角长条猫（一个 1×1×2 方块）· 两颊炸毛 · 尖耳粉内耳 · 尾巴圈住小爪 · 表情只有 > < ──
	function makeCatKit(THREE, RBX) {
		const ramp = new THREE.DataTexture(new Uint8Array([168, 168, 168, 255, 214, 214, 214, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
		ramp.magFilter = ramp.minFilter = THREE.NearestFilter; ramp.needsUpdate = true;
		const toon = (color, extra) => new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...(extra || {}) });
		const INK = 0x6e4a3a;
		const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
		// 细粒度毛发：每个像素 = 一根毛的高度（Nearest 采样，不糊）
		const strand = (() => { const N = 64, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N);
			for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
			g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; t.repeat.set(1.3, 2.6); return t; })();
		// 软体：在「猫空间」里按重力压扁、底部鼓起、上半身微微弯（倒立/躺下都按真实重力方向算）
		function soften(mat, U) {
			mat.onBeforeCompile = sh => {
				Object.assign(sh.uniforms, U);
				sh.vertexShader = 'uniform mat4 uW2C; uniform mat4 uC2W; uniform vec3 uDown; uniform vec3 uSway; uniform float uExt; uniform float uSquash; uniform float uWiden;' + String.fromCharCode(10) +
					sh.vertexShader.replace('#include <project_vertex>', `
					vec4 wp = modelMatrix * vec4( transformed, 1.0 );
					vec3 cp = ( uW2C * wp ).xyz;
					float hgt = -dot( cp, uDown );
					float h01 = clamp( ( hgt + uExt ) / ( 2.0 * uExt ), 0.0, 1.15 );
					vec3 perp = cp + uDown * hgt;
					cp += uDown * ( uSquash * ( hgt + uExt ) );
					cp += perp * ( uWiden * ( 1.0 - min( h01, 1.0 ) ) );
					cp += uSway * ( h01 * h01 );
					wp = uC2W * vec4( cp, 1.0 );
					vec4 mvPosition = viewMatrix * wp;
					gl_Position = projectionMatrix * mvPosition;`);
			};
			mat.customProgramCacheKey = () => 'softcat';
		}
		return { ramp, toon, inkMat, build };

		// 暹罗猫脸：深色面罩 + 圆圆的蓝绿大眼睛 + 粉鼻头 + 几根胡须；happy=true 时眼睛换成 > <
		function faceTex(P, mode) { const happy = mode === 'happy', sleep = mode === 'sleep';
			const S = 512, cc = document.createElement('canvas'); cc.width = cc.height = S; const g = cc.getContext('2d');
			g.scale(2, 2); g.clearRect(0, 0, 256, 256);
			g.save(); g.translate(128, 128); g.scale(1.35, 1);
			const m = g.createRadialGradient(0, 0, 10, 0, 0, 92); m.addColorStop(0, P.mask); m.addColorStop(0.55, P.maskMid); m.addColorStop(1, 'rgba(0,0,0,0)');
			g.fillStyle = m; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fill(); g.restore();
			g.lineCap = 'round'; g.lineJoin = 'round';
			for (const sx of [-1, 1]) {
				const ex = 128 + sx * 52, ey = 116;
				if (sleep) { // 睡着：弯弯的闭眼
					g.strokeStyle = P.eye; g.lineWidth = 8;
					g.beginPath(); g.arc(ex, ey - 10, 22, 0.18 * Math.PI, 0.82 * Math.PI); g.stroke();
				} else if (happy) {
					g.strokeStyle = P.eye; g.lineWidth = 9;
					g.lineWidth = 11; g.beginPath(); g.moveTo(ex - sx * 16, ey - 17); g.lineTo(ex + sx * 12, ey); g.lineTo(ex - sx * 16, ey + 17); g.stroke();
				} else {
					g.fillStyle = P.eye; g.beginPath(); g.arc(ex, ey, 38, 0, Math.PI * 2); g.fill();
					const ir = g.createRadialGradient(ex - 6, ey - 8, 5, ex, ey, 33); ir.addColorStop(0, P.irisHi); ir.addColorStop(1, P.iris);
					g.fillStyle = ir; g.beginPath(); g.arc(ex, ey, 33, 0, Math.PI * 2); g.fill();
					g.fillStyle = P.eye; g.beginPath(); g.arc(ex + 3, ey + 3, 13, 0, Math.PI * 2); g.fill();
					g.fillStyle = '#ffffff'; g.beginPath(); g.arc(ex - 11, ey - 12, 9, 0, Math.PI * 2); g.fill();
					g.beginPath(); g.arc(ex + 13, ey + 13, 3.6, 0, Math.PI * 2); g.fill();
				}
				// 胡须
				g.strokeStyle = P.whisker; g.lineWidth = 2.2;
				for (const [dy, tilt] of [[-6, -7], [2, 0], [10, 7]]) { g.beginPath(); g.moveTo(128 + sx * 84, 156 + dy); g.lineTo(128 + sx * 116, 156 + dy + tilt); g.stroke(); }
			}
			g.fillStyle = P.nose; g.beginPath(); g.moveTo(120, 143); g.quadraticCurveTo(128, 140, 136, 143); g.quadraticCurveTo(129, 154, 128, 154); g.quadraticCurveTo(127, 154, 120, 143); g.fill();
			g.strokeStyle = P.eye; g.lineWidth = 2.4;
			g.beginPath(); g.moveTo(128, 154); g.lineTo(128, 159); g.stroke();
			g.beginPath(); g.arc(123, 159, 5, 0.15, Math.PI - 0.6); g.stroke(); g.beginPath(); g.arc(133, 159, 5, 0.6, Math.PI - 0.15); g.stroke();
			const t = new THREE.CanvasTexture(cc); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
		}

		function build(P) {
			const W = 0.9, H = 1.84, FACE_Y = 0.36, FUR = 0.05, LAYERS = 10;
			const inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
			const geo = new RBX(W, H, W, 12, 0.36);
			const pos = geo.attributes.position, nor = geo.attributes.normal, n = pos.count;
			const col = new Float32Array(n * 3), uv = new Float32Array(n * 2), ink = new Float32Array(n * 3), furCol = new Float32Array(n * 4), base = new Float32Array(n * 3);
			const cB = new THREE.Color(P.base), cL = new THREE.Color(P.belly), tmp = new THREE.Color();
			const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
			for (let i = 0; i < n; i++) {
				const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
				// 毛茸茸：绝对值 gyroid → 一簇簇圆鼓鼓的毛团轮廓（脸和脚底保持平整）
				const k = 10;
				let g = Math.abs(Math.sin(k * x + 1) * Math.cos(k * y) + Math.sin(k * y + 2) * Math.cos(k * z) + Math.sin(k * z) * Math.cos(k * x + 3)) / 1.5;
				const faceZone = sm(0.15, 0.6, nz) * (1 - sm(0.3, 0.55, Math.abs(y - FACE_Y + 0.05)));
				const amp = 0.028 * (1 - faceZone) * (1 - sm(-0.55, -0.85, ny));
				const d = amp * g;
				pos.setXYZ(i, x + nx * d, y + ny * d, z + nz * d);
				base[i * 3] = x + nx * d; base[i * 3 + 1] = y + ny * d; base[i * 3 + 2] = z + nz * d;
				furCol[i * 4 + 3] = (1 - sm(0.05, 0.35, faceZone)) * (1 - sm(-0.5, -0.8, ny));
				ink[i * 3] = x + nx * (d + 0.03); ink[i * 3 + 1] = y + ny * (d + 0.03); ink[i * 3 + 2] = z + nz * (d + 0.03);
				// 奶油色肚皮 + 嘴巴周围
				const belly = sm(0.3, 0.8, nz) * sm(-0.3, -0.6, y) * (1 - sm(0.22, 0.4, Math.abs(x)));
				const muzzle = sm(0.4, 0.9, nz) * (1 - sm(0.12, 0.24, Math.hypot(x * 0.8, y - (FACE_Y - 0.12))));
				tmp.copy(cB).lerp(cL, Math.max(belly, muzzle * 0.6));
				// 暹罗重点色：小脚和屁股那一圈是深一点的奶茶棕
				if (P.point) tmp.lerp(new THREE.Color(P.point), 0.75 * sm(-0.55, -0.9, y));
				// 头顶三道虎斑
				if (P.stripe && y > H / 2 - 0.42 && ny > -0.1 && nz > -0.4) {
					const bx = Math.abs(x); const st = (1 - sm(0.025, 0.05, bx)) + (1 - sm(0.025, 0.05, Math.abs(bx - 0.17)));
					tmp.lerp(new THREE.Color(P.stripe), Math.min(1, st) * sm(H / 2 - 0.42, H / 2 - 0.2, y));
				}
				col[i * 3] = furCol[i * 4] = tmp.r; col[i * 3 + 1] = furCol[i * 4 + 1] = tmp.g; col[i * 3 + 2] = furCol[i * 4 + 2] = tmp.b;
				const onFace = nz > 0.2;
				uv[i * 2] = onFace ? x / W + 0.5 : -1; uv[i * 2 + 1] = onFace ? (y - FACE_Y) / W + 0.5 : -1;
			}
			geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
			const inkGeo = geo.clone(); inkGeo.setAttribute('position', new THREE.BufferAttribute(ink, 3));
			const faceGeo = geo.clone(); faceGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

			const cat = new THREE.Group();
			cat.add(new THREE.Mesh(geo, toon(0xffffff, { vertexColors: true })));
			cat.add(new THREE.Mesh(inkGeo, inkMat));
			const faces = { open: faceTex(P, 'open'), happy: faceTex(P, 'happy'), sleep: faceTex(P, 'sleep') }, ft = faces.open;
			const face = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: ft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
			face.renderOrder = 2; cat.add(face);
			cat.userData.setFace = mode => { face.material.map = faces[mode] || ft; };
			// 绒毛壳：颜色跟身体一模一样，正面看不出，轮廓边缘一根根细毛；脸部 alpha=0 不长毛
			for (let L = 1; L <= LAYERS; L++) {
				const t = L / LAYERS, fp = new Float32Array(n * 3);
				for (let i = 0; i < n; i++) { const o = t * FUR; fp[i * 3] = base[i * 3] + nor.getX(i) * o; fp[i * 3 + 1] = base[i * 3 + 1] + nor.getY(i) * o; fp[i * 3 + 2] = base[i * 3 + 2] + nor.getZ(i) * o; }
				const sg = new THREE.BufferGeometry(); sg.setIndex(geo.index); sg.setAttribute('position', new THREE.BufferAttribute(fp, 3)); sg.setAttribute('normal', nor); sg.setAttribute('uv', geo.attributes.uv);
				sg.setAttribute('color', new THREE.BufferAttribute(furCol, 4));
				const shade = 0.97 + 0.05 * t;
				const sm2 = toon(new THREE.Color(shade, shade, shade), { vertexColors: true, alphaMap: strand, alphaTest: 0.12 + 0.82 * t });
				cat.add(new THREE.Mesh(sg, sm2));
			}

			// 耳朵：扁三角 + 粉色内耳
			const earG = new THREE.ConeGeometry(0.2, 0.34, 4, 1); earG.rotateY(Math.PI / 4); earG.scale(1, 1, 0.55);
			const innerG = new THREE.ConeGeometry(0.11, 0.2, 4, 1); innerG.rotateY(Math.PI / 4); innerG.scale(1, 1, 0.3);
			for (const sx of [-1, 1]) {
				const ear = new THREE.Group(); ear.position.set(sx * 0.27, H / 2 + 0.06, 0.02); ear.rotation.z = sx * -0.3;
				ear.add(new THREE.Mesh(earG, toon(P.point || P.base)));
				const eo = new THREE.Mesh(earG, inkMat); eo.scale.set(1.2, 1.12, 1.35); eo.position.y = 0.005; ear.add(eo);
				const inn = new THREE.Mesh(innerG, toon(P.inner)); inn.position.set(0, -0.03, 0.07); ear.add(inn);
				cat.add(ear);
			}
			// 毛茸茸的炸毛小簇：两颊 + 头顶
			const tuftG = new THREE.ConeGeometry(0.11, 0.26, 6, 1); tuftG.translate(0, 0.1, 0);
			const tuft = (x, y, z, rz, rx, s) => {
				const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx || 0, 0, rz); g.scale.setScalar(s || 1);
				g.add(new THREE.Mesh(tuftG, toon(P.base))); const o = new THREE.Mesh(tuftG, inkMat); o.scale.set(1.45, 1.12, 1.45); o.position.y = -0.012; g.add(o); cat.add(g);
			};
			// 尾巴：绕到身前圈住小爪子
			const curve = new THREE.CatmullRomCurve3([
				new THREE.Vector3(-0.12, -0.72, -0.47), new THREE.Vector3(0.24, -0.8, -0.44), new THREE.Vector3(0.43, -0.82, -0.12),
				new THREE.Vector3(0.42, -0.83, 0.24), new THREE.Vector3(0.22, -0.84, 0.5)]);
			const tailG = new THREE.TubeGeometry(curve, 32, 0.085, 10, false);
			cat.add(new THREE.Mesh(tailG, toon(P.point || P.base)));
			cat.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.112, 10, false), inkMat));
			const tip = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), toon(P.point || P.belly)); tip.position.copy(curve.getPoint(1)); cat.add(tip);
			const tipO = new THREE.Mesh(new THREE.SphereGeometry(0.122, 12, 10), inkMat); tipO.position.copy(tip.position); cat.add(tipO);
			// 两只小前爪
			const pawG = new THREE.SphereGeometry(0.1, 14, 10); pawG.scale(1.25, 0.8, 1.2);
			for (const sx of [-1, 1]) {
				const p = new THREE.Mesh(pawG, toon(P.paw || P.belly)); p.position.set(sx * 0.17, -0.86, 0.42); cat.add(p);
				const po = new THREE.Mesh(pawG, inkMat); po.scale.setScalar(1.28); p.add(po);
			}
			const U = { uW2C: { value: new THREE.Matrix4() }, uC2W: { value: new THREE.Matrix4() }, uDown: { value: new THREE.Vector3(0, -1, 0) }, uSway: { value: new THREE.Vector3() }, uExt: { value: 0.92 }, uSquash: { value: 0.03 }, uWiden: { value: 0.07 } };
			const seen = new Set(); cat.traverse(o => { if (o.material && !seen.has(o.material)) { seen.add(o.material); soften(o.material, U); } });
			const wd = new THREE.Vector3(), wx = new THREE.Vector3();
			cat.userData.soft = (tt, amt = 1) => {
				cat.updateWorldMatrix(true, false);
				U.uC2W.value.copy(cat.matrixWorld); U.uW2C.value.copy(cat.matrixWorld).invert();
				wd.set(0, -1, 0).transformDirection(U.uW2C.value); U.uDown.value.copy(wd);
				const up = Math.abs(wd.y); // 1 = 竖着（站立或倒立），0 = 躺着
				U.uExt.value = 0.45 + 0.47 * up;
				U.uSquash.value = (0.025 + 0.02 * up) * amt; U.uWiden.value = (0.05 + 0.08 * up) * amt;
				wx.set(1, 0, 0).transformDirection(U.uW2C.value); wx.addScaledVector(wd, -wx.dot(wd));
				if (wx.lengthSq() < 0.1) { wx.set(0, 0, 1).transformDirection(U.uW2C.value); wx.addScaledVector(wd, -wx.dot(wd)); }
				wx.normalize().multiplyScalar((up * (0.12 + 0.05 * Math.sin(tt * 1.5)) + 0.015 * Math.sin(tt * 1.5)) * amt);
				U.uSway.value.copy(wx);
			};
			return cat;
		}
	}
	const kit = makeCatKit(THREE, RBX), toon = kit.toon;
	// 暹罗奶茶猫：奶油身体 + 深棕重点色（耳朵/脸罩/小脚/尾巴）+ 蓝绿圆眼
	const CAT = { base: 0xf1dfc6, belly: 0xfbf3e6, point: 0x8a644c, paw: 0x9c7458, inner: 0xf3b2ae, eye: '#3b2a22', iris: '#6fbfba', irisHi: '#b9ece6', nose: '#ee9aa2', whisker: 'rgba(80,58,46,0.7)', mask: 'rgba(122,88,66,0.92)', maskMid: 'rgba(150,112,86,0.55)' };

	// ── 漂浮小草岛：每格 = 泥土底 + 青草层 + 奶油软垫（棋盘两色）；空洞就是真的空 ──
	const X0 = -(COLS - 1) / 2, Z0 = -(ROWS - 1) / 2, cx = c => c + X0, cz = r => r + Z0;
	const dirtGeo = new RBX(1.0, 0.42, 1.0, 3, 0.12), grassGeo = new RBX(1.0, 0.16, 1.0, 3, 0.07), padGeo = new RBX(0.84, 0.12, 0.84, 3, 0.06);
	const dirtMat = toon(0xe9cda6), grassMat = toon(0xa9d08b), padA = toon(0xfffbf2), padB = toon(0xfbeedb);
	function islet(x, z, y) {
		const d = new THREE.Mesh(dirtGeo, dirtMat); d.position.set(x, y - 0.36, z); scene.add(d);
		const g = new THREE.Mesh(grassGeo, grassMat); g.position.set(x, y - 0.12, z); scene.add(g);
	}
	for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
		if (!floor(r, c)) continue;
		islet(cx(c), cz(r), 0);
		if (inBed(START, r, c) || inBed(GOAL, r, c)) continue;
		const m = new THREE.Mesh(padGeo, (r + c) % 2 ? padB : padA); m.position.set(cx(c), -0.06, cz(r)); scene.add(m);
	}
	// 两个长条小猫窝：起点蓝色、终点粉色（奶油软垫 + 一圈圆鼓鼓的边）
	// 猫窝：胖嘟嘟的跑道形软边（带小圆点）+ 底座 + 奶油软垫，统一描边
	const bedInk = new THREE.MeshBasicMaterial({ color: 0x6e4a3a, side: THREE.BackSide });
	function dotTex(bg, dot) {
		const c = document.createElement('canvas'); c.width = 64; c.height = 32; const g = c.getContext('2d');
		g.fillStyle = bg; g.fillRect(0, 0, 64, 32); g.fillStyle = dot;
		for (const [x, y] of [[16, 9], [48, 24]]) { g.beginPath(); g.arc(x, y, 4.2, 0, Math.PI * 2); g.fill(); }
		const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(16, 2); return t;
	}
	function bed(B, rimCol, baseCol) {
		const g = new THREE.Group(), H = B.o === 'H';
		g.position.set(cx(B.c) + (H ? 0.5 : 0), 0, cz(B.r) + (H ? 0 : 0.5)); if (!H) g.rotation.y = Math.PI / 2;
		const baseG = new RBX(2.0, 0.2, 1.02, 4, 0.1);
		const base = new THREE.Mesh(baseG, toon(baseCol)); base.position.y = -0.05; g.add(base);
		const bo = new THREE.Mesh(baseG, bedInk); bo.scale.set(1.02, 1.12, 1.04); bo.position.y = -0.05; g.add(bo);
		const cu = new THREE.Mesh(new RBX(1.7, 0.12, 0.72, 4, 0.06), toon(0xfff6ea)); cu.position.y = 0.06; g.add(cu);
		// 跑道形（两头半圆）
		const L = 0.5, R = 0.45, pts = [];
		for (let i = 0; i < 64; i++) {
			const u = i / 64 * 4; let x, z;
			if (u < 1) { x = -L + 2 * L * u; z = R; } else if (u < 2) { const a = (u - 1) * Math.PI; x = L + Math.sin(a) * R; z = Math.cos(a) * R; }
			else if (u < 3) { x = L - 2 * L * (u - 2); z = -R; } else { const a = (u - 3) * Math.PI; x = -L - Math.sin(a) * R; z = -Math.cos(a) * R; }
			pts.push(new THREE.Vector3(x, 0.14, z));
		}
		const path = new THREE.CatmullRomCurve3(pts, true, 'centripetal');
		const rimMat = new THREE.MeshToonMaterial({ color: 0xffffff, map: dotTex(rimCol, 'rgba(255,255,255,0.85)'), gradientMap: kit.ramp });
		g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 128, 0.15, 14, true), rimMat));
		g.add(new THREE.Mesh(new THREE.TubeGeometry(path, 128, 0.175, 14, true), bedInk));
		scene.add(g); return g;
	}
	bed(START, '#a9cbef', 0x8fb3dc); bed(GOAL, '#f5a9b0', 0xe68f99);
	// 绿植 + 小花：放在旁边两座更低的小浮岛上（一看就不是路）
	const leafGeo = new THREE.SphereGeometry(0.17, 8, 6), leafMats = [toon(0x8fc46f), toon(0x7db85e), toon(0xa9d68c)];
	function bush(bx, bz, by, n) {
		for (let i = 0; i < n; i++) {
			const lf = new THREE.Mesh(leafGeo, leafMats[i % 3]); const a = i / n * 6.28;
			lf.position.set(bx + Math.cos(a) * 0.16, by + 0.08 + (i % 2) * 0.1, bz + Math.sin(a) * 0.16);
			lf.scale.set(1.1, 0.8, 1.1); scene.add(lf);
		}
	}
	function flower(fx, fz, fy, colr) {
		const pm = toon(colr); for (let a = 0; a < 5; a++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), pm); p.position.set(fx + Math.cos(a / 5 * 6.28) * 0.08, fy, fz + Math.sin(a / 5 * 6.28) * 0.08); scene.add(p); }
		const core = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), toon(0xf6d879)); core.position.set(fx, fy + 0.02, fz); scene.add(core);
	}
	for (const [ix, iz, k] of [[cx(COLS - 1) + 1.25, cz(0) + 0.3, 0], [cx(0) - 1.6, cz(ROWS - 1) - 0.9, 1]]) {
		islet(ix, iz, -0.55); bush(ix + (k ? 0.12 : -0.12), iz - 0.1, -0.55, 5); flower(ix + (k ? -0.22 : 0.24), iz + 0.22, -0.48, k ? 0xf4c7df : 0xc9d8f7);
	}
	// 脚下软云
	const cloudMat = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: kit.ramp, transparent: true, opacity: 0.9 });
	const clouds = [];
	for (const [x, y, z, s] of [[-3.6, -1.3, 1.6, 1], [3.4, -1.6, -0.6, 0.8], [0.6, -2.1, 3.0, 0.9]]) {
		const cl = new THREE.Group(); cl.position.set(x, y, z); cl.scale.setScalar(s);
		for (const [dx, dy, r] of [[0, 0, 0.42], [0.45, -0.08, 0.32], [-0.45, -0.1, 0.3], [0.2, 0.18, 0.3]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), cloudMat); b.position.set(dx, dy, 0); b.scale.z = 0.7; cl.add(b); }
		scene.add(cl); clouds.push(cl);
	}
	const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.5, 28), new THREE.MeshBasicMaterial({ color: 0x8a6a50, transparent: true, opacity: 0.16, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.005; scene.add(shadow);

	const block = new THREE.Group(), body = kit.build(CAT); block.add(body); scene.add(block);
	// 睡觉特效：头顶「zzZ」小气泡 + 鼻涕泡一鼓一缩
	const zzz = (() => {
		const c = document.createElement('canvas'); c.width = 256; c.height = 176; const g = c.getContext('2d');
		g.fillStyle = '#fffdf8'; g.strokeStyle = '#6e4a3a'; g.lineWidth = 6;
		g.beginPath(); g.roundRect(40, 8, 206, 112, 52); g.fill(); g.stroke();
		for (const [x, y, r] of [[52, 132, 15], [26, 160, 9]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke(); }
		g.fillStyle = '#6e4a3a'; g.textBaseline = 'middle';
		g.font = 'bold 40px Ubuntu, sans-serif'; g.fillText('z', 82, 76); g.font = 'bold 52px Ubuntu, sans-serif'; g.fillText('z', 118, 68); g.font = 'bold 66px Ubuntu, sans-serif'; g.fillText('Z', 160, 60);
		const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
		const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false })); sp.renderOrder = 1000; sp.scale.set(1.0, 0.69, 1); scene.add(sp); return sp;
	})();
	const snot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xcdeeff, transparent: true, opacity: 0.75 }));
	const shine = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); shine.position.set(-0.035, 0.04, 0.07); snot.add(shine);
	snot.position.set(0.09, 0.24, 0.5); body.add(snot);
	const headW = new THREE.Vector3();
	// 三种姿势：坐着(S) · 侧躺头朝右(H) · 仰躺肚皮朝天头朝镜头(V)
	const POSE = {
		S: new THREE.Quaternion(),
		H: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)),
		V: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0))),
	};

	let st, won = false, animating = false, falling = false, sleeping = true;
	const center = s => { const e = ext(s); return new THREE.Vector3(e.x, s.o === 'S' ? 0.93 : 0.46, e.z); };
	function setTransform(s, q) { block.position.copy(center(s)); if (q) block.quaternion.copy(q); body.scale.set(1, 1, 1); }
	const snapM = new THREE.Matrix4();
	function snapQ(q) { snapM.makeRotationFromQuaternion(q); const e = snapM.elements; for (let i = 0; i < 16; i++) e[i] = Math.round(e[i]); return q.setFromRotationMatrix(snapM); }
	function ext(s) { if (s.o === 'S') return { x: cx(s.c), z: cz(s.r), hx: 0.46, hz: 0.46 }; if (s.o === 'H') return { x: cx(s.c) + 0.5, z: cz(s.r), hx: 0.96, hz: 0.46 }; return { x: cx(s.c), z: cz(s.r) + 0.5, hx: 0.46, hz: 0.96 }; }
	// 翻滚：真·刚体翻滚——绕着着地的那条棱转 90°，姿态如实累积（会四脚朝天、会倒立）；落地 Q 弹一下
	let squashT = -1;
	function roll(d, ns, cb) {
		animating = true; body.scale.set(1, 1, 1);
		const e = ext(st), P0 = new THREE.Vector3(e.x, 0, e.z), axis = new THREE.Vector3(); let ang;
		if (d === 'R') { P0.x += e.hx; axis.set(0, 0, 1); ang = -Math.PI / 2; }
		else if (d === 'L') { P0.x -= e.hx; axis.set(0, 0, 1); ang = Math.PI / 2; }
		else if (d === 'D') { P0.z += e.hz; axis.set(1, 0, 0); ang = Math.PI / 2; }
		else { P0.z -= e.hz; axis.set(1, 0, 0); ang = -Math.PI / 2; }
		const rel = center(st).sub(P0), q0 = block.quaternion.clone(), rq = new THREE.Quaternion();
		const q1 = snapQ(new THREE.Quaternion().setFromAxisAngle(axis, ang).multiply(q0));
		const t0 = performance.now(), dur = 230;
		(function frame(now) {
			if (!w.el.isConnected) return;
			const t = Math.min(1, (now - t0) / dur), ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
			rq.setFromAxisAngle(axis, ang * ease);
			block.position.copy(rel).applyQuaternion(rq).add(P0);
			block.quaternion.copy(rq).multiply(q0);
			if (t < 1) requestAnimationFrame(frame);
			else { st = ns; setTransform(st, q1); animating = false; if (valid(ns)) squashT = performance.now(); cb && cb(); }
		})(t0);
	}
	function fall() {
		falling = true; sleeping = false; body.userData.setFace('happy'); const t0 = performance.now(), y0 = block.position.y, dur = 650;
		(function f(now) {
			if (!w.el.isConnected) return;
			const t = Math.min(1, (now - t0) / dur);
			block.position.y = y0 - 14 * t * t; block.rotateZ(0.12); block.rotateX(0.07);
			if (t < 1) requestAnimationFrame(f); else { falling = false; reset(); spawnT = performance.now(); }
		})(t0);
	}
	// 赢了：在窝里翻个身、舒舒服服躺好（脸朝镜头）+ 冒小爱心
	const heartTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.font = '52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f48a9a'; g.fillText('♥', 32, 36); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
	const hearts = [];
	function puffHearts() { for (let i = 0; i < 6; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false })); sp.scale.setScalar(0.32 + Math.random() * 0.15); sp.position.set(block.position.x + (Math.random() - 0.5) * 0.9, 1.6 + Math.random() * 0.4, block.position.z + 0.2); sp.userData = { t0: performance.now() + i * 140, vx: (Math.random() - 0.5) * 0.3 }; scene.add(sp); hearts.push(sp); } }
	let spawnT = -1;
	function win() {
		won = true; puffHearts(); body.userData.setFace('happy');
		setTimeout(() => { if (won) { sleeping = true; body.userData.setFace('sleep'); } }, 1800); // 开心完就在新窝里睡着
		const q0 = block.quaternion.clone(), q1 = POSE[GOAL.o], t0 = performance.now();
		(function settle(now) { const k = Math.min(1, (now - t0) / 600), e = 1 - Math.pow(1 - k, 3); block.quaternion.slerpQuaternions(q0, q1, e); if (k < 1 && won) requestAnimationFrame(settle); })(t0);
		msg.innerHTML = '<div class="cat-win"><b>✦ Home sweet home.</b></div>';
		root.classList.add('is-won');
		dreamUnlock(earnedKey()).then(html => {
			if (!won) return;
			msg.innerHTML = '<div class="cat-win cat-letter"><b>✦ Home sweet home.</b><div class="cat-letter-body"></div></div>';
			msg.querySelector('.cat-letter-body').innerHTML = html;
			msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
		}).catch(() => {});
	}
	function tryMove(d) {
		if (won || animating || falling) return;
		if (sleeping) { sleeping = false; body.userData.setFace('open'); } // 一动就醒
		const ns = moves(st)[d];
		roll(d, ns, () => {
			if (!valid(ns)) { fall(); return; }
			if (ns.o === GOAL.o && ns.r === GOAL.r && ns.c === GOAL.c) win();
		});
	}
	function reset() { root.classList.remove('is-won'); won = false; animating = false; falling = false; msg.innerHTML = ''; st = { ...START }; setTransform(st, POSE[START.o]); sleeping = true; body.userData.setFace('sleep'); hearts.splice(0).forEach(h => scene.remove(h)); }
	w.el.__cat = { move: d => tryMove(d), get state() { return st; }, get won() { return won; } };

	function resize() { const s = Math.max(1, cv.clientWidth); if (cv.width !== s * renderer.getPixelRatio()) renderer.setSize(s, s, false); }
	const ro = new ResizeObserver(resize); ro.observe(cv);
	const clock = new THREE.Clock();
	let raf;
	// 自动运镜：在窝里睡觉时（起点 / 到家后）拉近看猫，一开始滚动就平滑拉远看全图
	const OVER = { p: camera.position.clone(), l: new THREE.Vector3(0, -0.5, 0.25) };
	const closeUp = B => { const c = new THREE.Vector3(cx(B.c) + (B.o === 'H' ? 0.5 : 0), 0, cz(B.r) + (B.o === 'H' ? 0 : 0.5)); return { p: c.clone().add(new THREE.Vector3(0.6, 3.0, 3.6)), l: c.clone().add(new THREE.Vector3(0.3, 0.45, 0)) }; };
	const CLOSE_S = closeUp(START), CLOSE_G = closeUp(GOAL);
	const camP = CLOSE_S.p.clone(), camL = CLOSE_S.l.clone(); let lastT = 0;
	(function loop() {
		if (!w.el.isConnected) { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); return; }
		resize();
		const tt = clock.getElapsedTime(), now = performance.now(), dt = Math.min(0.1, tt - lastT); lastT = tt;
		const goal = won ? CLOSE_G : (sleeping && !falling ? CLOSE_S : OVER), ck = 1 - Math.exp(-dt * 2.6);
		camP.lerp(goal.p, ck); camL.lerp(goal.l, ck); camera.position.copy(camP); camera.lookAt(camL);
		if (st && !animating && !falling) {
			const br = Math.sin(tt * (sleeping ? 1.3 : 2.4)); // 待机：轻轻呼吸；睡着时慢慢地、深深地打呼噜
			let sy = 1 + 0.03 * br, sxz = 1 - 0.018 * br;
			if (sleeping) { sy = 1 + 0.015 * br; sxz = 1 + 0.045 * br; }
			if (squashT > 0) { const k = (now - squashT) / 320; if (k < 1) { const q = Math.sin(k * Math.PI) * (1 - k); sy -= 0.12 * q; sxz += 0.08 * q; } else squashT = -1; }
			if (spawnT > 0) { const k = (now - spawnT) / 380; if (k < 1) { const e = 1 - Math.pow(1 - k, 3); sy *= e; sxz *= e; } else spawnT = -1; }
			body.scale.set(sxz, sy, sxz);
		}
		body.userData.soft(tt, falling ? 0.4 : 1);
		zzz.visible = snot.visible = sleeping && !animating && !falling;
		if (zzz.visible) {
			headW.set(0, 0.95, 0); body.localToWorld(headW);
			const k = 0.5 + 0.5 * Math.sin(tt * 1.3);
			zzz.position.set(headW.x + 0.45, headW.y + 0.75 + 0.06 * Math.sin(tt * 1.6), headW.z);
			zzz.material.opacity = 0.75 + 0.25 * k; zzz.scale.set(0.95 + 0.08 * k, (0.95 + 0.08 * k) * 0.69, 1);
			snot.scale.setScalar(0.3 + 0.9 * k * k);
		} // 软软的：竖起来时被重力压得微微弯、底部鼓起
		for (let i = hearts.length - 1; i >= 0; i--) { const h = hearts[i], k = (now - h.userData.t0) / 1600; if (k < 0) { h.visible = false; continue; } h.visible = true; h.position.y += 0.012; h.position.x += h.userData.vx * 0.01; h.material.opacity = Math.max(0, 1 - k); if (k >= 1) { h.userData.t0 = now + Math.random() * 600; h.position.y = 1.5; h.position.x = block.position.x + (Math.random() - 0.5) * 0.9; } }
		clouds.forEach((c, i) => { c.position.x += Math.sin(tt * 0.3 + i) * 0.002; });
		const lifted = block.position.y - (st && st.o === 'S' ? 0.93 : 0.46);
		shadow.position.set(block.position.x, 0.005, block.position.z); shadow.visible = !falling;
		shadow.scale.set(st && st.o === 'H' ? 1.9 : 1, st && st.o === 'V' ? 1.9 : 1, 1); shadow.material.opacity = 0.16 * Math.max(0.3, 1 - Math.max(0, lifted));
		renderer.render(scene, camera); raf = requestAnimationFrame(loop);
	})();

	const keymap = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' };
	const onKey = e => {
		if (!w.el.isConnected) { document.removeEventListener('keydown', onKey); return; }
		if (!(e.key in keymap)) return;
		if (w.el.dataset.active !== '1' || w.el.classList.contains('min')) return;
		e.preventDefault(); tryMove(keymap[e.key]);
	};
	document.addEventListener('keydown', onKey);
	root.querySelector('.cat-pad').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) tryMove(b.dataset.d); });
	root.querySelector('.cat-new').onclick = reset;
	reset();
}
