---
title: "Firefox shyfox 테마 적용하기"
date: 2024-06-22T14:20:00.000Z
draft: false
tags: ["WINDOWS"]
series: ["Tips"]
description: "Firefox에 ShyFox 테마를 적용하려면 GitHub 안내에 따라 Firefox 프로필 폴더에 profile 디렉토리와 user.json을 넣는다. 배경 이미지는 wallpaper.png로 저장해 chrome 폴더에 넣고, 플로팅 검색창은 userChrome.css에서 shy-floating-search.css 가져오기 줄을 삭제해 끌 수 있다."
featured_image: "image_ada458895095ed0802c6714f.webp"
notion_id: "0a766503-311c-4566-b280-3f8adfe8c9e0"
---

# Firefox shyfox 테마 적용하기

> **Summary**
> Firefox에 ShyFox 테마를 적용하려면 GitHub 안내에 따라 Firefox 프로필 폴더에 profile 디렉토리와 user.json을 넣는다. 배경 이미지는 wallpaper.png로 저장해 chrome 폴더에 넣고, 플로팅 검색창은 userChrome.css에서 shy-floating-search.css 가져오기 줄을 삭제해 끌 수 있다.

---

![Image](image_ada458895095ed0802c6714f.webp)

# 설치방법

> 💡 **기본적으로 이 링크만 따라해주면 된다**
> ---
>
> [https://github.com/Naezr/ShyFox?tab=readme-ov-file](https://github.com/Naezr/ShyFox?tab=readme-ov-file)
>
>

> 💡 **해당 디렉토리 안 여러개의 프로필이 존재하는데, 이중에서 해당되는 프로필에다가 `profile `디렉토리와 `user.json`을 넣으면 된다…**
> ```latex
> C:\Users\SBU\AppData\Roaming\Mozilla\Firefox\Profiles
> ```
>
> ```latex
> /home/사용자이름/.mozilla/firefox/
> ```
>
> ```latex
> ~/Library/Application Support/Firefox/Profiles
> ```
>
>

# 배경 이미지 수정 방법

```latex
Rename your picture to wallpaper.png and put it into chrome folder.

This information can be found in the README on GitHub.
```

# floating 검색창 기능 끄기

```latex
Go to userChrome.css and remove line with import shy-floating-search.css
```

![Image](image_dfc703c3cf3127edf1df70f0.webp)

