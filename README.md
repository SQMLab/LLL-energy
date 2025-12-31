<h1 align="center">How Do Agentic AI Systems Deal With Software Energy Concerns? A Pull Request-Based Study</h1>

# Overview

This repository contains the **replication package** for the paper:

> **“How Do Agentic AI Systems Deal With Software Energy Concerns? A Pull Request-Based Study”**

The goal of this repository is to support transparency and reproducibility of our empirical analysis on how agentic AI systems address **energy-, power-, and battery-related concerns** in software development. It includes scripts for keyword-based screening, data collection, and research question–driven analyses, along with curated datasets and generated outputs.

---

# Repository Structure

The repository is organized as follows:

```
.
├── config/                         # Configuration files
│   └── source_config.py            # Data source and path configuration
│
├── constant/                       # Constants and shared definitions
│   ├── data_source.py              # Data source identifiers
│   ├── file_names.py               # Centralized file-name definitions
│   ├── hierarchy.py                # Taxonomy hierarchy definitions
│   ├── keyword.py                  # Keyword lists for screening
│   └── __init__.py
│
├── data/                           # All input and output data used in the study
│   ├── AIDev/                      # Input dataset (AIDev project metadata)
│   │
│   └── output/                     # Generated outputs from scripts and analyses
│       ├── keyword_search/         # Results of keyword-based screening
│       ├── RQ1/                    # Intermediate and final outputs for RQ1
│       ├── RQ2/                    # Intermediate and final outputs for RQ2
│       ├── labeled_data_1295.csv   # Labeled pull-request dataset
│       ├── manually_themed_data.csv# Manually themed data
│       ├── optimization_categories.csv # Optimization techniques assignments
│       └── pr_files.json           # Change-size information for PRs
│
├── figures/                        # Important figures (plots) in image format
│
├── utils/                          # Shared utility modules
│   ├── reader.py                   # Data loading and parsing utilities
│   ├── matcher.py                  # Keyword and pattern matching logic
│   ├── miner.py                    # Data mining and preprocessing functions
│   ├── CliffsDelta.py              # Cliff’s Delta effect size computation
│   ├── utils.py                    # General helper functions
│   └── __init__.py
│
├── data_collection.py              # Collects file-change and change-size data for PRs (RQ2 prerequisite)
├── keyword_search.py               # Keyword-based screening of energy-related pull requests
│
├── RQ1.ipynb                       # Analysis notebook for Research Question 1
├── RQ2.ipynb                       # Analysis notebook for Research Question 2
│
├── CATEGORIES.md                   # Descriptions of the taxonomy used in the study
├── OPTIMIZATION_TECHNIQUES.md      # Descriptions of optimization techniques
├── README.md                       # Project overview and replication instructions
├── requirements.txt                # Python dependencies
└── .gitignore
```

---

# Keyword Screening

We employed a keyword screening to the `all_pull_request` subset of the [`AIDev`](data/AIDev/) dataset using the [`keyword_search.py`](keyword_search.py) script and fount `1295 energy-related` instances.

# Research Question Analysis

The following research questions are investigated in this study. Each RQ is accompanied by an executable notebook that reproduces the corresponding analysis.

## RQ1: Taxonomy of Software Energy Concerns

**What types of software energy concerns are addressed by agentic AI systems?**

This research question focuses on identifying and categorizing energy-related concerns present in pull requests generated or modified by agentic AI systems.

Access the implementation here: [`RQ1.ipynb`](./RQ1.ipynb)

### Energy Concern Taxonomy

![Energy Concern Taxonomy](./figures/taxonomy.png)

Details of the five high-level taxonomy categories are provided in [`this link`](CATEGORIES.md).

### Acceptance vs. Rejection for Energy and Non-Energy PRs

![Accepted vs Rejected (Energy vs Non-Energy)](./figures/RQ1_EnergyVsNotEnergy.png)

### Acceptance vs. Rejection by Energy Category

![Accepted vs Rejected by Category](./figures/RQ1_AcceptedVsRejected.png)

### Distribution of Merge Time by Category

![Time to Merge Distribution](./figures/RQ1_TimeToMerge.png)

### Distribution of Change Sizes by Category

> File change data were collected using the GitHub REST API via [`this script`](./data_collection.py)following the endpoint described at: [https://docs.github.com/en/rest/pulls/pulls?apiVersion=2022-11-28#list-pull-requests-files](https://docs.github.com/en/rest/pulls/pulls?apiVersion=2022-11-28#list-pull-requests-files)

![Total Changes](./figures/RQ1_TotalChanges.png)

### Distribution of Total File Change Count by Category

![File Change Count](./figures/RQ1_FileChangeCount.png)


## RQ2: Optimization Techniques (Link: [`RQ2.ipynb`](./RQ2.ipynb))

**What optimization techniques are used by agentic AI systems to address software energy concerns?**

> All analyses for RQ2 are available in the this notebook: [`RQ2.ipynb`](./RQ2.ipynb).

> Descriptions of all identified optimization techniques can be found in: [`OPTIMIZATION_TECHNIQUES.md`](OPTIMIZATION_TECHNIQUES.md).


---

# Installation and Setup

## Requirements

-   Python ≥ 3.9
-   pip

## Setup

```bash
# It is recommended to use a virtual environment
python -m venv venv
venv\Scripts\activate   # On Linux: source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

> We run all our code using a `Windows` machine.

---

# Running the Analysis

```bash
# 1. Keyword Screening
python keyword_search.py

# Collect Change-Size Data (Required for RQ1)
python data_collection.py

# 2. Run RQ1 Analysis
jupyter notebook RQ1.ipynb

# 3. Run RQ2 Analysis
jupyter notebook RQ2.ipynb
```

---

# Figures

All important figures reported in the paper are automatically generated by the analysis scripts and autometically stored in the `data/RQx/ (pdf)` and a copy (`png`) in the `figures/` directory. These figures correspond directly to the results presented for each research question.