# Credits

## Research and examples

The model comparison on this site follows Table 3 in the NeurIPS 2026 final manuscript of **DocScope** by Xiang Feng, Jiawei Zhou, Zhangfeng Huang, Kewei Wang, Shanshan Ye, Jinxin Hu, Zulong Chen, Yong Luo and Jing Zhang. See the [NeurIPS paper page](https://neurips.cc/virtual/2026/poster/139349), the [official benchmark](https://github.com/MiliLab/DocScope) and [dataset](https://huggingface.co/datasets/MiliLab/DocScope).

The fictional journey adapts Figure 1. Removing a source is an illustration. The car question draws on Figure 8. WT-11 is the manual page and WT-T/WARN-01 is the wiring diagram. The three ground points at the bottom are M57, M61 and M79.

The interactive puzzle adapts Figure 24. Use the parts list (source PDF p. 40, printed p. 38) to find the roller’s item number. Use the exploded diagram (PDF p. 39, printed p. 37) to find its neighbours, then look up their name in the list. The original question supplies the roller’s number and asks for the neighbouring components’ names. The webpage asks for a pair of numbers and explains the last lookup in the answer.

The research film draws on Tables 2 and 3, Section 2.4, Appendix D.2 and Figures 4 through 7. The ticket prices are a teaching example. In this one-question illustration the page score has precision and recall of 1, the single correct box covers one of two facts, and the cited text states one of the two prices. The two models in the category comparison are selected examples. Figure 5 reproduces the fitted curves and pointwise 95% confidence intervals with the original tick spacing. These are associations after adjusting for document length. The gains shown for each of the four models are differences in answer accuracy between successive evidence conditions, in percentage points. The manual error review covers a sample of 100 wrong answers with complete evidence.

The financial example adapts Figure 23. The 2016 column on PDF p. 40 (printed p. 39) shows 63.80% for the efficiency ratio and 63.92% for the adjusted non-GAAP ratio directly below it. The typeset close-up simplifies the source for small screens.

## Film and design

- The films use programmatic animation and original editing. The Mandarin narration was synthesized locally with the Serena preset in [Qwen3-TTS 1.7B CustomVoice](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice). English narration, original music and sound effects were created with OpenAI Sound.
- The background sky uses a colour-graded version of [Deep Star Maps 2020](https://svs.gsfc.nasa.gov/4851) by NASA’s Scientific Visualization Studio, NASA Goddard, Ernie Wright (USRA). The planets and route are fictional. No endorsement is implied.
- The car is a stylized render of the [Mid-Size SUV](https://tevy.dev/models/suv) by tevy, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). It illustrates the example and does not identify the vehicle in the manual.
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) are included under the SIL Open Font License. See [DM Sans OFL](fonts/DMSans-OFL.txt) and [Instrument Serif OFL](fonts/InstrumentSerif-OFL.txt).
