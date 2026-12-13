---
title: "iDroid: 루팅 없이 안드로이드 앱 안에서 실제 iOS를 네이티브로 실행합니다"
date: 2026-12-11T00:00:00.000Z
draft: false
tags: ["coding","Util","Other"]
series: ["HW"]
description: "iDroid는 루팅이나 플래싱 없이 안드로이드 앱 안에서 iOS를 네이티브로 실행하는 초기 단계 프로젝트입니다. arm64 호환성을 활용하고 ikernel이 XNU 커널 역할을 대신하며, Metal을 Vulkan으로 변환해 그래픽을 지원합니다. 다만 앱 호환성 문제가 있고, 암호화되지 않은 IPA만 실행할 수 있으며, 상당한 메모리와 저장 공간이 필요해 일상적으로 사용하기에는 아직 이릅니다."
featured_image: "https://cybecho.github.io/covers/post528-diagram.webp"
notion_id: "4331bab9-e3f8-81aa-ac5f-c57a939f5f6f"
---

# iDroid: 루팅 없이 안드로이드 앱 안에서 실제 iOS를 네이티브로 실행합니다

> **Summary**
> iDroid는 루팅이나 플래싱 없이 안드로이드 앱 안에서 iOS를 네이티브로 실행하는 초기 단계 프로젝트입니다. arm64 호환성을 활용하고 ikernel이 XNU 커널 역할을 대신하며, Metal을 Vulkan으로 변환해 그래픽을 지원합니다. 다만 앱 호환성 문제가 있고, 암호화되지 않은 IPA만 실행할 수 있으며, 상당한 메모리와 저장 공간이 필요해 일상적으로 사용하기에는 아직 이릅니다.

---

**3줄 요약**

- iDroid는 수정되지 않은 iOS를 안드로이드 일반 앱 안에서 네이티브로 실행합니다.
- arm64를 공유해 명령어 번역이 없고, `ikernel`이 XNU 커널 역할을 대신합니다.
- Metal을 Vulkan으로 번역해 최대 120FPS 하드웨어 가속을 지원합니다!
![Image](<https://cybecho.github.io/covers/post528-diagram.webp>)

GitHub 저장소: [https://github.com/tiann/iDroid](https://github.com/tiann/iDroid)

🎥 [동영상 보기](https://youtube.com/shorts/Af5EwiU-crM)

안드로이드폰에서 아이폰 화면이 그대로 뜨는 장면, 상상해 보신 적 있으시죠? 이 프로젝트는 루팅도 플래싱도 없이, 일반 앱 안에서 수정되지 않은 iOS를 네이티브로 실행하겠다고 합니다. CPU 에뮬레이션도 하이퍼바이저 없이 동작한다는 점이 핵심입니다!

## 어떻게 가능할까요?

안드로이드폰과 아이폰이 모두 arm64 아키텍처를 쓰기 때문에 명령어 번역이 필요 없습니다. 대신 작은 프로그램인 `ikernel`이 애플의 XNU 커널 역할을 대신합니다. iOS가 거는 시스템 콜을 가로채서 BSD 콜과 Mach IPC, IOKit 같은 요청에 답하는 구조입니다. 그래픽은 Metal을 Vulkan으로 번역해 하드웨어 가속으로 최대 120FPS까지 지원한다고 합니다. 홈 화면과 앱 실행, 전체 화면 터치와 제스처, 소리, 인터넷 접속까지 됩니다!

```mermaid
flowchart LR
    A[iOS 앱 실행] --> B[시스템 콜 가로채기]
    B --> C[ikernel이 XNU 역할]
    C --> D[arm64 CPU 네이티브 실행]
    C --> E[Metal을 Vulkan으로 번역]
```

## 요구 사항과 한계는 무엇일까요?

LSE atomics를 지원하는 arm64 프로세서와 Linux 커널 5.13 이상, RAM 8GB, 여유 공간 50GB가 필요합니다. 펌웨어는 애플 서버에서 직접 내려받는 방식이라 저장소 자체는 애플 소프트웨어를 포함하지 않습니다. 암호화되지 않은 `.ipa` 파일 설치는 되지만 앱스토어 다운로드본은 암호화돼 있어 실행되지 않습니다. 아직 개발 초기 단계라 버그와 호환성 문제가 많다는 경고도 함께 붙었습니다. 스타 약 1만 개가 모인 만큼 관심은 크지만, 일상용으로 쓰기에는 이른 시점입니다!

```mermaid
flowchart TD
    A[펌웨어 다운로드] --> B[앱 안에서 iOS 부팅]
    B --> C[홈 화면과 앱 실행]
    C --> D[호환성 문제 확인]
    D --> E[개발 진행 관찰]
```

에뮬레이터가 아니라 커널만 바꿔 끼우는 발상이 이 프로젝트의 본질입니다. 같은 아키텍처라는 조건이 만든 틈을 정확히 파고든 셈입니다.

설치 관점에서는 여유 공간 50GB와 펌웨어 다운로드 용량이 먼저 걸립니다. 일상용 기기에 바로 올리기보다 남는 기기에서 부팅 시간과 앱 호환성, 발열과 배터리를 확인하는 순서가 안전합니다. 알려진 문제 목록을 먼저 읽으면 기대치를 현실에 맞출 수 있습니다.

iDroid의 핵심은 번역이 아니라, 커널 교체로 네이티브 실행을 얻는 구조입니다!

원본 링크: [https://share.google/aimode/7hVbi9Geju61yjKt4](https://share.google/aimode/7hVbi9Geju61yjKt4)

