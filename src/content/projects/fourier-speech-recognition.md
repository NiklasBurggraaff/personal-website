---
title: "Use of the Fourier transform in speech recognition"
description: "An IB Mathematics Extended Essay on recognizing phonemes from audio using the fast Fourier transform."
featured: true
timelineSummary: >-
  For my IB Mathematics Extended Essay, I recorded myself saying individual speech sounds and built a Python classifier to tell them apart. It averaged 81.8% accuracy across the phonemes I tested.
year: 2019
category: "Data & research"
technologies: ["Python", "SciPy", "scikit-learn", "Fast Fourier transform"]
---

For my IB Mathematics Extended Essay, I wanted to find out how effective the Fourier transform was at recognizing phonemes, the individual sounds that make up speech. I recorded myself saying each phoneme 12 times, then built a Python system that used eight recordings per sound for training and four for testing.

[Read the extended essay (PDF)](/projects/fourier-speech-recognition/speech-recognition-extended-essay.pdf)

## From audio to phonemes

I split the recordings into overlapping 20-millisecond frames, applied a Hamming window and used the fast Fourier transform (FFT) to measure the frequency content of each frame. I compared the raw power spectrum with a log-mel representation, which groups frequencies on a scale that approximates how we hear pitch. In my tests, the log-mel features were more accurate. I also compared a neural network with cosine similarity. Cosine similarity scored slightly higher, but the neural network classified the test frames much faster, so I used it in the final system.

## What the experiment showed

The classifier achieved **81.8% mean accuracy** and **91.5% median accuracy** across phonemes. For each phoneme, I measured the share of its test frames that the system labelled correctly. The confusion matrix shows which sounds the classifier tended to mix up.

![Confusion matrix from the essay, with a dark diagonal showing that most phonemes were usually classified correctly.](./fourier-speech-recognition/confusion-matrix.png)

The experiment used isolated sounds from one speaker. Recognizing words and sentences would require connected speech and a way to use context to resolve ambiguous sounds.
