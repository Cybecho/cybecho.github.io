---
title: "아치 리눅스 설치"
date: 2023-12-01T00:00:00.000Z
draft: false
tags: ["Arch"]
series: ["Let's Linux!"]
description: "아치 리눅스 설치를 위한 튜토리얼과 VMware·i3 설치 자료, ThinkPad X201의 부팅 및 터미널 오류 관련 참고 링크를 모아두었다. 설치 방법은 자주 바뀌므로 최신 튜토리얼을 확인하고, 오류는 USB 이미지나 낮은 해상도 문제일 가능성을 살펴볼 것을 권한다."
featured_image: "image_3a17f702dd52994a376e4947.webp"
notion_id: "ec1402ab-723d-41db-b6e7-511400cb7401"
---

# 아치 리눅스 설치

> **Summary**
> 아치 리눅스 설치를 위한 튜토리얼과 VMware·i3 설치 자료, ThinkPad X201의 부팅 및 터미널 오류 관련 참고 링크를 모아두었다. 설치 방법은 자주 바뀌므로 최신 튜토리얼을 확인하고, 오류는 USB 이미지나 낮은 해상도 문제일 가능성을 살펴볼 것을 권한다.

---

GitHub 저장소: [https://github.com/Ventto/mons](https://github.com/Ventto/mons)

![Image](image_3a17f702dd52994a376e4947.webp)

> 💡 **이 방법이 성공함**
> ---
>
> 아치리눅스는 업데이트가 잦은만큼, 설치 튜토리얼도 자주올라와서 
>
> 나중에 만약 다시 설치할 일이 있으면, 이걸보고 그대로 따라하는게 아니라 새로운 튜토리얼을 찾아보는걸 추천.
>
>
> 이  채널 사람이 자주 올려주는거같음
>
> 🔗 [https://youtu.be/e-4YOymosJo?si=L0Ripi1mFfoXTvSI](https://youtu.be/e-4YOymosJo?si=L0Ripi1mFfoXTvSI)
>
>

🔗 [https://www.youtube.com/watch?v=d5rquFPwh-Y](https://www.youtube.com/watch?v=d5rquFPwh-Y)

🔗 [https://kskroyal.com/install-arch-linux-in-under-5-minutes-2023/](https://kskroyal.com/install-arch-linux-in-under-5-minutes-2023/)

🔗 [https://youtu.be/Xeh1R9AqVE0?si=-oXAKKlXQScC5e4p](https://youtu.be/Xeh1R9AqVE0?si=-oXAKKlXQScC5e4p)


# i3와 함께 설치


🔗 [https://davidhsmith4.medium.com/installing-arch-linux-a-beginners-guide-part-1-b1c2f399d5ee](https://davidhsmith4.medium.com/installing-arch-linux-a-beginners-guide-part-1-b1c2f399d5ee)

🔗 [https://davidhsmith4.medium.com/installing-arch-linux-a-beginners-guide-part-2-e1300ff2c73b](https://davidhsmith4.medium.com/installing-arch-linux-a-beginners-guide-part-2-e1300ff2c73b)

# VM ware에 설치

🔗 [https://inpages.tistory.com/101](https://inpages.tistory.com/101)

🔗 [https://medium.com/@seominsang/vmware를-이용한-arch-linux-설치-584dc4d547da](https://medium.com/@seominsang/vmware를-이용한-arch-linux-설치-584dc4d547da)

# x201 설치 오류

🔗 [https://bbs.archlinux.org/viewtopic.php?id=77815](https://bbs.archlinux.org/viewtopic.php?id=77815)

🔗 [https://forum.acronis.com/forum/acronis-true-image-home-forum-older-versions/solved-sh-cant-access-tty-job-control-turned?ckattempt=1](https://forum.acronis.com/forum/acronis-true-image-home-forum-older-versions/solved-sh-cant-access-tty-job-control-turned?ckattempt=1)

🔗 [https://superuser.com/questions/976827/arch-linux-fails-to-tty](https://superuser.com/questions/976827/arch-linux-fails-to-tty)

```bash
저는 다음 i5 520m 의 프로세스를 가진 thinkpad x201에 arch linux를 설치하려고합니다.



하지만 설치 과정에서 다음과 같은 문제가 발생합니다



ERROR 'UUID=2023-12-01-01-15-40-55-00' device did not show up after 30 seconds...

Falling back to interactive prompt

You can try to fix the problem manually, log out when you are finished

can't access tty; job control turned off



이것은 무슨 에러입니까? 그리고 제가 어떻게 해결할 수 있습니까?
```

