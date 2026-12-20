# Reading list

A short, opinionated list. Everything here is either cited in the tutorial or
is what we would hand someone who asked "where do I start?".

The exhaustive community list is
[valeman/awesome-conformal-prediction](https://github.com/valeman/awesome-conformal-prediction).

---

## Start here

**Angelopoulos & Bates (2021)** — *A Gentle Introduction to Conformal
Prediction and Distribution-Free Uncertainty Quantification*.
[arXiv:2107.07511](https://arxiv.org/abs/2107.07511)

The single best entry point. Worked examples in classification, segmentation,
outlier detection and time series, each with code. If you read one thing, read
this.

**Shafer & Vovk (2008)** — *A Tutorial on Conformal Prediction*. JMLR 9,
371–421.

**Vovk, Gammerman & Shafer (2005)** — *Algorithmic Learning in a Random World*.
Springer. The book the whole field grew out of.

---

## Foundations

| Paper | What it gives you |
|---|---|
| **Papadopoulos, Proedrou, Vovk & Gammerman (2002)**, *Inductive confidence machines for regression*, ECML, LNAI 2430, 345–356 | Split conformal prediction — the version everyone actually uses |
| **Lei, G'Sell, Rinaldo, Tibshirani & Wasserman (2018)**, *Distribution-free predictive inference for regression*, JASA 113(523), 1094–1111 | The modern reference treatment, including locally weighted scores |
| **Vovk (2015)**, *Cross-conformal predictors*, AMAI 74(1–2), 9–28 | The middle ground between split and full |
| **Barber, Candès, Ramdas & Tibshirani (2021)**, *Predictive inference with the jackknife+*, Annals of Statistics 49(1), 486–507 | Jackknife+ and CV+, with guarantees |

---

## Classification

**Romano, Sesia & Candès (2020)** — *Classification with Valid and Adaptive
Coverage*. NeurIPS 33.

Adaptive prediction sets (APS). The reason set size can be made to mean
something rather than being an artefact of the softmax.

**Angelopoulos, Bates, Malik & Jordan (2021)** — *Uncertainty Sets for Image
Classifiers using Conformal Prediction*. ICLR.

RAPS: regularized adaptive prediction sets, which cut the tail of very large
sets on ImageNet-scale problems.

---

## Beyond exchangeability

**Tibshirani, Foygel Barber, Candès & Ramdas (2019)** — *Conformal Prediction
Under Covariate Shift*. NeurIPS 32, 2530–2540.

Weighted conformal prediction. The theory behind §3 of Hands-on 2.

**Gibbs & Candès (2021)** — *Adaptive Conformal Inference Under Distribution
Shift*. NeurIPS 34.

Adaptive conformal inference (ACI) — ten lines of code, long-run coverage with
no assumptions on the shift. Implemented in §5 of Hands-on 2.

**Barber, Candès, Ramdas & Tibshirani (2023)** — *Conformal prediction beyond
exchangeability*. Annals of Statistics 51(2), 816–845.

What is still true when exchangeability fails, stated in general.

---

## The five applications from Part III

**Vision-language models.**
Silva-Rodríguez, Dolz & Ben Ayed (2025), *Conformal Prediction for Zero-Shot
Models*, CVPR 2025.
Adapting a VLM on the calibration set breaks exchangeability; Conf-OT repairs
it transductively, without labels.

**Medical imaging.**
Silva-Rodríguez, Fillioux, Cournède, Vakalopoulou, Christodoulidis, Ben Ayed &
Dolz (2025), *Full Conformal Adaptation of Medical Vision-Language Models*,
IPMI 2025. [arXiv:2506.06076](https://arxiv.org/abs/2506.06076)

**Conditional coverage.**
Guan (2023), *Localized conformal prediction*, Biometrika 110(1), 33–50.
See also Fuchs, Bary & Macq (2025) on why the obvious similarity weighting
fails for VLMs.

**Time series.**
Sun & Yu (2025), *Conformal Prediction for Time-series Forecasting with Change
Points*, NeurIPS 2025. [arXiv:2509.02844](https://arxiv.org/abs/2509.02844)
See also Xu & Xie (2023) on SPCI, and EnbPI.

**Language models.**
Quach, Fisch, Schuster, Yala, Sohn, Jaakkola & Barzilay (2024), *Conformal
Language Modeling*, ICLR 2024. [arXiv:2306.10193](https://arxiv.org/abs/2306.10193)
Campos, Farinhas, Zerva, Figueiredo & Martins (2024), *Conformal Prediction for
Natural Language Processing: A Survey*, TACL 12, 1497–1516.

---

## Beyond prediction sets

**Angelopoulos, Bates, Fisch, Lei & Schuster (2022)** — *Conformal Risk
Control*. [arXiv:2208.02814](https://arxiv.org/abs/2208.02814)

Generalises the framework from coverage to any monotone loss: false negative
rate in segmentation, type-1 error in content flagging, abstention rates in
selective classification.

**Hendrycks & Dietterich (2019)** — *Benchmarking Neural Network Robustness to
Common Corruptions and Perturbations*. ICLR.

ImageNet-C. The corruption severities used in Hands-on 2 are theirs.

---

## Python libraries

| Library | Best for |
|---|---|
| [**TorchCP**](https://github.com/ml-stat-Sustech/TorchCP) | deep models in PyTorch — LAC, APS, RAPS, conformal training |
| [**MAPIE**](https://github.com/scikit-learn-contrib/MAPIE) | scikit-learn-style API, regression and classification |
| [**crepes**](https://github.com/henrikbostrom/crepes) | fastest start for regression intervals; `crepes-weighted` handles covariate shift |
| [**Puncc**](https://github.com/deel-ai/puncc) | broad toolbox across regression, classification and anomaly detection |
| [**Fortuna**](https://github.com/awslabs/fortuna) | uncertainty quantification more generally, conformal methods included |

The notebooks in this repository deliberately write the twenty lines that
matter from scratch, then point at these. Learn it once by hand; use a library
afterwards.
