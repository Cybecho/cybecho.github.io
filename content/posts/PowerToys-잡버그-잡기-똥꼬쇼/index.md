---
title: "PowerToys 잡버그 잡기 똥꼬쇼"
date: 2023-11-04T00:00:00.000Z
draft: false
tags: ["WINDOWS"]
series: ["Don't Hate Windows!"]
description: "PowerToys의 단축키를 자주 사용하면 Alt+A/C/V 조합이 작동하지 않는 문제가 발생하며, Alt+Shift+O와 Alt+Shift+U를 번갈아 누르면 해결되기도 한다. PowerToys 0.75.1과 0.74.1 모두에서 문제가 나타나 버전 다운그레이드만으로는 해결되지 않았다."
featured_image: "image_eba6fe84bd242210531e2900.png"
notion_id: "f5eebcb5-be9a-4bfe-8531-9af9a14b63d4"
---

# PowerToys 잡버그 잡기 똥꼬쇼

> **Summary**
> PowerToys의 단축키를 자주 사용하면 Alt+A/C/V 조합이 작동하지 않는 문제가 발생하며, Alt+Shift+O와 Alt+Shift+U를 번갈아 누르면 해결되기도 한다. PowerToys 0.75.1과 0.74.1 모두에서 문제가 나타나 버전 다운그레이드만으로는 해결되지 않았다.

---

GitHub 저장소: [https://github.com/microsoft/PowerToys](https://github.com/microsoft/PowerToys)

![Image](image_eba6fe84bd242210531e2900.png)

# 아오 키보드 핫키 버그 왜이렇게 많냐??

# 해결??? 

- Alt + U : home
- Alt + O : End

로 맵핑해놨었는데,,, 이거 남발하다보니

- alt + a : Ctrl + a
- alt + c,v : Ctrl + c,v
이 명령어들이 안먹는 버그들이 있었다…


이거 해결 방법은 그냥 

- alt + i j k l 혹은 
  - (W A S D 처럼 맵핑해둔거임)
- alt + u ,o
남발하니까 버그가 풀리는데,,,, 이거 원리가 뭐지?

→ alt + u 가 좀 더 이 버그에 관련이 있을 것 같다

> Alt + shift + O(home) or U(end) 를 번갈아 누르면 해결됨
이게 무슨 에러일까?

# PowerLancher.exe 의 부재가 원인?

🔗 [https://github.com/microsoft/PowerToys/issues/9017](https://github.com/microsoft/PowerToys/issues/9017)

🔗 [https://github.com/microsoft/PowerToys/issues/9018](https://github.com/microsoft/PowerToys/issues/9018)

![Image](image_61b406fed92f24454011d023.webp)


# 버전이 문제? (버그발생 빌드 0.75.1)

### → 버전 문제도 아닙니다! 0.74.1 로 다운그레이드해도, 똑같은 문제 발생

🔗 [https://github.com/microsoft/PowerToys/releases](https://github.com/microsoft/PowerToys/releases)

0.74.1 로 다운그레이드 하니까 좀 나아진듯

