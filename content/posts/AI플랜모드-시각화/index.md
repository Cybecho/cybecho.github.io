---
title: "AI플랜모드 시각화"
date: 2026-02-07T00:00:00.000Z
draft: false
tags: ["agent","coding"]
series: ["AI Harness"]
description: "Claude Code와 OpenCode에 통합된 Plannotator는 브라우저에서 코드 계획을 검토하고 주석과 이미지 피드백을 남길 수 있게 합니다. 승인을 선택하면 에이전트가 구현을 시작하고, 수정 요청은 구조화된 피드백으로 전달됩니다. Git diff 기반 코드 리뷰와 외부 노트 앱 저장도 지원하며, BSL 1.1 라이선스로 제공됩니다."
featured_image: "image_6115976221cf6a115dd36a5c.webp"
notion_id: "3001bab9-e3f8-8170-b39d-c31e9043995b"
---

# AI플랜모드 시각화

> **Summary**
> Claude Code와 OpenCode에 통합된 Plannotator는 브라우저에서 코드 계획을 검토하고 주석과 이미지 피드백을 남길 수 있게 합니다. 승인을 선택하면 에이전트가 구현을 시작하고, 수정 요청은 구조화된 피드백으로 전달됩니다. Git diff 기반 코드 리뷰와 외부 노트 앱 저장도 지원하며, BSL 1.1 라이선스로 제공됩니다.

---

![Image](image_6115976221cf6a115dd36a5c.webp)

- **Claude Code** 및 **OpenCode**와 통합되어, 에이전트가 생성한 코드 계획을 **브라우저 기반 UI**에서 표시하고 리뷰 가능
- 팀원들에게 쉽게 공유하고, 원클릭으로 피드백 전송도 지원
- 계획 단계에서 **삭제·삽입·교체·코멘트** 등 다양한 주석을 달 수 있음
- 승인 시 에이전트가 구현을 진행하고, 수정 요청 시 **구조화된 피드백 데이터**로 자동 전송
- **/plannotator-review** 명령으로 **git diff 기반 코드 리뷰** 수행 
  - **라인 단위 주석**, **분할/통합 뷰 전환**, **피드백 전송** 기능 지원
- 이미지 피드백 기능 제공 
  - 펜, 화살표, 원형 도구로 시각적 주석 추가 가능
- 승인된 계획은 **Obsidian**, **Bear Notes** 등 외부 노트 앱에 자동 저장
- 맥/리눅스/윈도우(WSL, Powershell) 에 설치 가능
- **동작 방식** 
  - Plannotator UI 를 브라우저에서 열기
  - 계획에 대해서 주석달기(삽입/삭제/대체/댓글)
  - **승인** → 에이전트가 구현 시작
  - **변경 요청** → 입력한 주석이 구조화된 피드백으로 전달
- Business Source License 1.1 (BSL)
원본 링크: [https://share.google/zLEQi1dOZ8JiuPb1T](https://share.google/zLEQi1dOZ8JiuPb1T)

