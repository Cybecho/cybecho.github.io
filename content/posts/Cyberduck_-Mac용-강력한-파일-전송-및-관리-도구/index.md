---
title: "Cyberduck: Mac용 강력한 파일 전송 및 관리 도구"
date: 2024-12-26T14:13:00.000Z
draft: false
tags: ["MAC","AWS"]
series: ["Infra & Network"]
description: "Cyberduck은 Mac과 Windows에서 사용할 수 있는 무료 오픈 소스 파일 전송 도구로, FTP, SFTP, WebDAV와 Amazon S3, Google Drive 등 다양한 클라우드 서비스를 지원합니다. 직관적인 인터페이스와 드래그 앤 드롭, 외부 편집기 연동 기능으로 서버 및 클라우드 파일을 쉽게 관리하고 전송할 수 있습니다."
featured_image: "image_f80482fb87ee21c193d75423.webp"
notion_id: "1681bab9-e3f8-8084-9f5e-f988bb8f3544"
---

# Cyberduck: Mac용 강력한 파일 전송 및 관리 도구

> **Summary**
> Cyberduck은 Mac과 Windows에서 사용할 수 있는 무료 오픈 소스 파일 전송 도구로, FTP, SFTP, WebDAV와 Amazon S3, Google Drive 등 다양한 클라우드 서비스를 지원합니다. 직관적인 인터페이스와 드래그 앤 드롭, 외부 편집기 연동 기능으로 서버 및 클라우드 파일을 쉽게 관리하고 전송할 수 있습니다.

---

![Image](image_f80482fb87ee21c193d75423.webp)

GitHub 저장소: [https://github.com/iterate-ch/cyberduck](https://github.com/iterate-ch/cyberduck)

[https://codegear.tistory.com/64](https://codegear.tistory.com/64)

[https://choboit.tistory.com/111](https://choboit.tistory.com/111)

[https://teamzamong.tistory.com/3](https://teamzamong.tistory.com/3)

```plain text
brew cask install cyberduck
```

# Cyberduck: Mac용 강력한 파일 전송 및 관리 도구

Cyberduck은 **Mac**과 **Windows**에서 사용 가능한 무료 오픈 소스 서버 및 클라우드 스토리지 브라우저로, 다양한 프로토콜을 지원하여 파일 전송을 손쉽게 수행할 수 있습니다. 아래에서 Cyberduck의 주요 기능, 사용 목적, 그리고 사용 방법에 대해 자세히 알아보겠습니다.

---

## 주요 기능

Cyberduck은 다양한 프로토콜과 클라우드 서비스를 지원하며, 이를 통해 파일 전송과 관리를 효율적으로 수행할 수 있습니다.

- **FTP 및 SFTP**: 전통적인 파일 전송 프로토콜을 통해 서버와 파일을 송수신.
- **WebDAV**: 웹 기반 분산 저작 및 버전 관리 프로토콜을 통한 웹 서버와의 파일 관리.
- **클라우드 스토리지 서비스**:
  - Amazon S3
  - Microsoft Azure
  - Google Drive
  - Dropbox
- **보안 파일 전송**: SFTP 및 FTPS를 통해 암호화된 파일 전송 가능.
---

## Cyberduck의 사용 목적

Cyberduck은 다양한 상황에서 활용할 수 있습니다:

### 1. **웹 개발 및 서버 관리**

- 웹 서버에 파일을 업로드하거나 다운로드할 때 효율적으로 파일 관리.
### 2. **클라우드 스토리지 관리**

- 여러 클라우드 스토리지 계정을 하나의 프로그램에서 통합 관리.
### 3. **보안 파일 전송**

- 민감한 데이터를 암호화된 프로토콜로 전송.
---

## Cyberduck 사용 방법

Cyberduck은 간단한 설정만으로 누구나 쉽게 사용할 수 있습니다.

### 1. **설치**

- [Cyberduck 공식 웹사이트](https://cyberduck.io/)에서 최신 버전을 다운로드하여 설치.
### 2. **프로그램 실행**

- Cyberduck을 실행하면 간단한 메인 화면이 나타남.
### 3. **새 연결 설정**

- 상단의 **[새 연결]** 버튼 클릭.
- 연결할 프로토콜 선택 (예: FTP, SFTP, WebDAV 등).
- 서버 주소, 사용자 이름, 비밀번호 등 연결 정보를 입력.
- SSH 개인 키(.pem 파일)를 설정할 수도 있음.
- 모든 정보를 입력한 후 **[연결]** 버튼 클릭.
### 4. **파일 관리**

- 서버에 연결되면 원격 디렉토리 구조가 표시됨.
- **드래그 앤 드롭**으로 파일 업로드 및 다운로드 가능.
- 파일/폴더를 선택한 후 **[내려받기]** 버튼 클릭으로 로컬 저장.
### 5. **외부 편집기 연동**

- Cyberduck의 설정에서 선호하는 텍스트 편집기를 지정하면, 파일을 직접 열어 편집 후 저장 시 자동 업로드됨.
---

## Cyberduck의 장점

Cyberduck은 사용자들에게 다음과 같은 이점을 제공합니다:

1. **사용자 친화적인 인터페이스**: 직관적인 디자인으로 초보자도 쉽게 사용 가능.
1. **다양한 프로토콜 지원**: FTP, SFTP, WebDAV뿐 아니라 주요 클라우드 서비스도 통합 관리.
1. **오픈 소스 및 무료**: 누구나 무료로 사용할 수 있으며, 지속적으로 업데이트됨.
1. **외부 편집기와의 연동**: 실시간 파일 편집 및 서버 업로드 가능.
---

## 결론

Cyberduck은 **웹 개발자**, **서버 관리자**, **클라우드 스토리지 사용자**들에게 신뢰받는 도구입니다. 직관적인 인터페이스와 강력한 기능 덕분에 초보자부터 전문가까지 모두 만족할 수 있는 파일 전송 및 관리 도구로 자리 잡고 있습니다.

[공식 웹사이트에서 Cyberduck 다운로드하기](https://cyberduck.io/)

