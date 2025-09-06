// node app.js 로 결과 확인
// 정답 :
// 후보 : 김 | 득표 : 2
// 후보 : 이 | 득표 : 4
// 후보 : 박 | 득표 : 2

// 전체 투표 목록(votes)에서 유효한 후보자(validCandidates)의 표만 필터링하여 반환하는 함수입니다.
function removeInvalidVotes(validCandidates, votes) {
  // 유효한 표만 담을 빈 배열을 생성합니다.
  const filteredVotes = [];

  // 전체 투표 목록을 순회합니다.
  for (let i = 0; i < votes.length; i++) {
    const vote = votes[i];

    // 현재 표(vote)가 유효한 후보자 목록(validCandidates)에 포함되어 있는지 확인합니다.
    // indexOf는 배열에 요소가 없으면 -1을 반환합니다.
    if (validCandidates.indexOf(vote) !== -1) {
      // 유효한 표이면 filteredVotes 배열에 추가합니다.
      filteredVotes.push(vote);
    }
  }
  // 필터링된 유효한 표들의 배열을 반환합니다.
  return filteredVotes;
}

// 고차 함수(Higher-Order Function): 다른 함수(filterFunction)를 인자로 받는 함수입니다.
// 이 함수는 투표를 필터링하고, 그 결과를 집계하는 역할을 합니다.
function tallyVotes(filterFunction, validCandidates, votes) {
  // 인자로 받은 필터링 함수(여기서는 removeInvalidVotes)를 호출하여 유효한 표만 걸러냅니다.
  const filteredVotes = filterFunction(validCandidates, votes);
  // 각 후보자의 득표수를 저장할 빈 객체를 생성합니다.
  const tally = {};

  // 유효한 후보자 목록을 순회하면서, tally 객체에 각 후보자의 이름을 키(key)로, 초기 득표수를 0으로 설정합니다.
  // 예: { '김': 0, '이': 0, '박': 0 }
  for (let i = 0; i < validCandidates.length; i++) {
    tally[validCandidates[i]] = 0;
  }

  // 필터링된 유효한 표 목록을 순회합니다.
  for (let i = 0; i < filteredVotes.length; i++) {
    // 현재 표에 해당하는 후보자의 득표수를 1 증가시킵니다.
    tally[filteredVotes[i]]++;
  }

  // 최종 집계된 객체를 반환합니다. 예: { '김': 2, '이': 4, '박': 2 }
  return tally;
}

// 유효한 후보자 이름들을 담은 배열입니다.
const validCandidates = ["김", "이", "박"];
// 유효하지 않은 이름('최', '윤')이 포함된 전체 투표 결과 배열입니다.
const allVotes = ["이", "박", "이", "이", "최", "이", "김", "윤", "김", "박"];

// tallyVotes 함수를 호출하여 최종 득표수를 계산합니다.
// removeInvalidVotes 함수 자체를 인자로 전달하여, tallyVotes 내부에서 필터링 작업을 수행하도록 합니다.
const overllTally = tallyVotes(removeInvalidVotes, validCandidates, allVotes);

// Object.entries()는 객체의 [키, 값] 쌍으로 이루어진 배열을 반환합니다.
// for...of 반복문과 배열 구조 분해 할당을 사용하여 각 후보자와 득표수를 순회합니다.
for (const [candidate, votes] of Object.entries(overllTally)) {
  // 템플릿 리터럴을 사용하여 최종 결과를 형식에 맞게 콘솔에 출력합니다.
  console.log(`후보 : ${candidate} | 득표 : ${votes}`);
}
