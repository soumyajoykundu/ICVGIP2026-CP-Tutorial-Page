<div align="center">

# Uncertainty Quantification via Conformal Prediction

### ICVGIP 2026 · Tutorial

**21 December 2026 · IIT Kharagpur Research Park, Kolkata, India**

[![Tutorial page](https://img.shields.io/badge/Tutorial-Webpage-716cff?style=flat-square)](https://soumyajoykundu.github.io/ICVGIP2026-CP-Tutorial-Page/)
[![Slides](https://img.shields.io/badge/Slides-PDF-69a9ff?style=flat-square)](slides/ICVGIP2026-Conformal-Prediction-Tutorial.pdf)
[![Hands-on 1](https://img.shields.io/badge/Hands--on%201-Colab-ffc857?style=flat-square&logo=googlecolab&logoColor=black)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/01_split_and_full_conformal_vision.ipynb)
[![Hands-on 2](https://img.shields.io/badge/Hands--on%202-Colab-5dd6d0?style=flat-square&logo=googlecolab&logoColor=black)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/02_distribution_shift_and_time_series.ipynb)
[![License](https://img.shields.io/badge/License-MIT-9ba8bb?style=flat-square)](LICENSE)

</div>

---

A model that is 90% accurate still gets one prediction in ten wrong, and it
will not tell you which one. **Conformal prediction** turns any pre-trained
predictor into one that outputs a *set* of labels guaranteed to contain the
truth with a probability you choose — in finite samples, with no assumptions
about the data-generating distribution, and without retraining the model.

This repository holds everything from the ICVGIP 2026 tutorial: the slides, two
runnable Colab notebooks, and a reading list.

---

## Quick start

**If you have twenty minutes**, open Hands-on 1 in Colab and run it top to
bottom. It builds split conformal prediction from scratch on a frozen
vision-language model, then shows you why the guarantee actually holds.

**If you want the full picture**, read the slides alongside both notebooks.

| | Open in Colab | Runtime |
|---|---|---|
| **Hands-on 1** — Split and full conformal prediction for vision | [![Open](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/01_split_and_full_conformal_vision.ipynb) | ~10 min on a T4 |
| **Hands-on 2** — Distribution shift and time series | [![Open](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/02_distribution_shift_and_time_series.ipynb) | ~15 min on a T4 |

> Both notebooks need a GPU to be comfortable: `Runtime → Change runtime type →
> T4 GPU`. On CPU they still run, but expect 25 minutes each. Nothing requires
> an API key, a login, or a gated dataset.

---

## What is in this repository

```
.
├── slides/                  the tutorial deck, as PDF and PowerPoint
├── notebooks/               the two hands-on Colab notebooks
├── resources/               reading list, libraries, and pointers
├── assets/                  images used by the tutorial webpage
├── index.html               the tutorial webpage (GitHub Pages)
├── styles.css
└── script.js
```

---

## The tutorial

Three hours, in three parts.

### Part I — Why uncertainty, and why this framework

Point predictions carry no warranty. We look at what practitioners reach for
first — Bayesian posteriors, the bootstrap, softmax confidence, quantile
regression — and at why each either assumes something it cannot check, costs
too much, or quietly provides no coverage guarantee at all. Conformal
prediction is then introduced informally, as the thing that survives when the
assumptions do not.

*Tanujit Chakraborty*

### Part II — Theory, construction and guarantees

Exchangeability, quantiles, and the single lemma the whole framework rests on.
Split conformal prediction and why its coverage claim is exactly true; full
conformal and what it costs; cross-conformal in between. Then prediction sets
for classifiers: likelihood scores against adaptive prediction sets, and why
the obvious choice is not always the right one.

*Swarnadeep Datta*

### Part III — Beyond exchangeability, and hands-on

Where the assumption breaks and what to do about it: covariate shift and
weighted conformal prediction, then a tour of five applications — zero-shot
vision-language models, medical imaging, localized conformal prediction, time
series with change points, and language models. The session closes with the two
notebooks in this repository.

*Soumyajoy Kundu*

---

## Hands-on 1 · Split and full conformal prediction for vision

[`notebooks/01_split_and_full_conformal_vision.ipynb`](notebooks/01_split_and_full_conformal_vision.ipynb)

You have shipped an image classifier. Your operations lead asks which images
the model can handle alone and which should go to a human. Accuracy cannot
answer that question; a prediction set can.

- **§1** A confident model, confidently wrong — CLIP's worst mistakes, as images
- **§2** Split conformal prediction, from scratch, in a dozen lines
- **§3** Is the guarantee real? Coverage over 300 calibration draws, against the
  Beta distribution theory predicts — and why the ceiling in the quantile is
  not cosmetic
- **§4** LAC against APS: the same coverage, very different behaviour on hard
  inputs
- **§5** Set size as a triage signal
- **§6** Full conformal prediction on a frozen backbone, and exactly what it
  costs in model fits

The model is CLIP, frozen and zero-shot. Nothing is trained, which is the
point: conformal prediction never touches the model.

## Hands-on 2 · Distribution shift and time series

[`notebooks/02_distribution_shift_and_time_series.ipynb`](notebooks/02_distribution_shift_and_time_series.ipynb)

Everything in Hands-on 1 rests on one assumption. This notebook breaks it.

- **§1** A pretrained ResNet-50 on real ImageNet photographs, then the camera
  gets dirty — coverage slides away while the sets keep their 90% label
- **§2** An unsupervised shift alarm you can run in production, with no labels
- **§3** Weighted conformal prediction: estimating the likelihood ratio with a
  domain classifier, and recovering the guarantee
- **§4** The price — a lost upper bound, a collapsing effective sample size,
  and the case where reweighting cannot help at all
- **§5** Time series: a series that changes regime twice, and why a fixed
  calibration set is hopeless
- **§6** Adaptive conformal inference in ten lines, then the same method on a
  real series

Corruption severities follow the **ImageNet-C** parameters, so a severity level
here means what it means in the robustness literature.

---

## Reading list

A short, opinionated list is in [`resources/reading-list.md`](resources/reading-list.md):
the papers behind each part of the tutorial, the five applications covered in
Part III, and the Python libraries worth knowing.

The broader community list is
[valeman/awesome-conformal-prediction](https://github.com/valeman/awesome-conformal-prediction).

---

## Speakers

| | |
|---|---|
| **[Tanujit Chakraborty](https://www.ctanujit.org/)** | Associate Professor of Statistics and Data Science, Sorbonne University Abu Dhabi and the Sorbonne Center for Artificial Intelligence, Paris. Founder and PI of the ForeML Lab. |
| **[Soumyajoy Kundu](https://soumyajoykundu.github.io/sk-portfolio/)** | Ph.D. student in Brain, Computation and Data Science, Indian Institute of Science, Bengaluru. ForeML Lab. |
| **[Swarnadeep Datta](https://orcid.org/0009-0008-2720-4624)** | Ph.D. student in Statistics, Indian Statistical Institute, Kolkata, Interdisciplinary Statistical Research Unit. |

---

## Citing this tutorial

If the material here is useful in your own work or teaching, please cite it:

```bibtex
@misc{chakraborty2026conformal,
  title        = {Uncertainty Quantification via Conformal Prediction},
  author       = {Chakraborty, Tanujit and Datta, Swarnadeep and Kundu, Soumyajoy},
  year         = {2026},
  howpublished = {Tutorial, Indian Conference on Computer Vision,
                  Graphics and Image Processing (ICVGIP)},
  address      = {Kolkata, India},
  url          = {https://soumyajoykundu.github.io/ICVGIP2026-CP-Tutorial-Page/}
}
```

A machine-readable [`CITATION.cff`](CITATION.cff) is included, so GitHub's
"Cite this repository" button works.

---

## Questions

Open an [issue](../../issues) for anything about the code, or write to us:

- Soumyajoy Kundu — soumyajoyku1@iisc.ac.in
- Swarnadeep Datta — swarnadeepdatta0122@gmail.com
- Tanujit Chakraborty — tanujit.chakraborty@sorbonne.ae

---

<div align="center">

Released under the [MIT License](LICENSE).
Part of the [ICVGIP 2026](https://icvgip.in/2026/) program.

</div>
