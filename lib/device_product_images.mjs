/**
 * SSJ HoloMotion — Universal Device Product Image & Hardware Taxonomy Resolver
 * Maps any detected webcam, laptop camera, Android/iPhone mobile device,
 * mirrorless/DSLR capture card, or virtual/wireless camera rig to a verified
 * local studio product photograph + clean hardware metadata.
 */

export const DEVICE_PRODUCT_CATALOG = Object.freeze({
  laptop_webcam: Object.freeze({
    archetype: 'laptop_webcam',
    category: 'Integrated Laptop Camera',
    defaultBrand: 'Built-In Optical',
    image: '/assets/devices/device_laptop_camera.jpg',
    specHint: '720p–1080p · Zero-Setup Host Sensor',
  }),
  usb_webcam: Object.freeze({
    archetype: 'usb_webcam',
    category: 'USB Desktop Webcam',
    defaultBrand: 'External USB Camera',
    image: '/assets/devices/device_usb_webcam.jpg',
    specHint: '1080p–4K · 60 FPS Low-Latency UVC',
  }),
  android_phone: Object.freeze({
    archetype: 'android_phone',
    category: 'Android Smartphone',
    defaultBrand: 'Android Device',
    image: '/assets/devices/device_android_phone.jpg',
    specHint: 'Wide-Angle Sensor · USB ADB / Wi-Fi LAN',
  }),
  iphone: Object.freeze({
    archetype: 'iphone',
    category: 'iPhone / Continuity Camera',
    defaultBrand: 'Apple',
    image: '/assets/devices/device_iphone_mobile.jpg',
    specHint: 'Pro Triple-Lens · Continuity / Wi-Fi',
  }),
  dslr_cinema: Object.freeze({
    archetype: 'dslr_cinema',
    category: 'Mirrorless / Capture Camera',
    defaultBrand: 'Studio Optics',
    image: '/assets/devices/device_dslr_cinema.jpg',
    specHint: 'Clean HDMI / USB Capture · Prime Lens',
  }),
  virtual_rig: Object.freeze({
    archetype: 'virtual_rig',
    category: 'Wireless / Virtual Camera Rig',
    defaultBrand: 'Virtual Bridge',
    image: '/assets/devices/device_virtual_studio.jpg',
    specHint: 'Network / Virtual Video Feed · Multi-Device',
  }),
});

export const SUPPORTED_HARDWARE_SHOWCASE = Object.freeze([
  Object.freeze({
    id: 'showcase-laptop',
    name: 'Integrated Laptop Camera',
    brand: 'Windows / macOS Host',
    archetype: 'laptop_webcam',
    action: 'browser_cam',
    actionLabel: 'Use Browser Cam',
    ...DEVICE_PRODUCT_CATALOG.laptop_webcam,
  }),
  Object.freeze({
    id: 'showcase-usb-webcam',
    name: '4K USB Desktop Webcam',
    brand: 'Logitech · Razer · Elgato · Insta360',
    archetype: 'usb_webcam',
    action: 'rescan',
    actionLabel: 'Detect USB Cam',
    ...DEVICE_PRODUCT_CATALOG.usb_webcam,
  }),
  Object.freeze({
    id: 'showcase-android',
    name: 'Android Smartphone Camera',
    brand: 'Samsung · Pixel · OnePlus · Xiaomi',
    archetype: 'android_phone',
    action: 'pair_phone',
    actionLabel: 'Pair Nearby Phone',
    ...DEVICE_PRODUCT_CATALOG.android_phone,
  }),
  Object.freeze({
    id: 'showcase-iphone',
    name: 'iPhone Continuity & Mobile',
    brand: 'Apple iPhone · iPadOS',
    archetype: 'iphone',
    action: 'pair_phone',
    actionLabel: 'Pair iPhone / Wi-Fi',
    ...DEVICE_PRODUCT_CATALOG.iphone,
  }),
  Object.freeze({
    id: 'showcase-dslr',
    name: 'Mirrorless / DSLR Capture',
    brand: 'Sony · Canon · Nikon · Cam Link',
    archetype: 'dslr_cinema',
    action: 'rescan',
    actionLabel: 'Scan Capture Card',
    ...DEVICE_PRODUCT_CATALOG.dslr_cinema,
  }),
  Object.freeze({
    id: 'showcase-virtual',
    name: 'Virtual & Wireless Bridge',
    brand: 'OBS · DroidCam · Iriun · NDI',
    archetype: 'virtual_rig',
    action: 'pair_phone',
    actionLabel: 'Connect Stream',
    ...DEVICE_PRODUCT_CATALOG.virtual_rig,
  }),
]);

