# Hands-on notebooks

Two Colab notebooks. Both are self-contained: no API key, no login, no gated
dataset. Open either one and run it top to bottom.

| | Open | What it covers |
|---|---|---|
| **01** Split and full conformal prediction for vision | [![Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/01_split_and_full_conformal_vision.ipynb) | CLIP zero-shot on CIFAR-10; split conformal from scratch; LAC vs APS; set size as a triage signal; full conformal on frozen features |
| **02** Distribution shift and time series | [![Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/soumyajoykundu/ICVGIP2026-CP-Tutorial-Page/blob/main/notebooks/02_distribution_shift_and_time_series.ipynb) | ResNet-50 on Imagenette; ImageNet-C corruptions; an unsupervised shift alarm; weighted conformal; adaptive conformal inference on a series with change points |

## Before you run them

**Enable the GPU.** `Runtime → Change runtime type → T4 GPU`. On CPU both
notebooks still work but take roughly 25 minutes each instead of under ten.

**Downloads.** Notebook 1 fetches CIFAR-10 (~170 MB) and CLIP ViT-B/32
(~600 MB). Notebook 2 fetches Imagenette (~325 MB) and pretrained ResNet-50
weights (~100 MB). All from standard public mirrors.

**If the room's wifi is slow,** lower `N_IMAGES` near the top of each notebook.
Every result still holds; the coverage estimates just get noisier.

## Running them locally

```bash
pip install torch torchvision transformers scikit-learn \
            matplotlib numpy scipy statsmodels
jupyter lab
```

Python 3.10 or newer. A GPU is optional everywhere.
