---
title: Research
---

# Research

[Bio](/) · [Research](/Research.html) · [Projects](/Projects.html) · [Experience](/Experience.html)

[Selected Research](#selected-research) · [Ongoing Project](#ongoing-project) · [Publications](#publications) · [Conference Presentations](#conference-presentations)

## Selected Research

<h3 id="neat">NeAT · Adaptive optics with neural fields</h3>

<img src="./neat_thubnail.png" width="320" alt="Two-photon images before and after NeAT correction, with the estimated wavefront and fluorescence intensity profiles">

Can a two-photon image tell us how to correct the microscope’s focus? NeAT uses fluorescence image stacks to estimate both the underlying sample structure and the optical aberrations that distort it. Applying the estimated correction in the microscope helped us resolve dendritic spines and improved measurements of glutamate and calcium signals in the living mouse cortex.

[Paper](https://doi.org/10.1038/s41592-026-03053-6) · [Code](https://zenodo.org/records/18227515)

<h3 id="pfam">PFAM · Mapping aberrations across a wide field of view</h3>

<img src="./pfam_thumbnail.png" width="320" alt="Fluorescent bead field and local wavefront estimates at different positions">

Two points in the same widefield image can require different optical corrections. I developed PFAM to measure these local differences in parallel. Using fluorescent beads, we recovered wavefronts at 125 locations in a single field of view. I then integrated structured illumination into the measurement, extending the approach to fluorescent structures in brain slices and the living mouse cortex.

[Preprint](https://doi.org/10.1101/2025.10.11.681535) · [Code](https://github.com/hyeonggeonkim/PFAM)

<h3 id="bessel">Modal focal adaptive optics for Bessel-focus microscopy</h3>

<img src="./thumbnail_bessel2P.png" width="320" alt="Optical layout and aberration correction for a Bessel-focus two-photon microscope">

A Bessel focus extends along the optical axis, allowing a two-photon microscope to image structures across a volume in a single lateral scan. Aberrations distort that focus and reduce fluorescence. I developed a correction method using annular Zernike modes matched to the beam’s pupil geometry. With a spatial light modulator, we recovered fluorescence signal and improved images in zebrafish and the living mouse brain.

[Paper](https://doi.org/10.1364/OE.541033)

## Ongoing Project

### High-speed confocal FACED microscopy for voltage imaging

I am building a confocal fluorescence microscope for kilohertz-frame-rate voltage imaging. A free-space angular-chirp-enhanced delay (FACED) module splits each laser pulse into a sequence of beamlets that reach adjacent points in the sample at different times. A galvanometer scans the second axis, while a digital micromirror device acts as a programmable confocal slit to reject out-of-focus fluorescence.

I modeled the excitation and detection paths in Zemax, designed the mechanical layout in Autodesk Inventor, and implemented microscope control in LabVIEW. One design question was how far apart the FACED foci would be at the sample. I checked the non-sequential Zemax ray trace against an independent geometric model in MATLAB. Both predicted a focal spacing of 0.76 µm.

## Publications

### Single-shot imaging of phase objects fully enclosed by dynamic scattering layers

Y. Kim, G. Song, **H. Kim**, C. Lee, and M. Jang.  
*Optica* **13**, 1245–1253 (2026). [Paper](https://doi.org/10.1364/OPTICA.593328)

**My contribution.** I co-authored this study on phase imaging through moving scattering layers. In my related work at KAIST, I developed a quantitative phase-retrieval method using an untrained neural network and compared its reconstructions with off-axis digital holography measurements.

<details>
<summary>Summary</summary>

The study recovered the phase of an object enclosed between two moving scattering layers from a single intensity measurement. A physics-based reconstruction jointly estimated the object phase, scattering blur, and propagation distance.

</details>

### Adaptive optical correction for in vivo two-photon fluorescence microscopy with neural fields

I. Kang, **H. Kim**, R. Natan, Q. Zhang, S. X. Yu, and N. Ji.  
*Nature Methods* **23**, 1037–1046 (2026). [Paper](https://doi.org/10.1038/s41592-026-03053-6) · [Code](https://zenodo.org/records/18227515)

**My contribution.** I co-designed and performed the two-photon imaging experiments with Iksung Kang to evaluate how NeAT’s wavefront estimates translated into optical correction in biological samples.

<details>
<summary>Summary</summary>

NeAT combines a physical model of two-photon image formation with a neural representation of the sample. The study evaluated how applying the inferred correction affected both anatomical detail and fluorescence recordings of neural activity in vivo.

</details>

### Parallel frequency-multiplexed aberration measurement for widefield fluorescence microscopy

**H. Kim**, I. Kang, R. Natan, and N. Ji.  
*bioRxiv* preprint (2025). [Preprint](https://doi.org/10.1101/2025.10.11.681535) · [Code](https://github.com/hyeonggeonkim/PFAM)

**My contribution.** I developed the deformable-mirror measurement system and the analysis for recovering wavefronts at multiple field positions in parallel. I also integrated structured illumination to improve measurements in samples with fluorescence distributed across space and depth.

<details>
<summary>Summary</summary>

PFAM encodes wavefront information at distinct modulation frequencies and records the resulting signals across a camera image. This makes it possible to map spatially varying aberrations in parallel. The structured-illumination extension, PFAM-SIFT, enables measurements in fluorescent tissue.

</details>

### Modal focal adaptive optics for Bessel-focus two-photon fluorescence microscopy

**H. Kim**, R. Natan, W. Chen, A. M. Winans, J. L. Fan, E. Isacoff, and N. Ji.  
*Optics Express* **33**, 680–693 (2025). [Paper](https://doi.org/10.1364/OE.541033)

**My contribution.** I developed and implemented the modal correction method on a Bessel-focus two-photon microscope. I used a spatial light modulator to apply annular Zernike modes and evaluated the correction in fluorescence imaging experiments.

<details>
<summary>Summary</summary>

The method uses a basis tailored to the annular pupil of Bessel excitation. It achieved correction comparable to an earlier zonal approach with a simpler optical configuration and improved fluorescence imaging in biological specimens.

</details>

### Deep learning based on parameterized physical forward model for adaptive holographic imaging with unpaired data

C. Lee, G. Song, **H. Kim**, J. C. Ye, and M. Jang.  
*Nature Machine Intelligence* **5**, 35–45 (2023). [Paper](https://doi.org/10.1038/s42256-022-00584-3)

**My contribution.** I co-authored this study on adaptive holographic reconstruction. My related work in the lab focused on prototyping spatial-light-modulator-based imaging systems and developing phase-retrieval algorithms.

<details>
<summary>Summary</summary>

The study incorporated a parameterized optical forward model into a deep-learning framework for holographic reconstruction. The framework could be trained with unpaired data and adapt to changes in the imaging conditions.

</details>

### Deep learning for lensless imaging

**H. Kim**, G. Song, J. You, C. Lee, and M. Jang.  
*Journal of the Korean Physical Society* **81**, 570–579 (2022). [Review article](https://doi.org/10.1007/s40042-022-00412-2)

**My contribution.** As first author, I reviewed how deep learning is used to reconstruct lensless holograms, focusing on the speed and reliability of phase recovery.

<details>
<summary>Summary</summary>

A lensless sensor records diffraction intensity, so recovering the object’s amplitude and phase requires computational reconstruction. The review examines learning-based approaches to this problem and the limitations of iterative phase retrieval that motivated them.

</details>

[View publications on Google Scholar](https://scholar.google.com/citations?user=pzHeV64AAAAJ&hl=en)

## Conference Presentations

- **2026 · Oral presentation**  
  *Multiplexed aberration measurement for widefield fluorescence microscopy.*  
  **H. Kim**, I. Kang, R. Natan, and N. Ji. SPIE Photonics West, San Francisco, CA.

- **2025 · Oral presentation**  
  *Modal focal adaptive optics for Bessel-focus two-photon fluorescence microscopy.*  
  **H. Kim**, R. Natan, W. Chen, A. M. Winans, J. L. Fan, E. Isacoff, and N. Ji. SPIE Photonics West, San Francisco, CA.

- **2024 · Poster, co-author**  
  *Volumetric imaging of synaptic glutamate signaling with Bessel-droplet two-photon fluorescence microscopy.*  
  W. Chen, Q. Zhang, X. Ge, R. Natan, J. L. Fan, **H. Kim**, M. Scanziani, and N. Ji. US–Japan Synaptic Plasticity meeting, Pacific Grove, CA.

- **2021 · Oral presentation**  
  *Non-invasive single-shot phase imaging through dynamic turbid media with an untrained neural network.*  
  **H. Kim**, G. Song, and M. Jang. SPIE Advanced Biophotonics Conference, Busan, South Korea.
