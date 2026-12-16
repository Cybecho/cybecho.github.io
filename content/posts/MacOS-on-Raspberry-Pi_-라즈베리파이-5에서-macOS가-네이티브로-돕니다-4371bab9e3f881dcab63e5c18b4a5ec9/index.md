---
title: "MacOS-on-Raspberry-Pi: 라즈베리파이 5에서 macOS가 네이티브로 돕니다"
date: 2026-12-15T00:00:00.000Z
draft: false
tags: ["RaspberryPI","MAC"]
series: ["Let's Homelab!"]
description: "수정하지 않은 macOS 27.2.1을 라즈베리파이 5에서 네이티브로 부팅하는 프로젝트입니다. 에뮬레이션 없이 macOS 바이너리가 Linux 프로세스로 직접 돕니다. 다만 일상용이 아닌 개념 증명이며 GPU 제약이 분명합니다."
featured_image: "https://cybecho.github.io/covers/post562-diagram.webp"
notion_id: "4371bab9-e3f8-81dc-ab63-e5c18b4a5ec9"
---

# MacOS-on-Raspberry-Pi: 라즈베리파이 5에서 macOS가 네이티브로 돕니다

> **Summary**
> 수정하지 않은 macOS 27.2.1을 라즈베리파이 5에서 네이티브로 부팅하는 프로젝트입니다. 에뮬레이션 없이 macOS 바이너리가 Linux 프로세스로 직접 돕니다. 다만 일상용이 아닌 개념 증명이며 GPU 제약이 분명합니다.

---

**3줄 요약**

- 수정하지 않은 macOS 27.2.1을 라즈베리파이 5에서 네이티브로 부팅하는 프로젝트입니다.
- 에뮬레이션 없이 macOS 바이너리가 Linux 프로세스로 직접 돕니다.
- 다만 일상용이 아닌 개념 증명이며 GPU 제약이 분명합니다.
![Image](<https://cybecho.github.io/covers/post562-diagram.webp>)

GitHub 저장소: [https://github.com/yrlmz14/MacOS-on-Raspberry-Pi](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)

라즈베리파이에서 macOS가 뜬다는 말은 보통 에뮬레이션 이야기였습니다. 이 프로젝트는 다릅니다. QEMU도 KVM도 CPU 에뮬레이션도 없이, macOS 바이너리가 파이의 코어에서 직접 돈다고 합니다!

## 어떻게 가능할까요?

핵심은 호환 계층입니다. iDroid의 HLE인 `ikernel`이 macOS 시스템 호출을 받아 Linux 프로세스로 실행하고, 그래픽은 Metal을 Vulkan으로 번역하는 경로를 씁니다. `launchd`와 `WindowServer`, Finder와 Dock, 시스템 설정과 터미널 같은 구성 요소가 실제로 동작하는 캡처가 공개돼 있습니다. 71KB짜리 HDMI 뷰어와 브라우저 원격 데스크톱까지 붙어 있습니다.

```mermaid
flowchart LR
    A[macOS 바이너리] --> B[호환 계층 ikernel]
    B --> C[Linux 프로세스로 실행]
    C --> D[Metal을 Vulkan으로 번역]
    D --> E[HDMI 화면 출력]
```

## 성능과 한계는 어떨까요?

저장소 스스로 일상용이 아닌 개념 증명이라고 밝힙니다. 파이 5의 GPU가 필요한 Vulkan 기능을 갖추지 못해, 창 관리자와 Dock 같은 셸은 CPU 렌더링으로 약 20에서 28fps 수준이고, 개별 앱은 하드웨어 GPU로 우회시키는 혼합 방식을 씁니다. RAM 4GB 모델에서도 동작 캡처가 있지만, 무거운 앱까지 기대하기는 어렵습니다. 라이선스 측면에서도 macOS 사용 조건과 충돌할 수 있어 실험 범위를 지켜야 합니다!

## 왜 의미가 있을까요?

에뮬레이션이 아니라 호환 계층으로 다른 운영체제의 바이너리를 돌리는 접근은, Wine이 Windows 앱을 Linux에서 돌리는 방식과 닮았습니다. ARM 전환 이후 macOS와 Linux 기기의 CPU가 같은 계열이 되면서 이런 실험의 문이 열렸습니다. 완성도보다 방향이 흥미로운 프로젝트입니다.

```mermaid
flowchart TD
    A[같은 ARM 계열 CPU] --> B[에뮬레이션 불필요]
    B --> C[호환 계층으로 실행]
    C --> D[GPU 번역이 남은 과제]
```

결국 이 프로젝트의 가치는 당장 쓰는 데 있지 않습니다. 운영체제 경계가 호환 계층으로 녹는 장면을 보여 주는 데 있습니다!

홈랩에서 따라 해 본다면 여분 SD카드와 분리된 네트워크에서 시작하는 편이 안전합니다. 펌웨어 준비 과정이 길고, 잘못 건드리면 부팅 환경이 꼬일 수 있기 때문입니다. 실험 기록을 남기며 단계별로 확인하는 방식이 이런 프로젝트와 잘 맞습니다!

원본 링크: [https://github.com/yrlmz14/MacOS-on-Raspberry-Pi](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)

