---
layout: default
title: Research
---

# Research

[Ongoing Project](#ongoing-project) · [Publications](#publications) · [Conference Presentations](#conference-presentations)

## Ongoing Project

### High-speed confocal FACED microscopy for voltage imaging

I’m building a confocal fluorescence microscope for kilohertz-frame-rate voltage imaging. A free-space angular-chirp-enhanced delay (FACED) module generates a line of excitation spots that reach the sample at different times. A galvanometer scans the second axis, and a digital micromirror device serves as a programmable confocal slit to reject out-of-focus fluorescence.

<figure style="margin: 1.5rem auto; max-width: 680px;">
  <a href="./confocalFACED_Ed_modified.webp"><img src="./confocalFACED_Ed_modified.webp" width="680" style="background: white;" alt="Confocal FACED microscope schematic showing the optical delay module, scanning optics, objective and descanned fluorescence path"></a>
  <figcaption>Optical layout of the confocal FACED microscope. Select the schematic to view it at full resolution.</figcaption>
</figure>

I modeled the excitation and detection paths in Zemax, designed the mechanical layout in Autodesk Inventor, and implemented microscope control in LabVIEW. To check the scanner geometry, I compared a non-sequential Zemax ray trace with an independent MATLAB model. Both predicted a focal spacing of 0.76 µm at the sample.

## Publications

- **[Single-shot imaging of phase objects fully enclosed by dynamic scattering layers](https://doi.org/10.1364/OPTICA.593328)**  
  Y. Kim, G. Song, **H. Kim**, C. Lee, and M. Jang. *Optica* **13**, 1245–1253 (2026).

- <span id="neat"></span>**[Adaptive optical correction for in vivo two-photon fluorescence microscopy with neural fields](https://doi.org/10.1038/s41592-026-03053-6)**  
  I. Kang, **H. Kim**, R. Natan, Q. Zhang, S. X. Yu, and N. Ji. *Nature Methods* **23**, 1037–1046 (2026). [Code](https://zenodo.org/records/18227515)  
  *My contribution:* I co-designed and performed the two-photon imaging experiments with Iksung Kang to evaluate NeAT’s aberration correction in biological samples.

- <span id="pfam"></span>**[Parallel frequency-multiplexed aberration measurement for widefield fluorescence microscopy](https://doi.org/10.1101/2025.10.11.681535)**  
  **H. Kim**, I. Kang, R. Natan, and N. Ji. *bioRxiv* preprint (2025). [Code](https://github.com/hyeonggeonkim/PFAM)  
  *My contribution:* I developed the optical system and analysis for measuring aberrations across the field of view in parallel, then integrated structured illumination to extend the method to fluorescent tissue.

- <span id="bessel"></span>**[Modal focal adaptive optics for Bessel-focus two-photon fluorescence microscopy](https://doi.org/10.1364/OE.541033)**  
  **H. Kim**, R. Natan, W. Chen, A. M. Winans, J. L. Fan, E. Isacoff, and N. Ji. *Optics Express* **33**, 680–693 (2025).  
  *My contribution:* I developed and tested a modal correction method that uses a spatial light modulator to apply annular Zernike modes matched to Bessel-focus excitation.

- **[Deep learning based on parameterized physical forward model for adaptive holographic imaging with unpaired data](https://doi.org/10.1038/s42256-022-00584-3)**  
  C. Lee, G. Song, **H. Kim**, J. C. Ye, and M. Jang. *Nature Machine Intelligence* **5**, 35–45 (2023).

- **[Deep learning for lensless imaging](https://doi.org/10.1007/s40042-022-00412-2)**  
  **H. Kim**, G. Song, J. You, C. Lee, and M. Jang. *Journal of the Korean Physical Society* **81**, 570–579 (2022). Review article.

[Google Scholar](https://scholar.google.com/citations?user=pzHeV64AAAAJ&hl=en)

## Conference Presentations

- **2026 · Oral presentation** · [Watch presentation on SPIE](https://doi.org/10.1117/12.3081868)  
  *Multiplexed aberration measurement for widefield fluorescence microscopy.*  
  **H. Kim**, I. Kang, R. Natan, and N. Ji. SPIE Photonics West, San Francisco, CA.

- **2025 · Oral presentation** · [Watch presentation on SPIE](https://doi.org/10.1117/12.3039366)  
  *Modal focal adaptive optics for Bessel-focus two-photon fluorescence microscopy.*  
  **H. Kim**, R. Natan, W. Chen, A. M. Winans, J. L. Fan, E. Isacoff, and N. Ji. SPIE Photonics West, San Francisco, CA.

- **2024 · Poster, co-author**  
  *Volumetric imaging of synaptic glutamate signaling with Bessel-droplet two-photon fluorescence microscopy.*  
  W. Chen, Q. Zhang, X. Ge, R. Natan, J. L. Fan, **H. Kim**, M. Scanziani, and N. Ji. US–Japan Synaptic Plasticity meeting, Pacific Grove, CA.

- **2021 · Oral presentation**  
  *Non-invasive single-shot phase imaging through dynamic turbid media with an untrained neural network.*  
  **H. Kim**, G. Song, and M. Jang. SPIE Advanced Biophotonics Conference, Busan, South Korea.
