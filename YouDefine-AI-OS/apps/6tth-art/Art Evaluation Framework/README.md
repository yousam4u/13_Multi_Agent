# Art Evaluation Framework — Claude Custom Skill

## Official Custom Skill structure

This package follows the Claude Custom Skills upload structure:

```text
Art Evaluation Framework/
├── skill.md
└── resources/
    ├── REFERENCE.md
    └── Universal_Art_Evaluation_Framework_v2_KR.docx
```

The folder name exactly matches the `name` value in `skill.md`.

## Install

1. Enable Code execution / file creation in Claude.
2. Open Customize > Skills.
3. Choose Create skill > Upload a skill.
4. Upload the ZIP package.
5. Enable the skill.

## Test prompts

- 이 작품을 전문 전시 심사 기준으로 평가해줘.
- 두 작품 중 대표작을 골라줘. WOW, WHY, STAY, SIGNATURE도 비교해줘.
- 이 AI 아트가 예쁜 이미지에 머무르는지 작품성이 있는지 냉정하게 심사해줘.
- 공모전 출품 전 수정 우선순위 3개를 알려줘.
- 이 작품군을 Anchor, Bridge, Rhythm, Contrast, Closure 역할로 큐레이션해줘.