const BRAND_RULES = [
  { re: /\b(iphone|ipad|apple|facetime|macbook|continuity)\b/i, brand: 'Apple' },
  { re: /\b(samsung|galaxy|sm-[a-z0-9]+)\b/i, brand: 'Samsung' },
  { re: /\b(pixel|google)\b/i, brand: 'Google' },
  { re: /\b(oneplus|cph\d+|le\d{4})\b/i, brand: 'OnePlus' },
  { re: /\b(xiaomi|redmi|poco|mi\s?\d+)\b/i, brand: 'Xiaomi' },
  { re: /\b(vivo|iqoo)\b/i, brand: 'Vivo' },
  { re: /\b(oppo|realme)\b/i, brand: 'Oppo' },
  { re: /\b(nothing\s?phone)\b/i, brand: 'Nothing' },
  { re: /\b(motorola|moto\s?[a-z0-9]+)\b/i, brand: 'Motorola' },
  { re: /\b(huawei|honor)\b/i, brand: 'Huawei' },
  { re: /\b(logitech|logi\b|brio|c920|c922|c930|c270|streamcam)\b/i, brand: 'Logitech' },
  { re: /\b(razer|kiyo)\b/i, brand: 'Razer' },
  { re: /\b(elgato|facecam|cam\s?link)\b/i, brand: 'Elgato' },
  { re: /\b(insta360)\b/i, brand: 'Insta360' },
  { re: /\b(obsbot)\b/i, brand: 'OBSBOT' },
  { re: /\b(anker|powerconf)\b/i, brand: 'Anker' },
  { re: /\b(sony|alpha|zv-|xperia)\b/i, brand: 'Sony' },
  { re: /\b(canon|eos)\b/i, brand: 'Canon' },
  { re: /\b(nikon)\b/i, brand: 'Nikon' },
  { re: /\b(fujifilm|fuji\b)\b/i, brand: 'Fujifilm' },
  { re: /\b(panasonic|lumix)\b/i, brand: 'Panasonic' },
  { re: /\b(blackmagic|atem)\b/i, brand: 'Blackmagic' },
  { re: /\b(gopro)\b/i, brand: 'GoPro' },
  { re: /\b(dji|osmo)\b/i, brand: 'DJI' },
  { re: /\b(avermedia)\b/i, brand: 'AVerMedia' },
  { re: /\b(droidcam)\b/i, brand: 'DroidCam' },
  { re: /\b(iriun)\b/i, brand: 'Iriun' },
  { re: /\b(epoccam)\b/i, brand: 'EpocCam' },
  { re: /\b(camo)\b/i, brand: 'Reincubate Camo' },
  { re: /\b(obs\b|obs studio)\b/i, brand: 'OBS Studio' },
  { re: /\b(ndi\b)\b/i, brand: 'NDI' },
  { re: /\b(microsoft|lifecam|surface)\b/i, brand: 'Microsoft' },
  { re: /\b(dell)\b/i, brand: 'Dell' },
  { re: /\b(hp\b|truevision)\b/i, brand: 'HP' },
  { re: /\b(lenovo|thinkpad)\b/i, brand: 'Lenovo' },
  { re: /\b(asus)\b/i, brand: 'ASUS' },
  { re: /\b(acer)\b/i, brand: 'Acer' },
  { re: /\b(msi\b)\b/i, brand: 'MSI' },
  { re: /\b(jabra|panacast)\b/i, brand: 'Jabra' },
  { re: /\b(emeet|nexigo|creative)\b/i, brand: 'USB Optics' },
];

