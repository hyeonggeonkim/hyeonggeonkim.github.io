---
layout: default
title: Projects
---

## Compact silicon waveguide taper design

How efficiently can a 15 µm taper couple light from a 10 µm silicon waveguide into a 0.5 µm waveguide? I compared linear, exponential, and sinusoidal geometries using the eigenmode expansion (EME) solver in Ansys Lumerical. I used parameter sweeps and particle swarm optimization to tune the sinusoidal profile.

At a wavelength of 1.55 µm, the optimized sinusoidal taper reached approximately **97% simulated power transmission**, compared with about 50% for the exponential taper at the same length. The sinusoidal taper maintained over 90% transmission from 1.5 to 1.6 µm.

[View taper geometries, field profiles, and simulation results on GitHub](https://github.com/hyeonggeonkim/FDTD_waveguide_taper_design#figures)

## Computational aberration correction from a single image

I built a notebook to estimate an object and its optical blur from one aberrated image. One neural network represents the object as a function of position. A second estimates 12 Zernike coefficients that describe the pupil phase.

A Fourier optics model converts the pupil phase into a point spread function (PSF) and uses it to blur the estimated object. Fitting that prediction to the input image jointly updates the object and the aberration estimate. The repository includes example data, reconstructed images, and estimated PSFs.

[View the computational aberration correction project on GitHub](https://github.com/hyeonggeonkim/Computational-aberration-correction-using-physics-integrated-neural-representation)
