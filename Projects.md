---
layout: default
title: Projects
---

## Compact silicon waveguide taper design

How efficiently can a 15 µm taper couple light from a 10 µm silicon waveguide into a 0.5 µm waveguide? I compared linear, exponential, and sinusoidal geometries using the eigenmode expansion (EME) solver in Ansys Lumerical. I used parameter sweeps and particle swarm optimization to tune the sinusoidal profile.

At a wavelength of 1.55 µm, the optimized sinusoidal taper reached approximately **97% simulated power transmission**, compared with about 50% for the exponential taper at the same length. The sinusoidal taper maintained over 90% transmission from 1.5 to 1.6 µm.

<a href="https://raw.githubusercontent.com/hyeonggeonkim/FDTD_waveguide_taper_design/3925251ba4d184effda49543c3846fedc2aca1cf/figures/figure3_png.png"><img src="https://raw.githubusercontent.com/hyeonggeonkim/FDTD_waveguide_taper_design/3925251ba4d184effda49543c3846fedc2aca1cf/figures/figure3_png.png" width="300" style="max-width:100%;height:auto" alt="Simulated field profiles and transmission for three waveguide taper designs"></a>

[View taper geometries, field profiles, and simulation results on GitHub](https://github.com/hyeonggeonkim/FDTD_waveguide_taper_design#figures)

## Computational aberration correction from a single image

I built a notebook to estimate an object and its optical blur from one aberrated image. One neural network represents the object as a function of position. A second estimates 12 Zernike coefficients that describe the pupil phase.

A Fourier optics model converts the pupil phase into a point spread function (PSF) and uses it to blur the estimated object. Fitting that prediction to the input image jointly updates the object and the aberration estimate. The repository includes example data, reconstructed images, and estimated PSFs.

<figure style="margin:1em 0">
  <a href="https://raw.githubusercontent.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation/e6733e959393c629ce87e2b5b4c009b75429273b/outputs/demo_run/result_cameraman_test/image_10000_x.png"><img src="https://raw.githubusercontent.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation/e6733e959393c629ce87e2b5b4c009b75429273b/outputs/demo_run/result_cameraman_test/image_10000_x.png" width="116" style="max-width:100%;height:auto" alt="Reconstructed cameraman test image"></a>
  <a href="https://raw.githubusercontent.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation/e6733e959393c629ce87e2b5b4c009b75429273b/outputs/demo_run/result_cameraman_test/kernel_10000_k.png"><img src="https://raw.githubusercontent.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation/e6733e959393c629ce87e2b5b4c009b75429273b/outputs/demo_run/result_cameraman_test/kernel_10000_k.png" width="116" style="max-width:100%;height:auto" alt="Estimated point spread function"></a>
  <figcaption>Reconstructed image and estimated PSF at iteration 10,000.</figcaption>
</figure>

[View the computational aberration correction project on GitHub](https://github.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation)
