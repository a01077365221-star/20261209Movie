import React from 'react';

const ytsApiDocs = [
  {
    name: 'List Movies',
    method: 'GET',
    endpoint: 'https://yts.mx/api/v2/list_movies.json',
    params: 'limit, page, quality, minimum_rating, query_term, genre, sort_by, order_by',
    desc: '영화 목록을 조회하는 엔드포인트입니다. 페이지 번호, 평점, 장르, 정렬 기준으로 결과를 필터링할 수 있습니다.',
  },
  {
    name: 'Movie Details',
    method: 'GET',
    endpoint: 'https://yts.mx/api/v2/movie_details.json?movie_id=15',
    params: 'movie_id, with_images, with_cast',
    desc: '특정 영화의 상세 정보와 줄거리, 이미지, 출연진 정보를 조회하는 엔드포인트입니다.',
  },
  {
    name: 'Movie Suggestions',
    method: 'GET',
    endpoint: 'https://yts.mx/api/v2/movie_suggestions.json?movie_id=15',
    params: 'movie_id',
    desc: '선택한 영화와 관련된 추천 영화 목록을 조회하는 엔드포인트입니다.',
  },
];

function Api() {
  return (
    <section className="api_page">
      <div className="api_guide">
        <h1>YTS API 문서 안내</h1>
        <p>
          YTS API는 영화 목록과 상세 정보를 JSON 형태로 제공하는 REST 엔드포인트입니다.
          응답 데이터는 보통 <code>data.movies</code> 또는 <code>data.movie</code> 안에 전달됩니다.
        </p>

        <div className="api_endpoint_list">
          {ytsApiDocs.map((item) => (
            <article className="api_endpoint_card" key={item.name}>
              <h2>
                {item.name} <span>({item.method})</span>
              </h2>
              <p className="api_url">{item.endpoint}</p>
              <p className="api_params">파라미터: {item.params}</p>
              <p className="api_desc">{item.desc}</p>
            </article>
          ))}
        </div>

        <pre className="api_example">
          <code>{`fetch('https://yts.mx/api/v2/list_movies.json?limit=20&page=1&sort_by=rating')
  .then((res) => res.json())
  .then((data) => {
    console.log(data.data.movies);
  });`}</code>
        </pre>
      </div>
    </section>
  );
}

export default Api;