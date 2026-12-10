---
title: "awesome-claude-skills: 반복 업무를 자산으로 바꾸는 스킬 목록입니다"
date: 2025-11-12T00:00:00.000Z
draft: false
tags: ["AI","skill","Claude"]
series: ["AI Harness"]
description: "Claude Skills 큐레이션 목록을 비즈니스와 커뮤니케이션과 창작과 개발과 생산성 범주로 정리하고, 조합과 휴대와 필요할 때 로드와 코드 실행이라는 스킬 구조를 설명했습니다."
featured_image: "image_4468f772c31cc08057e496d0.webp"
notion_id: "2a81bab9-e3f8-8197-b03f-f790024a75b3"
---

# awesome-claude-skills: 반복 업무를 자산으로 바꾸는 스킬 목록입니다

> **Summary**
> Claude Skills 큐레이션 목록을 비즈니스와 커뮤니케이션과 창작과 개발과 생산성 범주로 정리하고, 조합과 휴대와 필요할 때 로드와 코드 실행이라는 스킬 구조를 설명했습니다.

---

- awesome-claude-skills는 실무에 바로 쓰는 Claude Skills를 모은 큐레이션 목록입니다.
- 스킬은 조합 가능하고 휴대 가능하며 필요한 것만 로드되고 코드 실행도 담을 수 있습니다.
- 비즈니스부터 개발과 생산성까지 범주별로 골라 [Claude.ai](http://claude.ai/)와 Code와 API에서 재사용합니다.
![Image](image_4468f772c31cc08057e496d0.webp)

GitHub 저장소: [https://github.com/ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)
같은 지시를 매번 길게 붙여 넣다 보면 어느 순간 지칩니다. 브랜드 규칙, 보고서 형식, 테스트 절차가 대화마다 흩어져 있기 때문입니다. 반복되는 업무 방식을 파일 하나로 묶어 두면 어떨까요?

## 스킬은 왜 따로 묶어야 할까요?

Claude Skills는 특정 작업을 정해진 방식으로 수행하도록 가르치는 재사용 단위입니다. 여러 스킬을 조합해 복잡한 흐름을 만들 수 있고, 같은 스킬을 [Claude.ai](http://claude.ai/)와 Claude Code와 API에서 그대로 씁니다. 필요한 스킬만 로드되므로 모든 지식을 처음부터 컨텍스트에 올리지 않아도 됩니다. 실행 코드를 포함할 수 있어 설명만으로 흔들리는 절차를 단단하게 만들 수 있습니다!
이 네 가지가 모이면 스킬은 프롬프트 조각이 아니라 업무 자산이 됩니다!

```mermaid
flowchart LR
    A[반복 업무] --> B[스킬 폴더]
    B --> C[지시 문서]
    B --> D[스크립트와 자료]
    C --> E[필요할 때 로드]
    D --> E
    E --> F[여러 환경에서 재사용]
```

## 목록에서는 무엇을 골라야 할까요?

범주는 비즈니스와 마케팅, 커뮤니케이션과 글쓰기, 창작과 미디어, 개발, 생산성과 정리로 나뉩니다. 브랜드 가이드 적용, 회의 인사이트 분석, 캔버스 디자인, 변경 기록 생성, 파일 정리 같은 예시가 각 범주에 들어 있습니다. 처음부터 전부 설치할 필요는 없습니다. 매주 반복되는 일 하나를 골라 그 스킬의 구조를 읽는 편이 빠릅니다!
스킬 폴더의 중심은 `SKILL.md`입니다. 이름과 설명으로 언제 쓸지 알리고, 본문에 절차와 예시를 적으며, 필요하면 스크립트와 템플릿을 곁에 둡니다. 좋은 스킬은 길게 설명하는 파일이 아니라 다음 실행을 흔들리지 않게 만드는 파일입니다!

목록을 읽는 순서도 중요합니다. 스킬 이름만 훑으면 도구 수집으로 끝나지만, 범주와 구조를 함께 보면 내 업무를 어떤 단위로 쪼갤지 보입니다. 큐레이션의 가치는 개수보다 이 분류에 있습니다.

```mermaid
flowchart LR
    A[비즈니스] --> F[스킬 목록]
    B[커뮤니케이션] --> F
    C[창작과 미디어] --> F
    D[개발] --> F
    E[생산성] --> F
```

결국 목록을 여는 목적은 남의 스킬을 모으는 데 있지 않습니다. 내 반복 업무를 자산으로 바꾸는 첫 단위를 찾는 데 있습니다.

원본 링크: [https://github.com/ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills)

