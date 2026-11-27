# 🏪 How to Publish SSJ HoloMotion to the Microsoft Store

This directory contains the prepared assets and package manifest to submit **SSJ HoloMotion** to the Microsoft Store via the Microsoft Partner Center.

---

## 📁 Package Contents

- **`AppxManifest.xml`**: Pre-configured Windows Desktop Bridge package manifest with webcam & full-trust capabilities.
- **`Assets/`**:
  - `StoreLogo.png` (50x50)
  - `Square44x44Logo.png` (44x44)
  - `Square150x150Logo.png` (150x150)
  - `Wide310x150Logo.png` (310x150)
  - `SplashScreen.png` (620x300)
  - `Square71x71Logo.png` (71x71)
  - `Square310x310Logo.png` (310x310)

---

## 🚀 3 Simple Steps to Publish

### Step 1: Create Your Microsoft Partner Center Account
1. Visit [partner.microsoft.com/dashboard](https://partner.microsoft.com/dashboard).
2. Sign in with your Microsoft account and register as a Windows App Developer (one-time individual or company registration).
3. Under **Apps and games**, click **New product** -> **MSIX or PWA app**.
4. Reserve the name: **SSJ HoloMotion**.

### Step 2: Build the MSIX Package
You have two options:

#### Option A: Using Microsoft's Official MSIX Packaging Tool (Recommended)
1. Install the free **MSIX Packaging Tool** from the Microsoft Store.
2. Select **Application package** -> **Create package on this computer**.
3. Choose the installer: [`D:\chikkom\Launch_SSJ_HoloMotion.bat`](file:///D:/chikkom/Launch_SSJ_HoloMotion.bat) (or point to `D:\chikkom\AirCommander`).
4. Import the pre-made manifest [`AppxManifest.xml`](file:///D:/chikkom/MicrosoftStore_Package/AppxManifest.xml) and icon assets from `Assets/`.
5. Click **Create package** to output `SSJHoloMotion.msix`.

#### Option B: Publish as Desktop App (.exe / installer URL)
Microsoft Store now accepts standard Windows unpackaged desktop applications directly without requiring full MSIX conversion!
1. In Partner Center, choose **Desktop application (Win32)**.
2. Provide your app download link or installer.

### Step 3: Complete the Store Listing
1. **Description**: Next-generation in-air gesture desktop mouse controller and UX Pilot generative web studio.
2. **Screenshots**: Use images from `C:\Users\HP\Downloads\SSJ_HoloMotion_Logos` and your in-app camera preview.
3. **Age Rating & Pricing**: Free / Tiered.
4. Click **Submit to the Store**. Microsoft certifies submissions usually within 24 to 48 hours.
