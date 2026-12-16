---
title: "TailRemote: 0.5MB 호스트와 브라우저만으로 원격 접속합니다"
date: 2026-12-14T00:00:00.000Z
draft: false
tags: ["Infra"]
series: ["Let's Remote Life"]
description: "TailRemote는 약 0.5MB의 호스트와 브라우저만으로 Tailscale 또는 LAN을 통해 중계 서버 없이 원격 접속하는 오픈소스 도구입니다. 최대 120fps HEVC 스트리밍과 AI 에이전트용 CLI를 제공하지만, HDR·4:4:4 색상·게임패드는 지원하지 않으며 안전한 접근 제어와 AGPL 라이선스 조건을 확인해야 합니다."
featured_image: "https://cybecho.github.io/covers/post558-diagram.webp"
notion_id: "4361bab9-e3f8-8102-b2a0-c662a6e7c414"
---

# TailRemote: 0.5MB 호스트와 브라우저만으로 원격 접속합니다

> **Summary**
> TailRemote는 약 0.5MB의 호스트와 브라우저만으로 Tailscale 또는 LAN을 통해 중계 서버 없이 원격 접속하는 오픈소스 도구입니다. 최대 120fps HEVC 스트리밍과 AI 에이전트용 CLI를 제공하지만, HDR·4:4:4 색상·게임패드는 지원하지 않으며 안전한 접근 제어와 AGPL 라이선스 조건을 확인해야 합니다.

---

**3줄 요약**

- TailRemote는 약 0.5MB 네이티브 호스트와 브라우저만으로 원격 데스크톱에 접속하는 오픈소스 도구입니다.
- Tailscale이나 LAN으로 직접 연결해 중계 서버가 필요 없습니다.
- 최대 120fps HEVC 스트리밍을 내세우지만 HDR 등 미지원 항목도 있습니다.
![Image](<https://cybecho.github.io/covers/post558-diagram.webp>)

GitHub 저장소: [https://github.com/LewisOrton/tailremote](https://github.com/LewisOrton/tailremote)

집 컴퓨터에 잠깐 접속하려고 무거운 원격 도구를 깔아 본 적 있으시죠? TailRemote는 그 반대 방향입니다. 호스트는 약 0.5MB, 접속하는 쪽은 브라우저만 있으면 됩니다!

## 구조는 어떻게 될까요?

원격 컴퓨터 화면을 캡처해 하드웨어 HEVC로 인코딩하고, WebRTC P2P로 브라우저에 보내는 구조입니다. 연결은 Tailscale의 WireGuard 네트워크나 LAN으로 직접 이뤄져 별도 클라이언트나 중계 서버가 필요 없다고 합니다. 저장소 기준으로 호스트 크기는 macOS 약 0.52MB, Windows 약 0.49MB 수준이고, 순수 C11로 구현한 자체 WebRTC 스택을 씁니다. Mac과 Windows, Linux를 지원하고 가상 디스플레이 생성도 됩니다.

```mermaid
flowchart LR
    A[원격 컴퓨터 화면 캡처] --> B[하드웨어 HEVC 인코딩]
    B --> C[WebRTC P2P]
    C --> D[Tailscale 또는 LAN]
    D --> E[브라우저에서 접속]
```

## 성능 주장은 어느 정도일까요?

최대 120fps HEVC 스트리밍과 기존 도구 대비 대역폭 약 87% 절감 같은 벤치마크 우위를 제시합니다. 다만 이런 수치는 해상도와 화면 내용, 네트워크 조건에 따라 크게 달라지므로 자기 환경에서 재는 편이 안전합니다. AI 에이전트용 CLI와 Skill을 제공하는 점도 눈에 띕니다. 사람이 보는 원격 화면을 에이전트도 다룰 수 있게 열어 둔 셈입니다!

## 한계는 무엇일까요?

HDR과 4:4:4 색상, 게임패드는 아직 지원하지 않는다고 밝히고 있습니다. AGPL 라이선스라 상업적 활용에서는 조건을 확인해야 합니다. 또 원격 접속은 그 자체로 보안 경계이므로, Tailscale 접근 제어를 누구에게 열었는지가 도구 성능보다 먼저입니다.

```mermaid
flowchart TD
    A[Tailscale 접근 제어] --> B[허용된 기기만 접속]
    B --> C[브라우저 원격 화면]
    C --> D[작업 후 연결 종료]
```

작은 호스트와 브라우저 접속이라는 조합이 핵심입니다. 설치가 가벼우면 원격 접속의 문턱 자체가 낮아집니다!

홈랩 운영자에게는 특히 반가운 방향입니다. 이미 Tailscale로 묶어 둔 기기들이라면 새 중계 서버를 믿을 필요 없이 그 망 안에서 화면까지 해결할 수 있기 때문입니다. 가벼운 도구일수록 오래 켜 두기 쉽고, 오래 켜 두는 도구일수록 접근 제어가 중요해집니다!

원본 링크: [https://www.threads.com/share/BBSofVcVgl](https://www.threads.com/share/BBSofVcVgl)

