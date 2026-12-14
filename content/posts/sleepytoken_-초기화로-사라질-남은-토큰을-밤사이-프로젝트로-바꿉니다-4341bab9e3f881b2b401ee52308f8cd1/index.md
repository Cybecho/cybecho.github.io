---
title: "sleepytoken: 초기화로 사라질 남은 토큰을 밤사이 프로젝트로 바꿉니다"
date: 2026-12-12T00:00:00.000Z
draft: false
tags: ["AI","agent","harness"]
series: ["AI Harness"]
description: "sleepytoken wykorzystuje niewykorzystane tokeny AI, które wkrótce wygasną, do nocnego wykonywania wybranych zadań. Narzędzie analizuje notatki, sesje agentów, TODO i zgłoszenia, tworzy specyfikację, a następnie zleca agentom równoległą pracę z możliwością przekazywania zadań. Rezultaty trafiają do odizolowanego folderu, a poranny raport pozwala je sprawdzić przed ewentualnym scaleniem; warto zacząć od małych zadań i zweryfikować ranking pomysłów."
featured_image: "https://cybecho.github.io/covers/post541-diagram.webp"
notion_id: "4341bab9-e3f8-81b2-b401-ee52308f8cd1"
---

# sleepytoken: 초기화로 사라질 남은 토큰을 밤사이 프로젝트로 바꿉니다

> **Summary**
> sleepytoken wykorzystuje niewykorzystane tokeny AI, które wkrótce wygasną, do nocnego wykonywania wybranych zadań. Narzędzie analizuje notatki, sesje agentów, TODO i zgłoszenia, tworzy specyfikację, a następnie zleca agentom równoległą pracę z możliwością przekazywania zadań. Rezultaty trafiają do odizolowanego folderu, a poranny raport pozwala je sprawdzić przed ewentualnym scaleniem; warto zacząć od małych zadań i zweryfikować ranking pomysłów.

---

**3줄 요약**

- sleepytoken은 초기화되면 사라질 남은 AI 토큰을 밤사이 작업에 쓰는 오픈소스 도구입니다.
- 메모와 에이전트 세션, TODO에서 아이디어를 골라 코딩 에이전트들이 병렬로 빌드합니다.
- 아침에는 무엇을 골랐고 무엇이 됐는지 보고서 하나로 확인합니다!
![Image](<https://cybecho.github.io/covers/post541-diagram.webp>)

GitHub 저장소: [https://github.com/erkamyaman/sleepytoken](https://github.com/erkamyaman/sleepytoken)

구독 사용량이 새벽에 초기화되는데 40%가 그대로 남은 적 있으시죠? 쓰지 않은 사용량은 초기화와 함께 사라집니다. sleepytoken은 그 남은 토큰을 자는 동안 에이전트 작업으로 바꾸는 도구입니다!

## 밤사이 무슨 일이 일어날까요?

과정은 네 단계입니다. 먼저 메모와 에이전트 세션, TODO 주석, 이슈를 읽어 자주 돌아오는 아이디어를 순위 매깁니다. 다음으로 에이전트가 그중 미완성이면서 할 가치가 있고 몇 시간 안에 혼자 할 수 있는 일을 고릅니다. 그다음 아이디어를 결정 단위로 파고들며 자기 메모로 답을 채워 `SPEC.md`를 만들고, 근거 없는 답은 추측으로 표시합니다. 마지막으로 설치된 에이전트들이 각자 폴더에서 병렬로 작업하고, 한 에이전트가 한도에 닿으면 `NOTES.md`를 남기고 다른 에이전트가 이어받습니다. 창이 초기화되면 원래 에이전트도 큐로 돌아옵니다!

```mermaid
flowchart LR
    A[메모와 세션 수집] --> B[아이디어 순위]
    B --> C[오늘 밤 작업 선택]
    C --> D[명세 작성]
    D --> E[병렬 빌드와 인계]
```

## 비용과 안전장치는 어떨까요?

이미 가진 구독과 로그인을 그대로 쓰므로 유료 초과 사용을 꺼 두면 추가 비용이 없다는 설명입니다. 아이디어 수집은 자기 기계에서 처리되고, 에이전트에게 보내기 전에 키와 토큰 같은 비밀값을 걸러 낸다고 합니다. 결과물은 작업 폴더에 파일로 남고 자동으로 게시되지는 않으며, 아침 보고서에서 고른 이유와 결과 위치를 확인합니다. 별 약 1,200개가 모인 만큼 관심은 크지만, 밤사이 자율 실행인 만큼 작업 범위를 별도 브랜치와 폴더로 가두는 전제가 중요합니다!

```mermaid
flowchart TD
    A[초과 사용 끄기] --> B[작업 폴더 격리]
    B --> C[밤사이 자율 실행]
    C --> D[아침 보고서 확인]
    D --> E[쓸 것만 병합]
```

이 도구의 본질은 토큰 절약이 아니라, 미뤄 둔 아이디어를 실행 큐로 바꾸는 습관입니다. 반복해서 등장하는 아이디어를 우선하는 순위 방식도 그 방향과 맞습니다.

시작한다면 먼저 아이디어 순위 목록만 출력해 보고 상위가 정말 맡기고 싶은 일인지 확인하는 순서가 안전합니다. 순위가 어긋나면 메모 정리부터 해야 합니다. 첫 밤은 작은 리서치나 수정 작업으로 범위를 좁히는 편이 좋습니다.

남는 토큰의 가치는 아끼는 데 있지 않고, 미뤄 둔 일을 시작하는 데 있습니다!

원본 링크: [https://share.google/aimode/OFMbLgqQX4mLHQuLE](https://share.google/aimode/OFMbLgqQX4mLHQuLE)

