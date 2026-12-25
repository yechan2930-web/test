# 공부자리

2026년 12월 16일부터 2027년 11월 18일(2028학년도 수능)까지 쓰는 공부 플래너입니다. 할 일을 체크하고, 타이머로 잰 공부 시간을 과목별로 자동 합산합니다. 할 일을 모두 끝낸 날에는 밤하늘에 별이 켜집니다.

## 기록이 저장되는 곳

`firebase-config.js`에 Firebase 설정이 있으면 Google 계정으로 로그인하고, 기록은 그 계정(Cloud Firestore의 `users/{uid}/items`)에 저장됩니다. 로그인은 로그아웃할 때까지 그 기기에 유지되고, 인터넷이 없을 때 적은 내용은 연결되면 저장됩니다. `firestore.rules`는 본인만 자기 기록을 읽고 쓰게 합니다.

설정이 `null`이면 로그인 없이 사용하는 브라우저(`localStorage`)에만 저장합니다. 이때 적어 둔 기록은 나중에 로그인하면 계정으로 옮겨집니다.

기록은 이 저장소에 올라가지 않습니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 플래너 전체 (화면, 스타일, 동작) |
| `firebase-config.js` | Firebase 프로젝트 설정값 |
| `firestore.rules` | Firestore 보안 규칙. 콘솔의 규칙 탭에 붙여 넣어 게시 |
| `vendor/firebase.js` | Firebase JS SDK 13.5.0에서 쓰는 기능만 esbuild로 묶은 파일 |
| `sw.js` | 오프라인에서도 열리게 하는 서비스 워커 |
| `manifest.webmanifest`, `icons/` | 홈 화면 설치 정보와 아이콘 |

`main` 브랜치의 파일이 그대로 GitHub Pages에 게시됩니다.
