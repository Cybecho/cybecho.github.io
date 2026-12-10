---
title: "claude-animation-skills: 촬영 없이 릴스 애니메이션을 코드로 렌더링하는 스킬 11종"
date: 2026-12-06T00:00:00.000Z
draft: false
tags: ["Claude","skill","video-generation"]
series: ["AI Media"]
description: "Claude Code 스킬 11종으로 촬영 없이 릴스 애니메이션을 코드로 제작할 수 있습니다. 빠른 스킬 8종은 JSON 명세에서 세로형 MP4를 렌더링하고, 설명형 엔진 2종은 대본·음성·자막 타이밍과 장면 제작까지 지원합니다. macOS와 Linux를 중심으로 설치할 수 있으며, MIT 라이선스로 공개됐습니다."
featured_image: "https://cybecho.github.io/covers/post497-diagram.webp"
notion_id: "42e1bab9-e3f8-81f5-afd6-f64916bf5453"
---

# claude-animation-skills: 촬영 없이 릴스 애니메이션을 코드로 렌더링하는 스킬 11종

> **Summary**
> Claude Code 스킬 11종으로 촬영 없이 릴스 애니메이션을 코드로 제작할 수 있습니다. 빠른 스킬 8종은 JSON 명세에서 세로형 MP4를 렌더링하고, 설명형 엔진 2종은 대본·음성·자막 타이밍과 장면 제작까지 지원합니다. macOS와 Linux를 중심으로 설치할 수 있으며, MIT 라이선스로 공개됐습니다.

---

**3줄 요약**

- 촬영 소재 없이 릴스용 애니메이션을 만드는 Claude Code 스킬 11종이 공개됐습니다.
- 빠른 스킬 8종은 작은 JSON 명세에서 1080x1920 MP4를 렌더링합니다.
- 설명형 엔진 2종은 음성과 자막 타이밍까지 코드로 만드는 본격 작업입니다!
![Image](<https://cybecho.github.io/covers/post497-diagram.webp>)

숏폼을 만들려다 소재 촬영과 편집에서 막힌 적이 있으신가요? 이 저장소는 그 과정을 코드로 바꿉니다. 예를 들어 지도 경로 스킬에 집에서 체육관까지 2.8km라고 입력하면 Claude가 명세를 쓰고, 내 컴퓨터에서 렌더링하고, 인스타그램 안전 영역까지 확인한 결과물을 내놓습니다!

## 어떤 스킬이 들어 있을까요?

처음 여섯 종은 3D 카툰 설명, 막대인간 설명, 흑백 라인 아트, 3D 지도 경로, 제품 분해도, 미니멀 라인 그래프입니다. 여기에 로우폴리, 마인크래프트풍 복셀, 우주 플랫 벡터, 흑백 라인 아트 변형 등 스타일 다섯 종이 더해졌습니다. 다만 3D 카툰 설명은 이름이 두 가지로 불리는 같은 엔진이라, 이름 기준 11종으로 보는 편이 정확합니다!

빠른 스킬 8종은 Claude가 `name.graph.json` 같은 작은 명세를 쓰고 스킬의 `build.py`를 실행하는 방식입니다. 결과는 1080x1920, 30fps MP4와 안전 영역이 표시된 콘택트 시트 이미지입니다. README 기준 2D는 약 10초, 3D는 약 1분 30초가 걸린다고 합니다.

```mermaid
flowchart LR
    A[슬래시 명령 입력] --> B[Claude가 JSON 명세 작성]
    B --> C[build.py 실행]
    C --> D[1080x1920 MP4 렌더링]
    D --> E[안전 영역 콘택트 시트 확인]
```

## 설치와 렌더링은 어떻게 돌아갈까요?

기본 요구사항은 macOS 또는 Linux에 FFmpeg, Node.js 18 이상, Python 3.9 이상입니다. `install.sh`가 각 스킬을 `~/.claude/skills/`에 연결하고, three.js와 Playwright 설치, GSAP 가져오기, HyperFrames 예열까지 한 번에 처리합니다. Windows는 일부 스킬만 PowerShell이나 Git Bash로 확인됐고 나머지는 macOS와 Linux에서만 테스트됐다고 명시돼 있습니다.

막대인간과 3D 카툰 엔진은 성격이 다릅니다. 예제 프로젝트를 복사해 대본을 함께 쓰고, 음성을 만들거나 받아 자막 타이밍을 맞추고, 장면을 코드로 작성한 뒤 정지 화면을 확인하고 렌더링합니다. 무료 음성과 단어 타이밍은 API 키 없이 로컬에서 돌지만 모델 약 1GB를 한 번 내려받아야 하고, Python 3.10에서 3.13이 필요합니다!

```mermaid
flowchart TD
    A[빠른 스킬 8종] --> B[JSON 명세 기반 단발 렌더링]
    C[설명형 엔진 2종] --> D[대본과 음성 타이밍 설계]
    D --> E[장면 코드 작성과 정지 화면 확인]
    E --> F[최종 렌더링]
```

Claude Code 플러그인으로도 패키징돼 있지만, README는 Git 클론 경로가 끝까지 테스트된 방법이라고 밝힙니다. 라이선스는 MIT입니다. 소재를 찍는 대신 장면을 코드로 선언한다는 발상이, 숏폼 제작을 편집 작업에서 프로그래밍 작업으로 바꾸는 지점입니다!

GitHub 링크 : [https://github.com/artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills)

원본 링크 : [https://share.google/aimode/p1K8Cz5iQgeQTZWKS](https://share.google/aimode/p1K8Cz5iQgeQTZWKS)

