# 휴대폰 앱은 PWA로 만들고 GitHub Pages로 배포한다

## Status

Accepted

## Context

HTML 파일로 확인을 마쳤고, 이제 휴대폰에 설치해서 쓰려고 한다.

## Decision

- memo-app과 같이 PWA로 만들어 `https://shinym87.github.io/instar/`에서 설치한다.
- `index.html` 파일 하나만으로도 계속 동작하게 유지한다.
- 저장 이름은 `haebom`으로 시작하게 해 memo-app과 섞이지 않게 한다.

## Reason

- 비용과 스토어 심사가 필요 없고, `main`에 올리면 바로 업데이트된다.
- memo-app에 저장한 API 키를 함께 쓸 수 있다.

## Alternatives

- **네이티브 앱:** 개발과 배포 부담이 커서 제외한다.

## Impact

- 주소를 아는 사람은 누구나 앱을 열 수 있다. 카드와 API 키는 각자의 기기에 저장되므로 보이지 않는다.
- PC와 휴대폰의 카드는 자동으로 맞춰지지 않고 백업 파일로 옮긴다.
