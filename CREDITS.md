# Credits

## Research and examples

The model comparison on this site follows Table 3 in the NeurIPS 2026 final manuscript of **DocScope** by Xiang Feng, Jiawei Zhou, Zhangfeng Huang, Kewei Wang, Shanshan Ye, Jinxin Hu, Zulong Chen, Yong Luo and Jing Zhang. See the [NeurIPS paper page](https://neurips.cc/virtual/2026/poster/139349), the [official benchmark](https://github.com/MiliLab/DocScope) and [dataset](https://huggingface.co/datasets/MiliLab/DocScope).

The fictional journey adapts Figure 1. Removing a source is an illustration. The car question draws on Figure 8. WT-11 is the manual page and WT-T/WARN-01 is the wiring diagram. The three ground points at the bottom are M57, M61 and M79.

The interactive puzzle adapts Figure 24. Use the parts list (source PDF p. 40, printed p. 38) to find the roller’s item number. Use the exploded diagram (PDF p. 39, printed p. 37) to find its neighbours, then look up their name in the list. The original question supplies the roller’s number and asks for the neighbouring components’ names. The 25-second film also starts with the number. The webpage asks for a pair of numbers and explains the last lookup in the answer.

The research film draws on Tables 2 and 3 and Figures 6 and 7. The gains shown for each of the four models are differences in answer accuracy between successive evidence conditions, in percentage points. The manual error review covers a sample of 100 wrong answers with complete evidence.

The financial example adapts Figure 23. The 2016 column on PDF p. 40 (printed p. 39) shows 63.80% for the efficiency ratio and 63.92% for the adjusted non-GAAP ratio directly below it. The typeset close-up simplifies the source for small screens. The second location in the annotation demonstration illustrates how an alternative source could be accepted. It is a hypothetical example.

The roller animation is a schematic interpretation of the part labels in Figure 24. The colours and number of visible balls illustrate which part is repeated on both sides. They are not manufacturing specifications.

## Film and design

- The films use programmatic animation and original editing. The voices are synthetic. Original music and sound design use OpenAI Sound.
- The background sky uses a colour-graded version of [Deep Star Maps 2020](https://svs.gsfc.nasa.gov/4851) by NASA’s Scientific Visualization Studio, NASA Goddard, Ernie Wright (USRA). The planets and route are fictional. No endorsement is implied.
- The car is a stylized render of the [Mid-Size SUV](https://tevy.dev/models/suv) by tevy, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). It illustrates the example and does not identify the vehicle in the manual.
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) are included under the SIL Open Font License. See [DM Sans OFL](fonts/DMSans-OFL.txt) and [Instrument Serif OFL](fonts/InstrumentSerif-OFL.txt).