export function cleanDeviceDisplayName(rawName, fallback = 'Connected Camera') {
  const s = String(rawName || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  return s || fallback;
}

export function getDeviceProductKey(device = {}) {
  const idPart = device.id ?? device.serial ?? device.idx ?? device.name ?? 'device';
  return String(idPart)
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'device';
}

export function detectDeviceBrand(text, fallbackBrand) {
  for (const rule of BRAND_RULES) {
    if (rule.re.test(text)) return rule.brand;
  }
  return fallbackBrand;
}

export function classifyDeviceArchetype(device = {}) {
  const rawType = String(device.type || device.transport || '').toLowerCase();
  const hay = [
    device.name,
    device.model,
    device.brand,
    device.manufacturer,
    device.platform,
    device.id,
    device.idx,
    rawType,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  // 1. iPhone / Apple iOS Continuity Camera
  if (/\b(iphone|ios|continuity|epoccam)\b/i.test(hay)) {
    return 'iphone';
  }

  // 2. Mirrorless / DSLR / Action / Capture Cards (check before generic USB)
  if (
    /\b(canon|eos|nikon|fujifilm|fuji|lumix|panasonic|blackmagic|atem|cam\s?link|camlink|capture\s?card|hdmi|gopro|dji|osmo|dslr|mirrorless|cinema|avermedia|alpha|zv-)\b/i.test(hay) ||
    (/\bsony\b/i.test(hay) && !/\bxperia\b/i.test(hay))
  ) {
    return 'dslr_cinema';
  }

  // 3. Virtual / Wireless Phone-Bridge / NDI / OBS / Tablet Rigs
  if (
    rawType === 'virtual' ||
    /\b(droidcam|iriun|obs\b|obs virtual|ndi\b|camo|ivcam|snap camera|manycam|xsplit|ip webcam|virtual|ipad|tablet|rtsp:\/\/|http:\/\/|https:\/\/)\b/i.test(hay)
  ) {
    return 'virtual_rig';
  }

  // 4. Android / Mobile / USB ADB Phones
  if (
    rawType === 'mobile' ||
    rawType === 'usb_phone' ||
    rawType === 'adb' ||
    rawType === 'phone' ||
    Boolean(device.serial) ||
    /\b(android|samsung|galaxy|sm-[a-z0-9]+|pixel|oneplus|xiaomi|redmi|poco|vivo|iqoo|oppo|realme|nothing\s?phone|motorola|moto\s|xperia|huawei|honor|mobile|phone|handset|adb)\b/i.test(hay)
  ) {
    return 'android_phone';
  }

  // 5. External USB Webcams (Logitech, Razer, Elgato, Insta360, Anker, OBSBOT, etc.)
  if (
    /\b(logitech|logi\b|brio|c920|c922|c930|c270|streamcam|razer|kiyo|elgato|facecam|insta360|obsbot|anker|powerconf|lifecam|jabra|panacast|emeet|nexigo|creative|external|usb\s?cam|usb\s?video|4k\s?cam|4k\s?webcam)\b/i.test(hay)
  ) {
    return 'usb_webcam';
  }

  // 6. Integrated / Built-In / Laptop / Host Webcams
  if (
    /\b(integrated|built[\s-]?in|internal|facetime|user\s?facing|hd\s?camera|truevision|hp\b|dell|lenovo|thinkpad|asus|acer|msi\b|surface|macbook|chicony|realtek|sunplus|quanta|bison|browser|host|camera\s?0)\b/i.test(hay)
  ) {
    return 'laptop_webcam';
  }

  // 7. Universal fallback for any other camera/product
  if (rawType === 'webcam' || /\b(cam|camera|video)\b/i.test(hay)) {
    return 'usb_webcam';
  }
  return 'usb_webcam';
}

export function resolveDeviceProduct(device = {}, customImageMap = {}) {
  const key = getDeviceProductKey(device);
  const archetype = classifyDeviceArchetype(device);
  const base = DEVICE_PRODUCT_CATALOG[archetype] || DEVICE_PRODUCT_CATALOG.usb_webcam;
  const displayName = cleanDeviceDisplayName(device.name || device.model, base.category);
  const searchText = [device.name, device.model, device.brand, device.manufacturer, device.platform]
    .filter(Boolean)
    .join(' ');
  const brand = detectDeviceBrand(searchText, base.defaultBrand);

  const customUrl =
    (customImageMap && typeof customImageMap[key] === 'string' && customImageMap[key].trim()) ||
    (typeof device.product_image === 'string' && device.product_image.trim()) ||
    '';

  const isValidCustom =
    customUrl.startsWith('/') ||
    customUrl.startsWith('data:image/') ||
    customUrl.startsWith('blob:') ||
    /^https?:\/\//i.test(customUrl);

  return {
    key,
    archetype,
    displayName,
    brand,
    category: base.category,
    specHint: base.specHint,
    productImage: isValidCustom ? customUrl : base.image,
    fallbackImage: base.image,
    isCustomImage: Boolean(isValidCustom && customImageMap && customImageMap[key]),
  };
}

export function mergeDetectedDevices({
  backendDevices = [],
  browserVideoInputs = [],
  pairedDevices = [],
} = {}) {
  const merged = [];
  const seenKeys = new Set();

  for (const d of backendDevices || []) {
    if (!d) continue;
    const key = getDeviceProductKey(d);
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    merged.push({ ...d, sourceOrigin: d.sourceOrigin || 'host' });
  }

  // Add extra browser-detected cameras if they have real hardware labels not already represented
  const normalizedBackendNames = new Set(
    merged.map((d) => cleanDeviceDisplayName(d.name).toLowerCase())
  );
  let browserCamNum = 0;
  for (const inp of browserVideoInputs || []) {
    if (!inp || inp.kind !== 'videoinput') continue;
    const label = cleanDeviceDisplayName(inp.label || '', '');
    if (!label) continue;
    const low = label.toLowerCase();
    // Skip if already listed by backend with exact label
    if (normalizedBackendNames.has(low)) continue;
    // If backend only has the generic "Camera 0 (Browser / Host Webcam)" preview stub and this is the first real browser camera, upgrade its display name!
    if (
      browserCamNum === 0 &&
      merged.length === 1 &&
      /browser\s*\/\s*host\s*webcam/i.test(String(merged[0].name || ''))
    ) {
      merged[0] = {
        ...merged[0],
        name: label,
        browserDeviceId: inp.deviceId || '',
        sourceOrigin: 'browser+host',
      };
      normalizedBackendNames.add(low);
      browserCamNum += 1;
      continue;
    }
    const id = `browser_cam_${inp.deviceId ? inp.deviceId.slice(0, 12) : browserCamNum}`;
    const key = getDeviceProductKey({ id });
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    merged.push({
      id,
      idx: `browser:${inp.deviceId || browserCamNum}`,
      name: label,
      type: /obs|virtual|droidcam|iriun|camo|ndi/i.test(low) ? 'virtual' : 'webcam',
      active: false,
      status: 'READY',
      fps: null,
      browserDeviceId: inp.deviceId || '',
      sourceOrigin: 'browser',
    });
    browserCamNum += 1;
  }

  // Surface paired mobile devices from Wi-Fi / LAN pairing directly in the device inventory
  for (const p of pairedDevices || []) {
    if (!p) continue;
    const label = cleanDeviceDisplayName(p.name || p.model || p.device || 'Paired Mobile Device');
    const id = `paired_${p.id || p.ip || label}`;
    const key = getDeviceProductKey({ id });
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    merged.push({
      id,
      idx: 'mobile_stream',
      name: label,
      model: p.model || label,
      type: 'mobile',
      active: Boolean(p.active || p.streaming),
      status: p.active || p.streaming ? 'LIVE' : 'PAIRED',
      fps: p.fps || null,
      ip: p.ip || '',
      sourceOrigin: 'paired',
    });
  }

  return merged;
}
