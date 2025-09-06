// node app.js 로 결과 확인
// 정답 :
// 마법사 해리
// 선택한 OTT 서비스/장르를 다시 확인해주세요.
// 존 위크: 복수는 나의 것

// OTT 서비스별, 장르별 영화 목록을 담고 있는 중첩 객체입니다.
// 최상위 키는 OTT 서비스 이름('MovieHere', 'MovieKing')입니다.
const movieDatabase = {
  MovieHere: {
    action: ["화이트 나이트", "아웃셉션", "미션 파서블", "천둥의 신"],
    comedy: [
      "슈퍼배드",
      "극한직업",
      "미래로 가는 길",
      "바보 형제의 모험",
      "행오버",
    ],
    fantasy: [
      "팔찌의 제왕",
      "마법사 해리",
      "나비족의 역사",
      "나니아 이야기",
      "퍼시 잭슨과 신들",
    ],
  },
  MovieKing: {
    action: [
      "미친 맥스",
      "미션 파서블",
      "008: 새로운 스파이",
      "존 위크: 복수는 나의 것",
    ],
    fantasy: ["팔찌의 제왕", "마법사 해리", "사막의 왕", "스타워즈2024"],
    horror: [
      "무덤 파헤치기",
      "소환: 공포의 시작",
      "조용한 장소: 침묵의 공포",
      "그것: 또 다른 시작",
    ],
  },
};

// 1. 함수 선언문(Function Declaration) 방식으로 영화 추천 함수 정의
function reccomed(genre, ott) {
  // 입력받은 ott나 genre가 movieDatabase에 없는 경우를 처리하는 방어 코드입니다.
  // movieDatabase[ott]가 없거나(undefined), movieDatabase[ott][genre]가 없을 경우 에러 메시지를 반환합니다.
  if (!movieDatabase[ott] || !movieDatabase[ott][genre]) {
    return "선택한 OTT 서비스/장르를 다시 확인해주세요.";
  }
  // 유효한 ott와 genre가 입력되면, 해당하는 영화 목록 배열을 'movies' 상수에 할당합니다.
  const movies = movieDatabase[ott][genre];
  // Math.random()으로 0과 1 사이의 난수를 생성하고, 영화 목록의 길이를 곱한 후,
  // Math.floor()로 소수점을 버려 0부터 (배열 길이 - 1) 사이의 정수 인덱스를 무작위로 얻습니다.
  const randomIndex = Math.floor(Math.random() * movies.length);
  // 계산된 무작위 인덱스를 사용해 영화 배열에서 영화 제목 하나를 뽑아 반환합니다.
  return movies[randomIndex];
}

// 2. 함수 표현식(Function Expression) 방식으로 영화 추천 함수 정의
// 함수를 변수에 할당하는 방식이며, 함수의 로직은 위의 reccomed 함수와 동일합니다.
const anonymousRecommend = function (genre, ott) {
  // 입력받은 ott나 genre가 유효하지 않으면 에러 메시지를 반환합니다.
  if (!movieDatabase[ott] || !movieDatabase[ott][genre]) {
    return "선택한 OTT 서비스/장르를 다시 확인해주세요.";
  }
  // 해당하는 영화 목록을 가져옵니다.
  const movies = movieDatabase[ott][genre];
  // 무작위 인덱스를 생성합니다.
  const randomIndex = Math.floor(Math.random() * movies.length);
  // 무작위로 선택된 영화를 반환합니다.
  return movies[randomIndex];
};

// 3. 화살표 함수(Arrow Function) 방식으로 영화 추천 함수 정의
// ES6에서 도입된 더 간결한 함수 표현 방식이며, 로직은 위 함수들과 동일합니다.
const arrowRecommend = (genre, ott) => {
  // 입력받은 ott나 genre가 유효하지 않으면 에러 메시지를 반환합니다.
  if (!movieDatabase[ott] || !movieDatabase[ott][genre]) {
    return "선택한 OTT 서비스/장르를 다시 확인해주세요.";
  }
  // 해당하는 영화 목록을 가져옵니다.
  const movies = movieDatabase[ott][genre];
  // 무작위 인덱스를 생성합니다.
  const randomIndex = Math.floor(Math.random() * movies.length);
  // 무작위로 선택된 영화를 반환합니다.
  return movies[randomIndex];
};

console.log(reccomed("fantasy", "MovieHere"));
console.log(anonymousRecommend("horror", "MovieHere"));
console.log(arrowRecommend("action", "MovieKing"));
