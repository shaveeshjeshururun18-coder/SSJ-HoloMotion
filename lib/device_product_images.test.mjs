import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEVICE_PRODUCT_CATALOG,
  SUPPORTED_HARDWARE_SHOWCASE,
  classifyDeviceArchetype,
  cleanDeviceDisplayName,
  detectDeviceBrand,
  getDeviceProductKey,
  mergeDetectedDevices,
  resolveDeviceProduct,
} from './device_product_images.mjs';

test('classifyDeviceArchetype matches webcams, laptops, Android, iPhone, DSLR, virtual rigs, and unknown fallbacks', () => {
  assert.equal(classifyDeviceArchetype({ name: 'Logitech Brio 4K Ultra HD' }), 'usb_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'Razer Kiyo Pro' }), 'usb_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'Elgato Facecam MK.2' }), 'usb_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'Integrated Webcam (HP TrueVision HD)' }), 'laptop_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'Camera 0 (Browser / Host Webcam)' }), 'laptop_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'FaceTime HD Camera' }), 'laptop_webcam');
  assert.equal(classifyDeviceArchetype({ name: 'Samsung Galaxy S24 Ultra', type: 'mobile' }), 'android_phone');
  assert.equal(classifyDeviceArchetype({ model: 'Pixel 9 Pro', serial: '3B121FDH200' }), 'android_phone');
  assert.equal(classifyDeviceArchetype({ name: 'iPhone 16 Pro Continuity Camera' }), 'iphone');
  assert.equal(classifyDeviceArchetype({ name: 'Sony Alpha ZV-E10 HDMI' }), 'dslr_cinema');
  assert.equal(classifyDeviceArchetype({ name: 'Elgato Cam Link 4K' }), 'dslr_cinema');
  assert.equal(classifyDeviceArchetype({ name: 'Canon EOS Webcam Utility' }), 'dslr_cinema');
  assert.equal(classifyDeviceArchetype({ name: 'OBS Virtual Camera', type: 'virtual' }), 'virtual_rig');
  assert.equal(classifyDeviceArchetype({ name: 'DroidCam Source 3' }), 'virtual_rig');
  assert.equal(classifyDeviceArchetype({ name: 'Mystery Hardware Model X99' }), 'usb_webcam');
});

test('resolveDeviceProduct returns verified local product image, clean name, brand, and honors custom overrides', () => {
  const brio = resolveDeviceProduct({ id: 'cam_1', idx: 1, name: '📷 Logitech Brio 4K' });
  assert.equal(brio.displayName, 'Logitech Brio 4K');
  assert.equal(brio.brand, 'Logitech');
  assert.equal(brio.category, 'USB Desktop Webcam');
  assert.equal(brio.productImage, DEVICE_PRODUCT_CATALOG.usb_webcam.image);
  assert.equal(brio.isCustomImage, false);

  const customMap = { cam_1: 'data:image/png;base64,iVBORw0KGgo=' };
  const overridden = resolveDeviceProduct({ id: 'cam_1', idx: 1, name: 'Logitech Brio 4K' }, customMap);
  assert.equal(overridden.productImage, customMap.cam_1);
  assert.equal(overridden.fallbackImage, DEVICE_PRODUCT_CATALOG.usb_webcam.image);
  assert.equal(overridden.isCustomImage, true);
});

test('mergeDetectedDevices upgrades generic host stub with real browser camera label and appends extra hardware + paired phones', () => {
  const merged = mergeDetectedDevices({
    backendDevices: [
      { id: 'cam_0', idx: 0, name: '📷 Camera 0 (Browser / Host Webcam)', type: 'webcam', active: true },
    ],
    browserVideoInputs: [
      { kind: 'videoinput', deviceId: 'dev-aaa111', label: 'Integrated HD User Facing' },
      { kind: 'videoinput', deviceId: 'dev-bbb222', label: 'Logitech C920 HD Pro Webcam' },
      { kind: 'audioinput', deviceId: 'mic-1', label: 'Realtek Mic' },
    ],
    pairedDevices: [
      { id: 'p1', name: 'Galaxy S24 Ultra', ip: '192.168.1.42', active: false },
    ],
  });

  assert.equal(merged.length, 3);
  assert.equal(merged[0].name, 'Integrated HD User Facing');
  assert.equal(merged[1].name, 'Logitech C920 HD Pro Webcam');
  assert.equal(merged[1].sourceOrigin, 'browser');
  assert.equal(merged[2].name, 'Galaxy S24 Ultra');
  assert.equal(merged[2].type, 'mobile');
});

test('all showcase catalog items expose valid local /assets/devices/ image paths and helpers sanitize names', () => {
  assert.equal(SUPPORTED_HARDWARE_SHOWCASE.length, 6);
  for (const item of SUPPORTED_HARDWARE_SHOWCASE) {
    assert.ok(item.image.startsWith('/assets/devices/'), `invalid image path: ${item.image}`);
    assert.ok(item.name.length > 0);
  }
  assert.equal(cleanDeviceDisplayName('📱  OnePlus   12  '), 'OnePlus 12');
  assert.equal(detectDeviceBrand('Lenovo ThinkPad Integrated', 'Built-In'), 'Lenovo');
  assert.equal(getDeviceProductKey({ id: 'USB Cam #2' }), 'usb_cam_2');
});
