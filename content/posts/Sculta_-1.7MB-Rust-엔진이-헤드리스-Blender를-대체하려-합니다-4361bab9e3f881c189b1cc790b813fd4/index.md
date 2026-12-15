---
title: "Sculta: 1.7MB Rust 엔진이 헤드리스 Blender를 대체하려 합니다"
date: 2026-12-14T00:00:00.000Z
draft: false
tags: ["coding","mcp","AI"]
series: ["Dev Environment"]
description: "Sculta는 AI 에이전트용 순수 Rust 3D 모델링 엔진으로 네이티브 약 1.7MB 크기입니다. 선언형 파이프 언어와 의미 기반 선택자, MCP 서버를 제공합니다. 저장소 수치로는 평가와 내보내기가 수십 배 빠르다고 주장합니다."
featured_image: "https://cybecho.github.io/covers/post555-diagram.webp"
notion_id: "4361bab9-e3f8-81c1-89b1-cc790b813fd4"
---

# Sculta: 1.7MB Rust 엔진이 헤드리스 Blender를 대체하려 합니다

> **Summary**
> Sculta는 AI 에이전트용 순수 Rust 3D 모델링 엔진으로 네이티브 약 1.7MB 크기입니다. 선언형 파이프 언어와 의미 기반 선택자, MCP 서버를 제공합니다. 저장소 수치로는 평가와 내보내기가 수십 배 빠르다고 주장합니다.

---

**3줄 요약**

- Sculta는 AI 에이전트용 순수 Rust 3D 모델링 엔진으로 네이티브 약 1.7MB 크기입니다.
- 선언형 파이프 언어와 의미 기반 선택자, MCP 서버를 제공합니다.
- 저장소 수치로는 평가와 내보내기가 수십 배 빠르다고 주장합니다.
![Image](<https://cybecho.github.io/covers/post555-diagram.webp>)

GitHub 저장소: [https://github.com/wrong-nebula/sculta](https://github.com/wrong-nebula/sculta)

에이전트에게 3D 모델링을 시키면 거대한 데스크톱 스택부터 설치해야 합니다. Sculta는 그 무게를 걷어낸 엔진입니다. 순수 Rust로 만든 헤드리스 3D 모델링 엔진으로, 네이티브 약 1.7MB, WASM 약 0.8MB 크기입니다!

## 무엇이 다를까요?

선언형 파이프 언어로 기본 도형과 연산을 잇습니다. 상자를 만들고 모따기를 하고 구멍을 뚫는 식으로 체이닝합니다. 면과 모서리는 정수 인덱스가 아니라 위쪽, 모서리 같은 의미 기반 선택자로 고릅니다. 에이전트가 취약한 숫자 인덱스를 외울 필요가 없다는 설계입니다. 엄격한 매니폴드 불리언 연산과 트랜잭션 스냅샷, GPU 없는 스튜디오 렌더러도 들어 있습니다.

```mermaid
flowchart LR
    A[선언형 파이프 언어] --> B[의미 기반 선택자]
    B --> C[불리언과 모델링]
    C --> D[렌더와 도면]
    C --> E[GLB와 STEP 내보내기]
```

## 수치는 어느 정도일까요?

저장소 표 기준으로 콜드 스타트 평가와 GLB 내보내기가 15.3ms로, 비교 대상 1,306.8ms보다 수십 배 빠릅니다. 설치 크기는 953MB 대 약 1.7MB, 피크 메모리는 223MB 대 6에서 14MB 수준이라고 합니다. 12개 모델 평균 완료 토큰도 약 3.49배 적었다는 주장입니다. 다만 이 수치들은 저장소가 제시한 측정이라, 같은 조건에서 재현되는지는 별도로 확인해야 합니다.

## 에이전트와 어떻게 붙을까요?

CLI와 WASM, MCP 서버 세 경로를 제공합니다. MCP 도구 스키마 예산이 900토큰 수준으로 작다는 점도 에이전트 친화적입니다. GLB와 OBJ, STL, STEP, 3MF 등 형식 지원이 넓고, 치수가 적힌 SVG 도면도 만들 수 있습니다!

```mermaid
flowchart TD
    A[에이전트] --> B[CLI]
    A --> C[MCP 서버]
    A --> D[WASM]
    B --> E[모델 파일]
    C --> E
    D --> E
```

에이전트 시대의 도구는 작고, 빠르고, 선언적으로 다룰 수 있어야 합니다. Sculta는 그 조건을 정면으로 노린 설계입니다!

설계 철학은 토큰 경제와도 맞닿아 있습니다. 에이전트가 도구를 쓸 때마다 스키마와 출력이 토큰으로 청구되는 시대에는, 작은 스키마와 짧은 출력이 곧 비용 절감입니다. 선언형 언어는 그 절감을 문법 차원에서 강제합니다. 도구의 크기와 토큰 사용량을 함께 줄이는 방향이 앞으로의 표준이 될 수 있습니다!

원본 링크: [https://github.com/wrong-nebula/sculta](https://github.com/wrong-nebula/sculta)

